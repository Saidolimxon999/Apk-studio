/* AI Video Studio: local timeline editor + optional ComfyUI workflow bridge. */
(()=>{
'use strict';
const root=document.getElementById('studioV2');if(!root||document.getElementById('videoStudio'))return;
const page=document.createElement('section');page.id='videoStudio';page.className='studio-v2-page video-studio-page';page.dataset.pageView='video';
page.innerHTML='<div class="vs-head"><div><span class="eyebrow">AI VIDEO STUDIO</span><h1>Video Studio</h1><p>Montaj, qatlamlar, effektlar va AI video yaratish.</p></div><button class="studio-v2-window-close" type="button" aria-label="Oynani yopish">×</button></div><div class="vs-tabs"><button class="active" data-vtab="edit">Montaj</button><button data-vtab="ai">AI video yaratish</button></div><section class="vs-view active" data-vview="edit"><div class="vs-toolbar"><label class="vs-file">＋ Media qo‘shish<input id="vsFiles" type="file" accept="video/*,image/*,audio/*" multiple hidden></label><button id="vsAddText" type="button">T + Matn qatlam</button><button id="vsSave" type="button">Loyihani saqlash</button><button id="vsExport" class="primary" type="button">⬇ Video eksport</button></div><div class="vs-editor-grid"><div class="vs-preview-panel"><div class="vs-preview-top"><span>KO‘RISH OYNASI</span><span id="vsPreviewTime">00:00 / 00:00</span></div><div class="vs-stage"><video id="vsVideo" playsinline controls hidden></video><img id="vsImage" hidden alt="Tanlangan kadr"><div id="vsTextOverlay"></div><div class="vs-empty" id="vsEmpty">Video yoki rasm qo‘shing</div></div><div class="vs-playbar"><button id="vsPlay" type="button">▶</button><input id="vsSeek" type="range" min="0" max="1000" value="0"><span id="vsDuration">00:00</span></div></div><aside class="vs-inspector"><h3>Qatlam / Effekt</h3><div id="vsInspector"><p class="muted">Timeline’dan klip tanlang.</p></div><hr><h3>Tezkor effektlar</h3><label>Yorqinlik <input id="vsBrightness" type="range" min="50" max="160" value="100"></label><label>Kontrast <input id="vsContrast" type="range" min="50" max="180" value="100"></label><label>Rang <input id="vsSaturate" type="range" min="0" max="200" value="100"></label><label>Xiralashtirish <input id="vsBlur" type="range" min="0" max="12" value="0"></label><button id="vsResetFx" type="button">Effektlarni tiklash</button></aside></div><div class="vs-timeline"><div class="vs-timeline-head"><b>VAQT CHIZIG‘I</b><span id="vsClipCount">0 ta qatlam</span></div><div class="vs-track-label">VIDEO / RASM</div><div class="vs-track" id="vsMediaTrack"><span class="vs-empty-track">Media qo‘shilmagan</span></div><div class="vs-track-label">MATN</div><div class="vs-track" id="vsTextTrack"><span class="vs-empty-track">Matn qatlamlari shu yerda</span></div><div class="vs-track-label">AUDIO</div><div class="vs-track" id="vsAudioTrack"><span class="vs-empty-track">Audio qo‘shilmagan</span></div></div><p class="vs-note">Montaj brauzerda ishlaydi. Eksport WebM; MP4/H.264 uchun FFmpeg worker ulanishi kerak.</p></section><section class="vs-view" data-vview="ai"><div class="vs-ai-grid"><div class="vs-ai-card"><span class="eyebrow">TEXT / IMAGE TO VIDEO</span><h2>AI yordamida video yarating</h2><p>ComfyUI API workflow va HTTPS server ulangan bo‘lsa model video yaratiladi. Ulanmagan bo‘lsa, lokal animatsion WebM demo tayyorlanadi.</p><label>ComfyUI server manzili<input id="vsComfyUrl" type="url" placeholder="https://comfyui-server.example"></label><label>Prompt<textarea id="vsPrompt" rows="4" placeholder="Kamera asta yaqinlashadi, quyosh botishi, cinematic..."></textarea></label><label>ComfyUI API workflow JSON<input id="vsWorkflowFile" type="file" accept=".json,application/json"></label><label>Image-to-video uchun rasm (ixtiyoriy)<input id="vsInputImage" type="file" accept="image/*"></label><label>Rasm node ID (ixtiyoriy)<input id="vsImageNodeId" placeholder="Masalan: 12"></label><label>Rasm input nomi<input id="vsImageInputName" value="image"></label><label>Matn node ID (ixtiyoriy)<input id="vsNodeId" placeholder="Masalan: 6"></label><label>Matn input nomi<input id="vsInputName" value="text"></label><button id="vsGenerate" class="primary" type="button">✦ AI workflow / lokal video yaratish</button><p id="vsAiStatus" class="vs-status" role="status">Lokal video generator tayyor. Prompt yozib, tugmani bosing.</p></div><div class="vs-ai-card"><span class="eyebrow">GENERATION RESULT</span><h2>Natija</h2><div id="vsAiResult" class="vs-result">Yaratilgan video shu yerda ko‘rinadi.</div><p class="vs-note">Video qurilma brauzerida WebM formatida yaratiladi.</p></div></div></section>';
root.append(page);
// Keep optional ComfyUI workflow controls visible for real model-backed generation.
const nav=document.querySelector('#appDrawer .drawer-studio-nav');if(nav){const b=document.createElement('button');b.className='app-menu-item';b.dataset.page='video';b.innerHTML='<span class="drawer-icon">▣</span><span>Video Studio</span>';nav.append(b);b.addEventListener('click',()=>{window.showDevStudioPage&&window.showDevStudioPage('video');window.setDevStudioDrawer&&window.setDevStudioDrawer(false)})}
page.querySelector('.studio-v2-window-close').addEventListener('click',()=>window.showDevStudioPage&&window.showDevStudioPage('ai'));
const css='.video-studio-page{padding:22px!important;color:var(--text)}.vs-head{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:18px}.vs-head h1{margin:5px 0;font-size:clamp(25px,4vw,36px)}.vs-head p{margin:0;color:var(--muted)}.vs-tabs,.vs-toolbar{display:flex;gap:8px;flex-wrap:wrap;margin:12px 0}.vs-tabs button,.vs-toolbar button,.vs-file,.vs-inspector button{border:1px solid var(--line);border-radius:10px;padding:10px 14px;background:rgba(255,255,255,.06);color:var(--text);cursor:pointer}.vs-tabs button.active{background:rgba(101,232,255,.16);border-color:var(--cyan)}.vs-view{display:none}.vs-view.active{display:block}.vs-file{display:inline-flex;align-items:center}.vs-editor-grid{display:grid;grid-template-columns:minmax(0,1fr) 260px;gap:14px}.vs-preview-panel,.vs-inspector,.vs-timeline,.vs-ai-card{background:rgba(10,16,34,.78);border:1px solid var(--line);border-radius:14px;padding:14px;min-width:0}.vs-preview-top,.vs-timeline-head{display:flex;justify-content:space-between;color:var(--muted);font-size:12px;margin-bottom:10px}.vs-stage{position:relative;display:grid;place-items:center;aspect-ratio:16/9;max-height:56vh;background:#05070d;border-radius:10px;overflow:hidden}.vs-stage video,.vs-stage img{width:100%;height:100%;object-fit:contain}.vs-empty{position:absolute;color:#9aa8c7}.vs-stage #vsTextOverlay{position:absolute;inset:0;display:grid;place-items:center;pointer-events:none;text-align:center;font-size:clamp(18px,4vw,42px);font-weight:800;text-shadow:0 2px 10px #000}.vs-playbar{display:flex;align-items:center;gap:10px;margin-top:10px}.vs-playbar input{flex:1}.vs-inspector h3{margin:4px 0 12px}.vs-inspector label,.vs-ai-card label{display:grid;gap:6px;margin:12px 0;color:var(--muted);font-size:13px}.vs-inspector input{width:100%}.vs-timeline{margin-top:14px;overflow:hidden}.vs-track-label{font-size:11px;color:var(--muted);padding:9px 0 4px}.vs-track{display:flex;gap:7px;min-height:48px;align-items:center;border-top:1px solid var(--line);overflow-x:auto;padding:5px 0}.vs-clip{padding:9px 12px;border:1px solid rgba(101,232,255,.35);background:rgba(101,232,255,.12);border-radius:8px;color:var(--text);white-space:nowrap;cursor:pointer}.vs-clip.active{outline:2px solid var(--cyan)}.vs-empty-track,.vs-note,.vs-status{font-size:12px;color:var(--muted);line-height:1.5}.vs-ai-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px}.vs-ai-card h2{margin:7px 0}.vs-ai-card input,.vs-ai-card textarea{width:100%;padding:10px;border-radius:8px;border:1px solid var(--line);background:#0a1020;color:var(--text)}.vs-result{min-height:200px;display:grid;place-items:center;background:#05070d;border-radius:10px;color:var(--muted);overflow:hidden}.vs-result video{width:100%;max-height:360px}@media(max-width:760px){.video-studio-page{padding:14px!important}.vs-editor-grid,.vs-ai-grid{grid-template-columns:1fr}.vs-stage{max-height:42vh}}';
const style=document.createElement('style');style.textContent=css;document.head.append(style);
const $=id=>document.getElementById(id),video=$('vsVideo'),image=$('vsImage');let media=[],texts=[],selected=null,workflow=null;
const fmt=n=>{n=Math.max(0,Number(n)||0);return String(Math.floor(n/60)).padStart(2,'0')+':'+String(Math.floor(n%60)).padStart(2,'0')};
function applyFx(){video.style.filter='brightness('+$('vsBrightness').value+'%) contrast('+$('vsContrast').value+'%) saturate('+$('vsSaturate').value+'%) blur('+$('vsBlur').value+'px)';image.style.filter=video.style.filter}
['vsBrightness','vsContrast','vsSaturate','vsBlur'].forEach(id=>$(id).addEventListener('input',applyFx));
$('vsResetFx').addEventListener('click',()=>{['vsBrightness','vsContrast','vsSaturate','vsBlur'].forEach((id,i)=>$(id).value=[100,100,100,0][i]);applyFx()});
page.querySelectorAll('[data-vtab]').forEach(b=>b.addEventListener('click',()=>{page.querySelectorAll('[data-vtab]').forEach(x=>x.classList.toggle('active',x===b));page.querySelectorAll('[data-vview]').forEach(x=>x.classList.toggle('active',x.dataset.vview===b.dataset.vtab))}));
function selectedItem(){return media.find(x=>x.id===selected)||texts.find(x=>x.id===selected)}
function updateOverlay(){const t=texts[0];$('vsTextOverlay').textContent=t?t.text:''}
function render(){[['vsMediaTrack',media.filter(x=>x.kind!=='audio')],['vsTextTrack',texts],['vsAudioTrack',media.filter(x=>x.kind==='audio')]].forEach(([id,items])=>{const host=$(id);host.replaceChildren();if(!items.length){const s=document.createElement('span');s.className='vs-empty-track';s.textContent='Hozircha qatlam yo‘q';host.append(s)}items.forEach(item=>{const b=document.createElement('button');b.className='vs-clip'+(item.id===selected?' active':'');b.textContent=(item.kind==='text'?'T · ':'')+item.name;b.addEventListener('click',()=>select(item.id));host.append(b)})});$('vsClipCount').textContent=(media.length+texts.length)+' ta qatlam'}
function select(id){selected=id;const item=selectedItem();if(!item)return;const box=$('vsInspector');box.replaceChildren();const title=document.createElement('p');title.textContent=item.name;box.append(title);if(item.kind==='text'){const input=document.createElement('textarea');input.rows=3;input.value=item.text;input.addEventListener('input',()=>{item.text=input.value;updateOverlay()});box.append(input)}const del=document.createElement('button');del.textContent='Qatlamni o‘chirish';del.addEventListener('click',()=>remove(id));box.append(del);if(item.kind==='video'){video.src=item.url;video.hidden=false;image.hidden=true;$('vsEmpty').hidden=true;video.load()}else if(item.kind==='image'){image.src=item.url;image.hidden=false;video.hidden=true;$('vsEmpty').hidden=true}else if(item.kind==='audio'){$('vsEmpty').hidden=false;$('vsEmpty').textContent='Audio klip tanlandi: '+item.name;video.hidden=true;image.hidden=true}updateOverlay();render()}
function remove(id){media=media.filter(x=>x.id!==id);texts=texts.filter(x=>x.id!==id);selected=null;render();$('vsInspector').textContent='Timeline’dan klip tanlang.';if(media.find(x=>x.kind!=='audio'))select(media.find(x=>x.kind!=='audio').id);else{$('vsEmpty').hidden=false;video.hidden=true;image.hidden=true}}
$('vsFiles').addEventListener('change',e=>{Array.from(e.target.files).forEach(file=>{const kind=file.type.startsWith('video/')?'video':file.type.startsWith('image/')?'image':file.type.startsWith('audio/')?'audio':null;if(!kind)return;const item={id:crypto.randomUUID(),kind,name:file.name,file,url:URL.createObjectURL(file)};media.push(item);if(!selected&&kind!=='audio')select(item.id)});e.target.value='';render()});
$('vsAddText').addEventListener('click',()=>{const item={id:crypto.randomUUID(),kind:'text',name:'Matn '+(texts.length+1),text:'Sarlavha'};texts.push(item);select(item.id)});
$('vsPlay').addEventListener('click',()=>{if(video.hidden)return;if(video.paused)video.play();else video.pause()});video.addEventListener('play',()=>$('vsPlay').textContent='Ⅱ');video.addEventListener('pause',()=>$('vsPlay').textContent='▶');
video.addEventListener('timeupdate',()=>{const d=video.duration||0;$('vsSeek').value=d?Math.round(video.currentTime/d*1000):0;$('vsPreviewTime').textContent=fmt(video.currentTime)+' / '+fmt(d);$('vsDuration').textContent=fmt(d)});
$('vsSeek').addEventListener('input',()=>{if(video.duration)video.currentTime=video.duration*Number($('vsSeek').value)/1000});
$('vsSave').addEventListener('click',()=>{const data={version:1,media:media.map(x=>({name:x.name,kind:x.kind})),texts:texts.map(x=>({name:x.name,text:x.text})),effects:{brightness:$('vsBrightness').value,contrast:$('vsContrast').value,saturate:$('vsSaturate').value,blur:$('vsBlur').value}};const url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='video-studio-project.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),5000)});
$('vsExport').addEventListener('click',async()=>{if(video.hidden||!video.src||!video.videoWidth){$('vsPreviewTime').textContent='Eksport uchun video klip tanlang';return}if(!window.MediaRecorder||!HTMLCanvasElement.prototype.captureStream){$('vsPreviewTime').textContent='Brauzer WebM eksportini qo‘llamaydi';return}try{const canvas=document.createElement('canvas');canvas.width=1280;canvas.height=720;const ctx=canvas.getContext('2d'),stream=canvas.captureStream(30),mime=MediaRecorder.isTypeSupported('video/webm;codecs=vp9')?'video/webm;codecs=vp9':'video/webm',recorder=new MediaRecorder(stream,{mimeType:mime}),chunks=[];recorder.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};recorder.onstop=()=>{const url=URL.createObjectURL(new Blob(chunks,{type:'video/webm'})),a=document.createElement('a');a.href=url;a.download='video-studio-export.webm';a.click();setTimeout(()=>URL.revokeObjectURL(url),10000);$('vsPreviewTime').textContent='Eksport tayyor'};const draw=()=>{if(video.paused||video.ended)return;ctx.fillStyle='#000';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.filter=video.style.filter||'none';const scale=Math.min(canvas.width/video.videoWidth,canvas.height/video.videoHeight),w=video.videoWidth*scale,h=video.videoHeight*scale;ctx.drawImage(video,(canvas.width-w)/2,(canvas.height-h)/2,w,h);ctx.filter='none';if(texts[0]){ctx.fillStyle='#fff';ctx.font='bold 48px sans-serif';ctx.textAlign='center';ctx.shadowColor='#000';ctx.shadowBlur=8;ctx.fillText(texts[0].text,canvas.width/2,canvas.height*.86,canvas.width-80)}requestAnimationFrame(draw)};video.currentTime=0;recorder.start();await video.play();draw();video.onended=()=>{recorder.stop();stream.getTracks().forEach(t=>t.stop())}}catch(err){$('vsPreviewTime').textContent='Eksport xatosi: '+err.message}});

// Optional real video generation through a user-provided ComfyUI API workflow.
// The local motion-graphics generator remains available when no workflow is configured.
$('vsWorkflowFile').addEventListener('change',async event=>{
 const file=event.target.files?.[0];if(!file){workflow=null;return}
 try{workflow=JSON.parse(await file.text());$('vsAiStatus').textContent='Workflow JSON yuklandi. ComfyUI server manzilini kiriting.'}
 catch(error){workflow=null;$('vsAiStatus').textContent='Workflow JSON xato: '+error.message}
});
async function deliverVideoBlob(blob,title,extension='webm'){
 if(!blob||!blob.size)throw Error('Video fayli bo‘sh qaytdi');
 const url=URL.createObjectURL(blob),host=$('vsAiResult');host.replaceChildren();
 const out=document.createElement('video');out.controls=true;out.playsInline=true;out.src=url;out.style.width='100%';out.style.maxHeight='360px';host.append(out);
 const fileName='apk-studio-video-'+new Date().toISOString().replace(/[:.]/g,'-')+'.'+extension;
 const save=document.createElement('a');save.href=url;save.download=fileName;save.textContent='⬇ Videoni yuklab olish';save.className='vs-clip';save.style.display='inline-block';host.append(save);
 const chat=document.getElementById('aiMessages');
 if(chat){const bubble=document.createElement('div');bubble.className='chat-message assistant';const label=document.createElement('p');label.textContent='🎬 Video tayyor: '+title;bubble.append(label);const preview=document.createElement('video');preview.controls=true;preview.playsInline=true;preview.src=url;preview.style.cssText='display:block;width:min(100%,560px);max-height:360px;border-radius:12px;background:#000';bubble.append(preview);const link=document.createElement('a');link.href=url;link.download=fileName;link.textContent='Videoni yuklab olish';link.style.display='inline-block';link.style.marginTop='8px';bubble.append(link);chat.append(bubble);chat.scrollTop=chat.scrollHeight;window.dispatchEvent(new CustomEvent('devstudio:video-ready',{detail:{url,fileName,title,mime:blob.type,size:blob.size}}))}
 const emulator=document.getElementById('studioV2SimulatorMount');
 if(emulator){let panel=document.getElementById('vsEmulatorOutput');if(!panel){panel=document.createElement('section');panel.id='vsEmulatorOutput';panel.className='vs-ai-card';panel.style.margin='14px 0';emulator.prepend(panel)}panel.replaceChildren();const h=document.createElement('h3');h.textContent='Video Studio — tayyor media';const v=document.createElement('video');v.controls=true;v.playsInline=true;v.src=url;v.style.cssText='width:100%;max-height:360px;background:#000;border-radius:12px';const a=document.createElement('a');a.href=url;a.download=fileName;a.textContent='Emulyatordan videoni yuklab olish';panel.append(h,v,a)}
 return {url,fileName};
}
async function generateWithComfyUI(prompt){
 const base=$('vsComfyUrl').value.trim().replace(/\/+$/,'');
 if(!/^https:\/\//i.test(base))throw Error('ComfyUI uchun HTTPS server manzilini kiriting. Oddiy HTTPS sayt ichida http://localhost manzili bloklanadi.');
 if(!workflow||typeof workflow!=='object')throw Error('Avval ComfyUI API workflow JSON faylini yuklang.');
 const graph=JSON.parse(JSON.stringify(workflow));
 const nodeId=$('vsNodeId').value.trim(),inputName=$('vsInputName').value.trim()||'text';
 if(nodeId){
  if(!graph[nodeId]?.inputs)throw Error('Matn node ID topilmadi: '+nodeId);
  graph[nodeId].inputs[inputName]=prompt;
 }else{
  let injected=false;
  for(const node of Object.values(graph)){if(!node?.inputs)continue;for(const key of ['text','prompt','positive'])if(typeof node.inputs[key]==='string'){node.inputs[key]=prompt;injected=true;break}if(injected)break}
  if(!injected)throw Error('Workflow matn node topilmadi. Matn node ID va input nomini kiriting.');
 }
 const imageFile=$('vsInputImage').files?.[0],imageNode=$('vsImageNodeId').value.trim(),imageInput=$('vsImageInputName').value.trim()||'image';
 if(imageFile){
  if(!imageNode||!graph[imageNode]?.inputs)throw Error('Image-to-video uchun rasm node ID kiriting.');
  const form=new FormData();form.append('image',imageFile);
  const upload=await fetch(base+'/upload/image',{method:'POST',body:form});
  const uploaded=await upload.json().catch(()=>({}));if(!upload.ok||!uploaded.name)throw Error(uploaded.error||'ComfyUI rasmni qabul qilmadi.');
  graph[imageNode].inputs[imageInput]=uploaded.name;
 }
 $('vsAiStatus').textContent='ComfyUI workflow yuborilmoqda…';
 const submitted=await fetch(base+'/prompt',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({prompt:graph,client_id:crypto.randomUUID()})});
 const queued=await submitted.json().catch(()=>({}));if(!submitted.ok||!queued.prompt_id)throw Error(queued.error?.message||queued.error||'ComfyUI prompt yuborilmadi.');
 let outputs=null;
 for(let i=0;i<180;i++){
  await new Promise(resolve=>setTimeout(resolve,2000));
  const response=await fetch(base+'/history/'+encodeURIComponent(queued.prompt_id));
  const history=await response.json().catch(()=>({}));const record=history[queued.prompt_id]||Object.values(history)[0];
  if(record?.status?.status_str==='error')throw Error('ComfyUI workflow xato bilan tugadi.');
  if(record?.outputs&&Object.keys(record.outputs).length){outputs=record.outputs;break}
  $('vsAiStatus').textContent='AI video yaratilmoqda… '+((i+1)*2)+' soniya';
 }
 if(!outputs)throw Error('ComfyUI javobi vaqtida kelmadi (6 daqiqa). Serverdagi queue holatini tekshiring.');
 const candidates=[];
 for(const node of Object.values(outputs))for(const group of ['videos','gifs'])for(const item of node?.[group]||[])candidates.push(item);
 const result=candidates.find(item=>/\.(mp4|webm|gif|mov)$/i.test(item.filename||''))||candidates[0];
 if(!result?.filename)throw Error('Workflow tugadi, ammo video output topilmadi. Workflow oxiriga VHS Video Combine yoki video output node qo‘shing.');
 const params=new URLSearchParams({filename:result.filename,subfolder:result.subfolder||'',type:result.type||'output'});
 const file=await fetch(base+'/view?'+params.toString());if(!file.ok)throw Error('ComfyUI tayyor videoni yuklab bera olmadi.');
 const blob=await file.blob(),extension=(result.filename.split('.').pop()||'mp4').toLowerCase();
 await deliverVideoBlob(blob,prompt,extension);
 $('vsAiStatus').textContent='✓ ComfyUI AI video tayyorlandi, chat va emulyatorga joylandi.';
}

$('vsGenerate').addEventListener('click',async()=>{
 const prompt=$('vsPrompt').value.trim();
 if(!prompt){$('vsAiStatus').textContent='Avval video uchun g‘oya yoki matn yozing.';return}
 if(!workflow&&(!window.MediaRecorder||!HTMLCanvasElement.prototype.captureStream)){$('vsAiStatus').textContent='Bu brauzer lokal WebM eksportini qo‘llamaydi. ComfyUI workflow ulang yoki Chrome’ni yangilang.';return}
 const button=$('vsGenerate');button.disabled=true;$('vsAiStatus').textContent=workflow?'ComfyUI AI video tayyorlanmoqda…':'Lokal animatsion video tayyorlanmoqda…';
 try{
  if(workflow){await generateWithComfyUI(prompt);return}
  const canvas=document.createElement('canvas');canvas.width=1280;canvas.height=720;
  const ctx=canvas.getContext('2d'),stream=canvas.captureStream(30);
  const mime=MediaRecorder.isTypeSupported('video/webm;codecs=vp9')?'video/webm;codecs=vp9':(MediaRecorder.isTypeSupported('video/webm;codecs=vp8')?'video/webm;codecs=vp8':'video/webm');
  const recorder=new MediaRecorder(stream,{mimeType:mime,videoBitsPerSecond:4500000}),chunks=[];
  const words=prompt.split(/\s+/).filter(Boolean),lines=[];
  let line='';
  for(const word of words){if((line+' '+word).trim().length>30){lines.push(line);line=word}else line=(line+' '+word).trim()}
  if(line)lines.push(line);
  const title=(lines.slice(0,4).join(' ')||'Yangi video').slice(0,100);
  const duration=8,startAt=performance.now();
  const draw=now=>{
   const t=Math.min(1,(now-startAt)/(duration*1000)),w=canvas.width,h=canvas.height;
   const g=ctx.createLinearGradient(Math.sin(t*3)*w*.5,0,w, h);g.addColorStop(0,'#081329');g.addColorStop(.5,'#163d61');g.addColorStop(1,'#321b4d');
   ctx.fillStyle=g;ctx.fillRect(0,0,w,h);
   for(let i=0;i<55;i++){const x=(i*173+t*(35+(i%5)*13))%(w+40)-20,y=(i*97+Math.sin(t*6+i)*35)%(h+40)-20;ctx.globalAlpha=.12+(i%4)*.06;ctx.fillStyle='#b8edff';ctx.beginPath();ctx.arc(x,y,2+(i%3),0,Math.PI*2);ctx.fill()}
   ctx.globalAlpha=1;
   const pulse=1+Math.sin(t*Math.PI*2)*.025;ctx.save();ctx.translate(w/2,h/2);ctx.scale(pulse,pulse);
   ctx.textAlign='center';ctx.textBaseline='middle';ctx.shadowColor='#000';ctx.shadowBlur=22;
   ctx.fillStyle='#fff';ctx.font='800 58px Manrope,Arial,sans-serif';
   const visible=Math.max(1,Math.ceil(lines.length*Math.min(1,t*1.5+.15)));
   lines.slice(0,Math.min(visible,5)).forEach((txt,i)=>ctx.fillText(txt,0,(i-(Math.min(visible,5)-1)/2)*76,w-140));
   ctx.shadowBlur=0;ctx.fillStyle='rgba(255,255,255,.7)';ctx.font='500 20px Arial';ctx.fillText('APK STUDIO · VIDEO STUDIO',0,245);
   ctx.restore();
   ctx.fillStyle='rgba(255,255,255,.25)';ctx.fillRect(80,h-54,w-160,4);ctx.fillStyle='#9cecff';ctx.fillRect(80,h-54,(w-160)*t,4);
   if(t<1&&recorder.state==='recording')requestAnimationFrame(draw);else if(recorder.state==='recording')recorder.stop();
  };
  const blobPromise=new Promise((resolve,reject)=>{let watchdog;recorder.ondataavailable=e=>{if(e.data?.size)chunks.push(e.data)};recorder.onerror=e=>{clearTimeout(watchdog);reject(e.error||new Error('Video yozishda xatolik'))};recorder.onstop=()=>{clearTimeout(watchdog);resolve(new Blob(chunks,{type:recorder.mimeType||'video/webm'}))};watchdog=setTimeout(()=>{if(recorder.state==='recording')recorder.stop()},11000)});
  recorder.start(250);requestAnimationFrame(draw);
  const blob=await blobPromise;stream.getTracks().forEach(track=>track.stop());
  await deliverVideoBlob(blob,title,'webm');
  $('vsAiStatus').textContent='✓ Lokal animatsion WebM tayyorlandi, chat va emulyatorga joylandi. Bu fotorealistik AI footage emas.';
 }catch(err){$('vsAiStatus').textContent='Video yaratishda xatolik: '+(err.message||String(err))}
 finally{button.disabled=false}
});
render();
})();