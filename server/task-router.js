'use strict';

// Task-driven routing for DevStudio's unified studio workspace.
// Capabilities are advertised honestly: external engines are unavailable until configured.
const ROUTES = [
  { id:'code', agents:['planner','architect','frontend','backend','debug','qa','security','review'], match:/\b(code|coding|html|css|javascript|typescript|python|api|backend|frontend|bug|debug|refactor|kod|dastur|ilova|sayt)\b/i },
  { id:'game', agents:['game','graphics','3d','animation','audio','qa','performance'], match:/\b(game|gaming|unity|unreal|godot|3d game|o.?yin|sahna|character|physics)\b/i },
  { id:'creative', agents:['ui','ux','image','graphics','3d','animation','review'], match:/\b(design|creative|ui|ux|logo|icon|rasm|ikonka|dizayn|interfeys|maket|konsept)\b/i },
  { id:'3d', agents:['3d','graphics','animation','game','qa'], match:/\\b(blender|3d|mesh|modellash|uch o‘lchamli)\\b/i },
  { id:'media', agents:['image','video','audio','animation','graphics','motion','editor','qa'], match:/\b(image|photo|video|audio|voice|rasm|surat|ovoz|montaj|animatsiya|after effects|motion graphics|compositing|keyframe|timeline)\b/i },
  { id:'app', agents:['planner','architect','mobile','frontend','backend','database','api','qa','release'], match:/\b(android|apk|aab|mobile|app|application|database|android|mobil|apk|ilova|build)\b/i },
  { id:'automation', agents:['planner','backend','integration','devops','security'], match:/\b(automation|workflow|github|deploy|ci\/cd|integratsiya|avtomatlashtir|ulash)\b/i }
];

function routeTask(input) {
  const text=String(input||'').slice(0,6000);
  const matches=ROUTES.filter(route=>route.match.test(text));
  const ids=[...new Set(matches.flatMap(route=>route.agents))];
  return { studios:matches.map(route=>route.id), agents:ids.length?ids:['planner'], primary:matches[0]?.id||'general' };
}

function studioCapabilities() {
  return [
    {id:'code',name:'Code Studio',status:'available',engine:'built-in multi-agent + configured LLM providers'},
    {id:'game',name:'Game Studio',status:'prototype',engine:'browser HTML/Canvas preview; external Unity/Unreal workers not configured'},
    {id:'creative',name:'Creative Studio',status:'partial',engine:'LLM-assisted design and SVG icon generation'},
    {id:'3d',name:'3D Studio',status:process.env.BLENDER_WORKER_URL&&process.env.BLENDER_WORKER_TOKEN?'available':'planned',engine:'Claude scene planner + isolated Blender cloud worker'},
    {id:'media',name:'Media Studio',status:'prototype',engine:'browser video timeline editor + optional ComfyUI workflow bridge; FFmpeg/cloud render worker not configured'},
    {id:'app',name:'App Builder Studio',status:'partial',engine:'web app workflow + configured Android GitHub Actions build'},
    {id:'automation',name:'Automation Studio',status:'partial',engine:'GitHub diagnosis and safe Auto-Fix pull requests'}
  ];
}

module.exports={routeTask,studioCapabilities};
