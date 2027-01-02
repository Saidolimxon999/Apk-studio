import hmac
import json
import math
import os
import subprocess
import tempfile
import zipfile
from pathlib import Path
from typing import Any

from fastapi import FastAPI, Header, HTTPException
from fastapi.responses import Response

app = FastAPI(title="APK Studio Blender Worker", version="1.0.0")
TOKEN = os.environ.get("BLENDER_WORKER_TOKEN", "")
BLENDER = os.environ.get("BLENDER_BIN", "/usr/bin/blender")
MAX_OBJECTS = 80
ALLOWED_TYPES = {"cube", "sphere", "cylinder", "cone", "torus", "monkey", "plane"}


def _auth(authorization: str | None):
    supplied = (authorization or "").removeprefix("Bearer ").strip()
    if not TOKEN or not hmac.compare_digest(supplied, TOKEN):
        raise HTTPException(status_code=401, detail="Worker authorization required")


def _number(value: Any, default: float, low: float, high: float) -> float:
    try:
        n = float(value)
    except (TypeError, ValueError):
        return default
    if not math.isfinite(n):
        return default
    return max(low, min(high, n))


def _vector(value: Any, default: list[float], low: float, high: float) -> list[float]:
    if not isinstance(value, list) or len(value) != 3:
        return default
    return [_number(v, default[i], low, high) for i, v in enumerate(value)]


def _clean_spec(raw: Any) -> dict:
    if not isinstance(raw, dict):
        raise HTTPException(status_code=400, detail="Scene spec must be an object")
    objects = raw.get("objects")
    if not isinstance(objects, list) or not objects or len(objects) > MAX_OBJECTS:
        raise HTTPException(status_code=400, detail=f"Scene must contain 1-{MAX_OBJECTS} objects")
    clean = []
    for index, item in enumerate(objects):
        if not isinstance(item, dict):
            continue
        kind = str(item.get("type", "cube")).lower()
        if kind not in ALLOWED_TYPES:
            kind = "cube"
        mat = item.get("material") if isinstance(item.get("material"), dict) else {}
        color = _vector(mat.get("color"), [0.22, 0.48, 0.82], 0, 1)
        clean.append({
            "name": str(item.get("name", f"Object {index + 1}"))[:48],
            "type": kind,
            "location": _vector(item.get("location"), [0, 0, index * 1.2], -30, 30),
            "rotation": _vector(item.get("rotation_deg"), [0, 0, 0], -360, 360),
            "scale": _vector(item.get("scale"), [1, 1, 1], 0.05, 12),
            "material": {
                "color": color,
                "metallic": _number(mat.get("metallic"), 0.05, 0, 1),
                "roughness": _number(mat.get("roughness"), 0.42, 0.02, 1),
            },
        })
    if not clean:
        raise HTTPException(status_code=400, detail="No valid scene objects")
    return {
        "title": str(raw.get("title", "APK Studio 3D Scene"))[:80],
        "objects": clean,
        "resolution": min(1024, max(256, int(_number(raw.get("resolution"), 768, 256, 1024)))),
    }


def _script(spec: dict, out: Path) -> str:
    payload = json.dumps(spec, ensure_ascii=True)
    target = str(out).replace("\\", "\\\\").replace("'", "\\'")
    return f'''import bpy, json, math
from mathutils import Vector
spec = json.loads({payload!r})
out = r'{target}'
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
try:\n    scene.render.engine = 'BLENDER_EEVEE_NEXT'\nexcept Exception:\n    scene.render.engine = 'BLENDER_EEVEE'
scene.render.resolution_x = spec['resolution']
scene.render.resolution_y = spec['resolution']
scene.render.resolution_percentage = 100
scene.render.image_settings.file_format = 'PNG'
scene.render.film_transparent = False
if scene.world is None:\n    scene.world = bpy.data.worlds.new('APK Studio World')\nscene.world.color = (0.055, 0.065, 0.09)
for item in spec['objects']:
    kind = item['type']
    if kind == 'cube': bpy.ops.mesh.primitive_cube_add(size=2)
    elif kind == 'sphere': bpy.ops.mesh.primitive_uv_sphere_add(segments=32, ring_count=16)
    elif kind == 'cylinder': bpy.ops.mesh.primitive_cylinder_add(vertices=32)
    elif kind == 'cone': bpy.ops.mesh.primitive_cone_add(vertices=32)
    elif kind == 'torus': bpy.ops.mesh.primitive_torus_add(major_segments=48, minor_segments=12)
    elif kind == 'monkey': bpy.ops.mesh.primitive_monkey_add()
    else: bpy.ops.mesh.primitive_plane_add(size=2)
    obj = bpy.context.object
    obj.name = item['name']
    obj.location = item['location']
    obj.rotation_euler = [math.radians(v) for v in item['rotation']]
    obj.scale = item['scale']
    mat = bpy.data.materials.new(name=obj.name + ' Material')
    mat.diffuse_color = (*item['material']['color'], 1)
    mat.use_nodes = True
    bsdf = mat.node_tree.nodes.get('Principled BSDF')
    if bsdf:
        bsdf.inputs['Base Color'].default_value = (*item['material']['color'], 1)
        bsdf.inputs['Metallic'].default_value = item['material']['metallic']
        bsdf.inputs['Roughness'].default_value = item['material']['roughness']
    obj.data.materials.append(mat)
    if kind in {'sphere','monkey'}:
        for polygon in obj.data.polygons: polygon.use_smooth = True
# Studio floor
bpy.ops.mesh.primitive_plane_add(size=24, location=(0,0,-0.08))
floor = bpy.context.object
floor.name = 'Studio Floor'
floor_mat = bpy.data.materials.new('Studio Floor Material')
floor_mat.diffuse_color = (0.035,0.045,0.065,1)
floor.data.materials.append(floor_mat)
# Camera and softbox lights
bpy.ops.object.camera_add(location=(8,-11,8))
camera = bpy.context.object
camera.rotation_euler = (Vector((0,0,0.5)) - camera.location).to_track_quat('-Z','Y').to_euler()
camera.data.lens = 52
scene.camera = camera
for name, loc, power, size in [('Key',(4,-5,8),1500,7),('Fill',(-5,-2,4),900,6),('Rim',(1,5,6),1200,5)]:
    bpy.ops.object.light_add(type='AREA', location=loc)
    light = bpy.context.object
    light.name = name
    light.data.energy = power
    light.data.shape = 'DISK'
    light.data.size = size
    light.rotation_euler = (Vector((0,0,0)) - light.location).to_track_quat('-Z','Y').to_euler()
scene.render.filepath = out + '/preview.png'
scene.camera.data.dof.use_dof = False
scene.view_settings.view_transform = 'AgX'
bpy.ops.wm.save_as_mainfile(filepath=out + '/scene.blend')
bpy.ops.export_scene.gltf(filepath=out + '/scene.glb', export_format='GLB')
bpy.ops.render.render(write_still=True)
with open(out + '/manifest.json','w',encoding='utf8') as f:
    json.dump({{'title':spec['title'],'objects':len(spec['objects']),'files':['scene.glb','scene.blend','preview.png']}},f)
'''


@app.get("/health")
def health():
    return {"status": "ok", "engine": "Blender", "version": "4.x", "configured": bool(TOKEN)}


@app.post("/generate")
def generate(payload: dict, authorization: str | None = Header(default=None)):
    _auth(authorization)
    spec = _clean_spec(payload.get("scene"))
    with tempfile.TemporaryDirectory(prefix="apkstudio-blender-") as tmp:
        root = Path(tmp)
        script = root / "build_scene.py"
        script.write_text(_script(spec, root), encoding="utf-8")
        try:
            result = subprocess.run(
                [BLENDER, "--background", "--factory-startup", "--python", str(script)],
                cwd=tmp, capture_output=True, text=True, timeout=240, check=False,
                env={**os.environ, "HOME": tmp, "TMPDIR": tmp},
            )
        except subprocess.TimeoutExpired:
            raise HTTPException(status_code=504, detail="Blender render timed out")
        if result.returncode != 0:
            detail = (result.stderr or result.stdout or "Blender failed")[-1800:]
            raise HTTPException(status_code=500, detail="Blender build failed: " + detail)
        archive = root / "apk-studio-3d.zip"
        with zipfile.ZipFile(archive, "w", compression=zipfile.ZIP_DEFLATED) as zf:
            for name in ("scene.glb", "scene.blend", "preview.png", "manifest.json"):
                path = root / name
                if path.exists():
                    zf.write(path, arcname=name)
        if not archive.exists() or archive.stat().st_size > 80 * 1024 * 1024:
            raise HTTPException(status_code=500, detail="Generated project archive is invalid or too large")
        return Response(content=archive.read_bytes(), media_type="application/zip", headers={"Content-Disposition": 'attachment; filename="apk-studio-3d-scene.zip"', "Cache-Control": "no-store"})
