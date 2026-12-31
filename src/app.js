const $=s=>document.querySelector(s);
window.__devstudioAppNavigation=true;

// Animated page navigation: a black interstitial where particles gather into icons.
let currentView=null;
let navTransitionBusy=false;
function playNavTransition(done){
 if(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches){done();return}
 const layer=document.createElement('div');
 layer.className='nav-particle-transition';
 layer.innerHTML='<canvas aria-hidden="true"></canvas><div class="nav-transition-title">Bugun nima qilamiz?</div>';
 document.body.appendChild(layer);
 const canvas=layer.querySelector('canvas'),ctx=canvas.getContext('2d'),transitionTitle=layer.querySelector('.nav-transition-title');
 setTimeout(()=>transitionTitle?.classList.add('visible'),320);
 const dpr=Math.min(window.devicePixelRatio||1,2),w=window.innerWidth,h=window.innerHeight;
 canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);
 const mask=document.createElement('canvas');mask.width=520;mask.height=170;
 const m=mask.getContext('2d');m.fillStyle='#fff';m.textAlign='center';m.textBaseline='middle';
 m.font='38px Manrope,Arial,sans-serif';
 ['⌂','⌘','✦','▣','◉'].forEach((glyph,n)=>m.fillText(glyph,58+n*101,43));
 m.font='800 25px Manrope,Arial,sans-serif';
 m.fillText('Bugun nima qilamiz?',260,125);
 const pixels=m.getImageData(0,0,mask.width,mask.height).data,targets=[];
 const scale=Math.min(1,w/580);
 for(let y=8;y<162;y+=3)for(let x=5;x<515;x+=3){
  if(pixels[(y*mask.width+x)*4+3]>100)targets.push({x:w/2+(x-260)*scale,y:h/2-78+(y-85)*scale});
 }
 const particles=targets.filter((_,n)=>n%2===0).map(target=>({
  x:w/2+(Math.random()-.5)*38,
  y:h/2+(Math.random()-.5)*38,
  target,delay:Math.random()*.18,size:.75+Math.random()*1.25
 }));
 const startTime=performance.now(),duration=1050;
 function draw(now){
  const raw=Math.min(1,(now-startTime)/duration);ctx.clearRect(0,0,w,h);
  ctx.fillStyle='rgba(2,3,5,.985)';ctx.fillRect(0,0,w,h);
  for(const p of particles){
   const t=Math.max(0,Math.min(1,(raw-p.delay)/(1-p.delay)));
   const ease=1-Math.pow(1-t,3);
   const x=p.x+(p.target.x-p.x)*ease,y=p.y+(p.target.y-p.y)*ease;
   ctx.globalAlpha=Math.min(1,t*2.2)*(1-raw*.05);
   ctx.fillStyle='#f3f7ff';ctx.shadowColor='#dcecff';ctx.shadowBlur=5;
   ctx.beginPath();ctx.arc(x,y,p.size,0,Math.PI*2);ctx.fill();
  }
  ctx.globalAlpha=1;ctx.shadowBlur=0;
  if(raw<1)requestAnimationFrame(draw);
  else{done();layer.classList.add('leaving');setTimeout(()=>layer.remove(),300)}
 }
 requestAnimationFrame(draw);
}
function switchView(view,instant=false){
 const sections=[...document.querySelectorAll('.view-section[data-view]')];
 if(!sections.some(section=>section.dataset.view===view)||(!instant&&view===currentView)||navTransitionBusy)return;
 const activate=()=>{
  sections.forEach(section=>{
   const visible=section.dataset.view===view;
   section.hidden=!visible;
   if(visible&&!instant){section.classList.remove('nav-view-enter');void section.offsetWidth;section.classList.add('nav-view-enter')}
  });
  document.querySelectorAll('.bottom-nav-item[data-view-target],.app-menu-item[data-view-target],.nav-item[data-view-target]').forEach(button=>{
   const active=button.dataset.viewTarget===view;
   button.classList.toggle('active',active);
   button.setAttribute('aria-current',active?'page':'false');
  });
  currentView=view;
  window.scrollTo({top:0,behavior:'auto'});
  navTransitionBusy=false;
 };
 if(instant){activate();return}
 navTransitionBusy=true;
 playNavTransition(activate);
}
document.addEventListener('click',event=>{
 const button=event.target.closest('.bottom-nav-item[data-view-target],.app-menu-item[data-view-target],.nav-item[data-view-target]');
 if(!button)return;
 event.preventDefault();
 switchView(button.dataset.viewTarget);
 closeAppDrawer();
},true);

const agentRoster=[["planner","Rejalashtirish"],["architect","Arxitektura"],["product","Product"],["ui","UI dizayn"],["ux","UX"],["frontend","Frontend"],["backend","Backend"],["mobile","Mobil"],["desktop","Desktop"],["game","O‘yin"],["graphics","Grafika"],["3d","3D"],["animation","Animatsiya"],["image","Rasm tahlili"],["video","Video"],["audio","Audio"],["qa","QA test"],["debug","Bug hunter"],["performance","Tezlik"],["security","Xavfsizlik"],["accessibility","Qulaylik"],["api","API"],["database","Ma’lumotlar"],["review","Kod review"],["release","Build"],["devops","DevOps"],["docs","Hujjatlar"],["localization","Tarjima"],["data","Data"],["integration","Integratsiya"]];
const files={html:`<!doctype html>
<html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Mening loyiham</title></head>
<body><main><h1>Salom, DevStudio AI!</h1><p>Bu sizning birinchi jonli preview sahifangiz.</p><button onclick="document.querySelector('p').textContent='Tugma ishladi!'">Sinab ko‘rish</button></main></body></html>`,
css:`body{font-family:Arial,sans-serif;background:#f3f7ff;color:#15223b;padding:35px}main{max-width:650px;margin:10vh auto;padding:35px;background:white;border-radius:20px;box-shadow:0 15px 45px #243b6420}h1{color:#4268d8}button{background:#4268d8;color:white;border:0;padding:12px 18px;border-radius:9px}`,
js:`// JavaScript kodingizni shu yerga yozing
console.log("DevStudio AI tayyor!");`};
let active='html';
const editor=$('#codeEditor');
function setEditor(){editor.disabled=false;editor.readOnly=false;editor.removeAttribute('disabled');editor.removeAttribute('readonly');editor.value=files[active];document.querySelectorAll('.file-tab').forEach(b=>b.classList.toggle('selected',b.dataset.file===active));updateLines()}
function updateLines(){$('#lineCount').textContent=editor.value.split('\n').length+' qator'}
function save(){files[active]=editor.value;$('#saveState').textContent='● Saqlangan';localStorage.setItem('devstudio-files',JSON.stringify(files));updateLines()}
function buildPreviewDocument(){
 const parser=new DOMParser();
 const source=String(files.html||'').trim()||'<!doctype html><html><head></head><body></body></html>';
 const doc=parser.parseFromString(source,'text/html');
 if(!doc.head)doc.documentElement.insertBefore(doc.createElement('head'),doc.body||null);
 if(!doc.body)doc.documentElement.appendChild(doc.createElement('body'));
 const style=doc.createElement('style');
 style.textContent=String(files.css||'');
 doc.head.appendChild(style);
 const script=doc.createElement('script');
 script.textContent=String(files.js||'').replace(/<\/script/gi,'<\\/script');
 doc.body.appendChild(script);
 return '<!doctype html>\n'+doc.documentElement.outerHTML;
}
function preview(){
 save();
 const source=buildPreviewDocument();
 ['#preview','#simulatorPreview'].forEach(selector=>{const frame=$(selector);if(frame)frame.srcdoc=source});
}
try{Object.assign(files,JSON.parse(localStorage.getItem('devstudio-files')||'{}'))}catch{}
document.querySelectorAll('.file-tab').forEach(b=>b.onclick=()=>{save();active=b.dataset.file;if(active==='uz'){$('#language').value='UZCODE';$('#uzcodeConsole').hidden=false;$('#runPreview').textContent='▶ UZCODE ishga tushirish'}else{if($('#language').value==='UZCODE')$('#language').value='HTML';$('#uzcodeConsole').hidden=true;$('#runPreview').textContent='▶ Ishga tushirish'}setEditor()});
editor.disabled=false;editor.readOnly=false;editor.addEventListener('input',()=>{files[active]=editor.value;$('#saveState').textContent='● Saqlanmoqda…';updateLines();clearTimeout(window.saveTimer);window.saveTimer=setTimeout(save,250)});editor.addEventListener('focus',()=>{editor.disabled=false;editor.readOnly=false});
$('#runPreview').onclick=()=>$('#language').value==='UZCODE'?runUzcode():preview();$('#refreshPreview').onclick=preview;$('#openEditor').onclick=()=>{switchView('editor');setTimeout(()=>editor.focus(),180)};$('#sampleProject').onclick=()=>{files.html='<!doctype html>\\n<html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Yangi loyiha</title></head><body><main><h1>Yangi loyiha</h1><p>AI yordamida ilova yaratishni boshlang.</p></main></body></html>';files.css='body{font-family:Arial,sans-serif;margin:0;padding:32px;background:#f4f6fb;color:#172033}main{max-width:760px;margin:8vh auto;padding:32px;background:white;border-radius:24px}';files.js='console.log("Yangi loyiha tayyor");';active='html';setEditor();preview()};
$('#newProject').onclick=()=>{if(confirm('Yangi loyiha ochilsinmi?')){files.html='<!doctype html>\n<html><head><meta charset="utf-8"></head><body><h1>Yangi loyiha</h1></body></html>';files.css='';files.js='';active='html';setEditor();preview()}};
$('#importBtn')?.addEventListener('click',()=>$('#fileInput').click());
$('#sidebarImportBtn')?.addEventListener('click',()=>$('#fileInput').click());
$('#sidebarSettingsBtn')?.addEventListener('click',openSettings);
$('#sidebarKeysBtn')?.addEventListener('click',()=>switchView('keys'));
/* Mobile navigation is handled by the single app drawer below. Avoid a second hamburger handler. */

$('#fileInput').onchange=async e=>{const f=e.target.files[0];if(!f)return;const ext=f.name.split('.').pop().toLowerCase();active=ext==='css'?'css':ext==='js'?'js':'html';files[active]=await f.text();setEditor();preview();e.target.value=''};
const modal=$('#settingsModal'),urlInput=$('#backendUrl'),feedback=$('#settingsFeedback');
const drawer=$('#appDrawer'),drawerScrim=$('#drawerScrim');
function openAppDrawer(){if(!drawer)return;drawer.classList.add('open');if(drawerScrim)drawerScrim.hidden=false;$('#menuToggle')?.setAttribute('aria-expanded','true');drawer.setAttribute('aria-hidden','false')}
function closeAppDrawer(){if(!drawer)return;drawer.classList.remove('open');if(drawerScrim)drawerScrim.hidden=true;$('#menuToggle')?.setAttribute('aria-expanded','false');drawer.setAttribute('aria-hidden','true')}
if($('#menuToggle'))$('#menuToggle').onclick=()=>{drawer?.classList.contains('open')?closeAppDrawer():openAppDrawer()};$('#drawerClose')?.addEventListener('click',()=>{closeAppDrawer();hideWorkspaceSidebar()});if(drawerScrim)drawerScrim.onclick=()=>{closeAppDrawer();hideWorkspaceSidebar()};$('#drawerNewProject').onclick=()=>{$('#newProject').click();closeAppDrawer()};$('#drawerImport').onclick=()=>{$('#importBtn').click();closeAppDrawer()};$('#drawerSettings').onclick=()=>{closeAppDrawer();openSettings()};
function openSettings(){let saved=[];try{saved=JSON.parse(localStorage.getItem('devstudio-api-profiles')||'[]')}catch{}const active=saved.find(x=>x.type==='gemini'&&x.key);$('#directGeminiKey').value=active?.key||'';$('#directGeminiModel').value=active?.model||'gemini-3.5-flash';feedback.textContent=active?'Saqlangan Gemini API: '+active.model:'Gemini API kalitini kiriting.';modal.hidden=false}
function closeSettings(){modal.hidden=true}
$('#openSettings').onclick=openSettings;$('#openApiKeys').onclick=()=>switchView('keys');$('#keysShortcut')?.addEventListener('click',()=>switchView('keys'));$('#healthSettings').onclick=openSettings;$('#settingsShortcut')?.addEventListener('click',openSettings);$('#closeSettings').onclick=closeSettings;modal.addEventListener('click',e=>{if(e.target===modal)closeSettings()});
async function saveDirectGemini(){const key=$('#directGeminiKey').value.trim(),model=$('#directGeminiModel').value;if(!key){feedback.textContent='Gemini API Key kiriting.';return}feedback.textContent='API tekshirilmoqda…';$('#saveBackend').disabled=true;try{const r=await fetch('https://generativelanguage.googleapis.com/v1beta/models/'+encodeURIComponent(model)+':generateContent',{method:'POST',headers:{'Content-Type':'application/json','x-goog-api-key':key},body:JSON.stringify({contents:[{parts:[{text:'Javob: OK'}]}],generationConfig:{maxOutputTokens:8,temperature:0}}),cache:'no-store'});const d=await r.json().catch(()=>({}));if(!r.ok)throw Error(d.error?.message||'HTTP '+r.status);localStorage.setItem('devstudio-api-profiles',JSON.stringify([{name:'My API',type:'gemini',endpoint:'',model,key,lastStatus:'ok',lastChecked:new Date().toLocaleString('uz-UZ')} ]));localStorage.setItem('devstudio-active-gemini','0');localStorage.removeItem('devstudio-backend-url');sessionStorage.removeItem('devstudio-access-code');updateBackendStatus();feedback.textContent='✓ Gemini API saqlandi va ishlayapti: '+model}catch(e){feedback.textContent='API xatosi: '+e.message}finally{$('#saveBackend').disabled=false}}$('#saveBackend').onclick=saveDirectGemini;$('#testBackend').onclick=saveDirectGemini;
function updateBackendStatus(){let direct=0;try{direct=JSON.parse(localStorage.getItem('devstudio-api-profiles')||'[]').filter(x=>x.type==='gemini'&&x.key).length}catch{}const on=!!localStorage.getItem('devstudio-backend-url');$('#backendHealth').textContent=direct?'Gemini direct · '+direct+' ta API':'Gemini API ulanmagan';$('#aiBadge').textContent=direct?'GEMINI DIRECT · '+direct+' API':'GEMINI API KERAK';$('#connectionLabel').textContent=direct?'Gemini API · '+direct+' ta': 'AI API kalitini ulang'}
async function testBackend(){const u=urlInput.value.trim().replace(/\/+$/,'');if(!u){feedback.textContent='Avval backend URL kiriting';return}feedback.textContent='Tekshirilmoqda…';try{const base=u.replace(/\/api\/chat$/i,'').replace(/\/health$/i,'');const r=await fetch(base+'/health',{method:'GET',cache:'no-store'});const d=await r.json().catch(()=>({}));feedback.textContent=r.ok&&d.status==='ok'?'Server ishlayapti. AI: '+((d.providers||[]).join(', ')||'hali provayder yo‘q'):'HTTP '+r.status+' — '+(d.error||'Health tekshiruvi muvaffaqiyatsiz')}catch{feedback.textContent='Ulanmadi. URL, server va CORS ni tekshiring'}}

function addMessage(text,role){const el=document.createElement('div');el.className='chat-message '+role;el.textContent=text;$('#aiMessages').appendChild(el);$('#aiMessages').scrollTop=$('#aiMessages').scrollHeight;return el}
function offerChanges(changes){const valid=changes.filter(c=>c&&['html','css','js','uz'].includes(c.file)&&typeof c.content==='string'&&c.content.trim());if(!valid.length)return;valid.forEach(c=>files[c.file]=c.content);active=valid[0].file;if(active==='uz'){$('#language').value='UZCODE';$('#uzcodeConsole').hidden=false;$('#runPreview').textContent='▶ UZCODE ishga tushirish'}setEditor();if(active==='uz')editor.value=files.uz;else preview();addMessage('AI '+valid.length+' ta faylni yangiladi va avtomatik saqladi.','assistant')}
function renderAgents(statuses=[]){const host=$('#agentGrid');if(!host)return;const state=new Map(statuses.map(x=>[x.id,x.status]));host.innerHTML='';agentRoster.forEach(([id,name])=>{const status=state.get(id)||'idle';const el=document.createElement('div');el.className='agent-chip '+(status==='completed'?'completed':status==='working'?'working':'');el.dataset.agent=id;el.innerHTML='<i></i><span></span><small></small>';el.querySelector('span').textContent=name;el.querySelector('small').textContent=status==='completed'?'Bajarildi':status==='not_selected'?'Tanlanmadi':'Kutmoqda';host.appendChild(el)})}
function setSimulator(mode){['#preview','#simulatorPreview'].forEach(selector=>{const frame=$(selector);if(frame){frame.classList.toggle('phone-sim',mode==='phone');frame.classList.toggle('desktop-sim',mode==='desktop')}});document.querySelectorAll('[data-simulator]').forEach(b=>b.classList.toggle('selected',b.dataset.simulator===mode));$('#simulatorLabel').textContent=mode==='phone'?'Telefon simulyatori · 390px':'Kompyuter simulyatori · Desktop'}
document.querySelectorAll('[data-simulator]').forEach(b=>b.onclick=()=>setSimulator(b.dataset.simulator));
async function sendAI(){
 const prompt=$('#aiPrompt').value.trim();if(!prompt)return;window.__lastAiPrompt=prompt;
 const sentMessage=addMessage(prompt,'user');document.querySelector('#studioV2 .studio-v2-chat-heading')?.classList.add('is-dismissed');if(typeof window.devstudioDissolveMessage==='function')window.devstudioDissolveMessage(sentMessage);$('#aiPrompt').value='';$('#aiSend').disabled=true;
 let profiles=[];try{profiles=JSON.parse(localStorage.getItem('devstudio-api-profiles')||'[]').filter(x=>x.type==='gemini'&&x.key)}catch{}
 if(profiles.length){
  let active=Math.max(0,Math.min(profiles.length-1,Number(localStorage.getItem('devstudio-active-gemini')||profiles.length-1)));
  const order=[...profiles.slice(active),...profiles.slice(0,active)];
  const projectText='\n\nJoriy loyiha fayllari:\nindex.html:\n'+files.html+'\n\nstyles.css:\n'+files.css+'\n\nscript.js:\n'+files.js+'\n\nUZCODE (.uz):\n'+(files.uz||'Hozircha UZCODE fayli yo‘q');
  const instruction='Sen APK Studio ichidagi dasturchi AI yordamchisisan. Foydalanuvchiga o‘zbek tilida javob ber. Agar kodni o‘zgartirish so‘ralsa, faqat quyidagi JSON formatida javob qaytar: {"reply":"qisqa izoh","changes":[{"file":"html|css|js|uz","content":"faylning to‘liq yangi matni"}]}. Agar kodni o‘zgartirish shart bo‘lmasa changes bo‘sh massiv bo‘lsin. JSON dan tashqari matn yozma. Mavjud loyiha tuzilishini saqla.'+projectText+'\n\nVazifa: '+prompt;
  $('#aiNote').textContent='Gemini API tekshirilmoqda…';renderAgents(agentRoster.map(a=>a[0]));
  let lastError=null,used=null,result=null;
  for(let n=0;n<order.length;n++){
   const profile=order[n],originalIndex=profiles.indexOf(profile);
   try{
    const model=(profile.model||'gemini-2.5-flash').trim();
    const response=await fetch('https://generativelanguage.googleapis.com/v1beta/models/'+encodeURIComponent(model)+':generateContent',{
     method:'POST',headers:{'Content-Type':'application/json','x-goog-api-key':profile.key},
     body:JSON.stringify({contents:[{parts:[{text:instruction}]}],generationConfig:{responseMimeType:'application/json',temperature:0.3}})
    });
    const data=await response.json();if(!response.ok)throw Error(data.error?.message||'HTTP '+response.status);
    const raw=(data.candidates?.[0]?.content?.parts||[]).map(p=>p.text||'').join('').trim();if(!raw)throw Error('Gemini bo‘sh javob qaytardi');
    try{result=JSON.parse(raw)}catch{result=JSON.parse(raw.replace(/^\x60{3}(?:json)?\s*/i,'').replace(/\s*\x60{3}$/,''))}
    used=profile;localStorage.setItem('devstudio-active-gemini',String(originalIndex));profile.lastStatus='ok';profile.lastChecked=Date.now();localStorage.setItem('devstudio-api-profiles',JSON.stringify(JSON.parse(localStorage.getItem('devstudio-api-profiles')||'[]').map(x=>x.name===profile.name&&x.key===profile.key?profile:x)));
    break;
   }catch(e){lastError=e;profile.lastStatus='error';profile.lastError=e.message;profile.lastChecked=Date.now()}
  }
  const saved=JSON.parse(localStorage.getItem('devstudio-api-profiles')||'[]');
  localStorage.setItem('devstudio-api-profiles',JSON.stringify(saved.map(x=>{const p=profiles.find(y=>y.name===x.name&&y.key===x.key);return p||x})));
  window.updateGeminiCount?.();
  if(!used){
   addMessage('Ulangan API kalitlar ishlamadi: '+(lastError?.message||'Noma’lum xato'),'assistant');
   $('#aiNote').textContent='API ishlamadi. Boshqa kalitga o‘tib qayta urinib ko‘ring.';
   const switchBtn=$('#apiSwitchRetry');if(switchBtn)switchBtn.hidden=profiles.length<2;
   renderAgents([]);$('#aiSend').disabled=false;return;
  }
  $('#aiNote').textContent='Ishlayapti: '+used.name+' · '+used.model;
  const switchBtn=$('#apiSwitchRetry');if(switchBtn)switchBtn.hidden=profiles.length<2;
  const reply=result.reply||'Gemini javob berdi.';addMessage(reply,'assistant');speakReply(reply);
  if(Array.isArray(result.changes)&&result.changes.length){offerChanges(result.changes);$('#aiNote').textContent='API: '+used.name+' — kod yangilandi.'}
  renderAgents([]);$('#aiSend').disabled=false;return;
 }
 const endpoint=(localStorage.getItem('devstudio-backend-url')||'').trim();
 if(!endpoint){addMessage('AI ishlashi uchun API kaliti kerak. Profil → API kalitlarim bo‘limidan Google Gemini API kalitini qo‘shing. Backend yoki Render shart emas.','assistant');$('#aiNote').textContent='Gemini API kaliti kiritilmagan — backend talab qilinmaydi.';$('#aiSend').disabled=false;return}
 $('#aiNote').textContent='AI backend so‘rovini bajarmoqda…';renderAgents(agentRoster.map(a=>a[0]));
 try{const apiUrl=endpoint.replace(/\/+$/,'').replace(/\/health$/i,'').replace(/\/api\/chat$/i,'')+'/api/chat';const r=await fetch(apiUrl,{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+(sessionStorage.getItem('devstudio-access-code')||'')},body:JSON.stringify({message:prompt,language:$('#language').value,project:{html:files.html,css:files.css,js:files.js}})}),data=await r.json();if(!r.ok)throw Error(data.error||'HTTP '+r.status);addMessage(data.reply||'AI javobi bo‘sh','assistant');speakReply(data.reply||'');if(data.changes?.length){offerChanges(data.changes);$('#aiNote').textContent='Provayder: '+(data.provider||'AI')+'. Kod yangilandi.'}else $('#aiNote').textContent='Provayder: '+(data.provider||'AI')+'. Tayyor.';renderAgents(data.agents||[])}catch(e){addMessage('Xatolik: '+e.message,'assistant');$('#aiNote').textContent='Backend yoki provayderni tekshiring';renderAgents([])}finally{$('#aiSend').disabled=false}
}

let uzcodeRuntimePromise=null;
const uzcodeStarter='chiqar("Salom, UZCODE!")\na = 7\nb = 5\nchiqar("Yig‘indi:", a + b)';
$('#language').addEventListener('change',()=>{
 const lang=$('#language').value;
 if(lang==='UZCODE'){
  if(active!=='uz'){save();active='uz';if(!files.uz)files.uz=uzcodeStarter;editor.value=files.uz;document.querySelectorAll('.file-tab').forEach(b=>b.classList.remove('selected'));$('#uzcodeConsole').hidden=false;$('#runPreview').textContent='▶ UZCODE ishga tushirish';updateLines()}
 }else if(active==='uz'){save();active='html';setEditor();$('#uzcodeConsole').hidden=true;$('#runPreview').textContent='▶ Ishga tushirish'}
});
async function loadUzcodeRuntime(){
 if(uzcodeRuntimePromise)return uzcodeRuntimePromise;
 uzcodeRuntimePromise=(async()=>{
  $('#uzcodeStatus').textContent='UZCODE dvigateli yuklanmoqda…';
  if(!window.loadPyodide)await new Promise((resolve,reject)=>{const s=document.createElement('script');s.src='https://cdn.jsdelivr.net/pyodide/v0.27.7/full/pyodide.js';s.onload=resolve;s.onerror=()=>reject(Error('UZCODE dvigateli yuklanmadi. Internetni tekshiring.'));document.head.appendChild(s)});
  const py=await loadPyodide();
  const src=await fetch('./src/uzcode.py',{cache:'no-store'}).then(r=>{if(!r.ok)throw Error('UZCODE manba fayli topilmadi');return r.text()});
  py.FS.writeFile('/home/pyodide/uzcode.py',src);
  await py.runPythonAsync("import sys; sys.path.insert(0, '/home/pyodide'); import uzcode");
  return py;
 })().catch(e=>{uzcodeRuntimePromise=null;throw e});
 return uzcodeRuntimePromise;
}
async function runUzcode(){
 const code=editor.value;files.uz=code;localStorage.setItem('devstudio-files',JSON.stringify(files));
 const output=$('#uzcodeOutput'),status=$('#uzcodeStatus'),button=$('#runPreview');
 $('#uzcodeConsole').hidden=false;button.disabled=true;status.textContent='Bajarilmoqda…';output.textContent='UZCODE kodi bajarilmoqda…';
 try{
  const py=await loadUzcodeRuntime();py.globals.set('uz_source',code);
  const result=await py.runPythonAsync("import io, contextlib, uzcode\n_out=io.StringIO()\n_err=io.StringIO()\ntry:\n with contextlib.redirect_stdout(_out), contextlib.redirect_stderr(_err):\n  uzcode.ishga_tushir(uz_source, '<APK Studio>')\nexcept Exception as _e:\n print(uzcode.xato_xabari(_e) if hasattr(uzcode, 'xato_xabari') else str(_e), file=_err)\n_out.getvalue()+_err.getvalue()");
  output.textContent=result||'Dastur muvaffaqiyatli bajarildi. Natija chiqarilmadi.';status.textContent='Bajarildi ✓';$('#aiNote').textContent='UZCODE interpreter ishladi — alohida dastur kerak emas.';
 }catch(e){output.textContent='UZCODE xatosi: '+e.message;status.textContent='Xatolik'}
 finally{button.disabled=false}
}

$('#aiSend').onclick=sendAI;
$('#apiSwitchRetry')?.addEventListener('click',()=>{const all=JSON.parse(localStorage.getItem('devstudio-api-profiles')||'[]');const good=all.filter(x=>x.type==='gemini'&&x.key);if(good.length<2)return;const current=Number(localStorage.getItem('devstudio-active-gemini')||good.length-1);localStorage.setItem('devstudio-active-gemini',String((current+1)%good.length));$('#apiSwitchRetry').hidden=true;$('#aiPrompt').value=window.__lastAiPrompt||'';if($('#aiPrompt').value)sendAI();else $('#aiNote').textContent='Keyingi API tanlandi. Yangi so‘rov yuboring.'});const promptBox=$('#aiPrompt');function resizePrompt(){promptBox.style.height='auto';promptBox.style.height=Math.min(promptBox.scrollHeight,180)+'px'}promptBox.addEventListener('input',resizePrompt);promptBox.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();sendAI()}});
// Voice input/output: browser-native speech APIs; no audio is stored by this app.
const voiceButton=$('#voiceInput'),voiceOutputButton=$('#voiceOutput');
let voiceEnabled=localStorage.getItem('devstudio-voice-output')!=='off',recognition=null,voiceAutoSend=false;
const speakerIcon='<svg class="voice-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10v4h4l5 4V6l-5 4H4z"/><path d="M16 9a5 5 0 0 1 0 6M18.5 6.5a9 9 0 0 1 0 11"/></svg>';const muteIcon='<svg class="voice-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10v4h4l5 4V6l-5 4H4z"/><path d="m17 9 5 6m0-6-5 6"/></svg>';const micIcon='<svg class="voice-icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3M9 21h6"/></svg>';const stopIcon='<svg class="voice-icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="7" y="7" width="10" height="10" rx="1.5"/></svg>';
function updateVoiceOutput(){voiceOutputButton.innerHTML=voiceEnabled?speakerIcon:muteIcon;voiceOutputButton.classList.toggle('voice-output-on',voiceEnabled);voiceOutputButton.title=voiceEnabled?'Ovozli javob yoqilgan':'Ovozli javob o‘chirilgan'}
function speakReply(text){
 if(!voiceEnabled)return;
 if(!('speechSynthesis'in window)||typeof SpeechSynthesisUtterance==='undefined'){$('#aiNote').textContent='Bu brauzer ovoz chiqarishni qo‘llamaydi. Chrome yoki telefonning asosiy brauzerida oching.';return}
 const synth=window.speechSynthesis,utterance=new SpeechSynthesisUtterance(String(text||'').slice(0,3500));
 const chooseVoice=()=>{const voices=synth.getVoices()||[];const voice=voices.find(v=>/^uz(-|$)/i.test(v.lang))||voices.find(v=>/^ru(-|$)/i.test(v.lang))||voices.find(v=>/^en(-|$)/i.test(v.lang));if(voice){utterance.voice=voice;utterance.lang=voice.lang}else utterance.lang='uz-UZ'};
 chooseVoice();utterance.rate=0.94;utterance.pitch=1;utterance.volume=1;
 utterance.onerror=e=>{$('#aiNote').textContent='Ovoz sintezida xatolik: '+(e.error||'noma’lum')+'. Telefon media ovozini va TTS xizmatini tekshiring.'};
 utterance.onstart=()=>{$('#aiNote').textContent='AI javobi ovozda ijro etilmoqda…'};
 utterance.onend=()=>{$('#aiNote').textContent='Ovozli javob tugadi.'};
 synth.cancel();synth.speak(utterance);
 if(synth.paused)synth.resume();
}
voiceOutputButton.onclick=()=>{voiceEnabled=!voiceEnabled;localStorage.setItem('devstudio-voice-output',voiceEnabled?'on':'off');if(!voiceEnabled&&'speechSynthesis'in window)window.speechSynthesis.cancel();updateVoiceOutput();if(voiceEnabled)speakReply('Ovozli javob yoqildi.');else $('#aiNote').textContent='Ovozli javob o‘chirildi.'};
updateVoiceOutput();
function stopVoiceInput(){if(recognition){voiceAutoSend=false;recognition.stop()}voiceButton.classList.remove('recording');voiceButton.innerHTML=micIcon;voiceButton.title='Ovoz bilan gapirish'}
voiceButton.onclick=()=>{
 const SpeechRecognition=window.SpeechRecognition||window.webkitSpeechRecognition;
 if(!SpeechRecognition){addMessage('Bu brauzer ovozdan matnga funksiyasini qo‘llamaydi. Chrome brauzerida sinab ko‘ring.','assistant');return}
 if(recognition){stopVoiceInput();return}
 recognition=new SpeechRecognition();recognition.lang='uz-UZ';recognition.continuous=false;recognition.interimResults=true;
 let finalText='';
 recognition.onstart=()=>{voiceButton.classList.add('recording');voiceButton.innerHTML=stopIcon;voiceButton.title='Tinglayapti — to‘xtatish uchun bosing';$('#aiNote').textContent='Gapiring… ovozingiz matnga aylantirilmoqda.'};
 recognition.onresult=e=>{let interim='';for(let i=e.resultIndex;i<e.results.length;i++){const part=e.results[i][0].transcript;if(e.results[i].isFinal)finalText+=part+' ';else interim+=part}$('#aiPrompt').value=(finalText+interim).trim()};
 recognition.onerror=e=>{$('#aiNote').textContent=e.error==='not-allowed'?'Mikrofonga ruxsat bering.':'Ovoz tanishda xatolik: '+e.error;voiceAutoSend=false};
 recognition.onend=()=>{const shouldSend=voiceAutoSend;voiceAutoSend=false;recognition=null;voiceButton.classList.remove('recording');voiceButton.textContent='🎙';voiceButton.title='Ovoz bilan gapirish';if($('#aiPrompt').value.trim()){if(shouldSend)sendAI();else $('#aiNote').textContent='Matn tayyor. Yuborish tugmasini bosing.'}else $('#aiNote').textContent='Ovoz aniqlanmadi. Qayta urinib ko‘ring.'};
 voiceAutoSend=true;try{recognition.start()}catch{recognition=null;voiceAutoSend=false;voiceButton.classList.remove('recording');voiceButton.textContent='🎙';$('#aiNote').textContent='Mikrofonni ishga tushirib bo‘lmadi.'}
};
// Android APK builder: build the current editor project, not DevStudio itself.
function makeIconSvg(label,prompt){
 const colors=prompt.toLowerCase().includes('yashil')?['#00d68f','#006b72']:prompt.toLowerCase().includes('qizil')?['#ff6b6b','#7c173c']:prompt.toLowerCase().includes('oltin')?['#ffd166','#9c4f16']:['#65eaff','#7357ff'];
 const glyph=(label.trim().split(/\s+/).map(x=>x[0]).join('').slice(0,2)||'APP').toUpperCase();
 return '<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="'+colors[0]+'"/><stop offset="1" stop-color="'+colors[1]+'"/></linearGradient></defs><rect width="512" height="512" rx="112" fill="#10172c"/><rect x="30" y="30" width="452" height="452" rx="96" fill="url(#g)"/><circle cx="256" cy="256" r="156" fill="#ffffff" opacity=".13"/><text x="256" y="300" text-anchor="middle" font-family="Arial,sans-serif" font-size="'+(glyph.length>1?150:210)+'" font-weight="800" fill="white">'+glyph.replace(/&/g,'&amp;').replace(/</g,'&lt;')+'</text></svg>';
}
const apkModal=$('#apkModal'),apkName=$('#apkName'),apkId=$('#apkId'),apkIconPrompt=$('#apkIconPrompt'),apkPreview=$('#apkIconPreview'),apkSize=$('#apkSize'),apkFeedback=$('#apkFeedback');
let aiIconSvg='';
let apkPreviewUrl='';
function showApkIcon(svg,fallback=true){
 if(apkPreviewUrl){URL.revokeObjectURL(apkPreviewUrl);apkPreviewUrl=''}
 const source=String(svg||'').trim();
 if(!source){apkPreview.removeAttribute('src');apkPreview.alt='Ikonka mavjud emas';return}
 const blob=new Blob([source],{type:'image/svg+xml;charset=utf-8'});
 apkPreviewUrl=URL.createObjectURL(blob);
 apkPreview.onerror=()=>{
  apkPreview.onerror=null;
  if(fallback){const safe=makeIconSvg(apkName.value||'My App','Neon');showApkIcon(safe,false);apkFeedback.textContent='AI ikonka formati noto‘g‘ri edi. Ko‘rish uchun standart ikonka ko‘rsatildi.'}
  else{apkPreview.removeAttribute('src');apkFeedback.textContent='Ikonka ko‘rinmadi. Standart ikonka ham yuklanmadi.'}
 };
 apkPreview.onload=()=>{apkPreview.alt='Ilova ikonka ko‘rinishi'};
 apkPreview.src=apkPreviewUrl;
}
function refreshApkIcon(){const svg=makeIconSvg(apkName.value||'My App',apkIconPrompt.value||'Neon');showApkIcon(svg);return svg}
function estimateApkSize(){const bytes=new Blob([files.html,files.css,files.js]).size;const mb=(5.2+bytes/1048576*1.35).toFixed(1);apkSize.textContent='Taxminiy APK hajmi: '+mb+' MB · yakuniy hajm buildga bog‘liq'}
$('#buildApk').onclick=()=>{apkModal.hidden=false;apkName.value='Mening ilovam';apkId.value='uz.devstudio.myapp';refreshApkIcon();estimateApkSize();apkFeedback.textContent='Loyiha kodlari APK uchun tayyorlanadi.'};
$('#closeApk').onclick=()=>apkModal.hidden=true;
apkModal.addEventListener('click',e=>{if(e.target===apkModal)apkModal.hidden=true});
apkName.addEventListener('input',()=>{refreshApkIcon();if(!apkId.dataset.edited)apkId.value='uz.devstudio.'+(apkName.value.toLowerCase().replace(/[^a-z0-9]+/g,'.').replace(/^\.|\.$/g,'')||'myapp')});
apkId.addEventListener('input',()=>apkId.dataset.edited='1');
apkIconPrompt.addEventListener('input',()=>{aiIconSvg='';refreshApkIcon()});
$('#generateAiIcon').onclick=async()=>{const endpoint=(localStorage.getItem('devstudio-backend-url')||'').trim().replace(/\/+$/,'').replace(/\/api\/chat$/i,'').replace(/\/health$/i,'');if(!endpoint){apkFeedback.textContent='Avval AI backend URL ni sozlang.';return}const btn=$('#generateAiIcon');btn.disabled=true;btn.textContent='✦ AI ikonka tayyorlamoqda…';apkFeedback.textContent='AI tavsifingiz asosida ikonka chizmoqda…';try{const r=await fetch(endpoint+'/api/generate-icon',{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+(sessionStorage.getItem('devstudio-access-code')||'')},body:JSON.stringify({appName:apkName.value,prompt:apkIconPrompt.value})});const d=await r.json();if(!r.ok)throw Error(d.error||'HTTP '+r.status);if(typeof d.svg!=='string'||!d.svg.trim().startsWith('<svg'))throw Error('Server yaroqli SVG ikonka qaytarmadi');aiIconSvg=d.svg;showApkIcon(aiIconSvg);apkFeedback.textContent='AI ikonka yaratildi. APK shu ikonka bilan yig‘iladi.'}catch(e){apkFeedback.textContent='Ikonka xatosi: '+e.message}finally{btn.disabled=false;btn.textContent='✦ AI ikonka yaratish'}};
$('#startApkBuild').onclick=async()=>{
 const endpoint=(localStorage.getItem('devstudio-backend-url')||'').trim().replace(/\/+$/,'');
 if(!endpoint){apkFeedback.textContent='Avval AI sozlamalarida backend URL kiriting.';return}
 save();
 const payload={appName:apkName.value.trim(),appId:apkId.value.trim(),iconPrompt:apkIconPrompt.value.trim(),iconSvg:aiIconSvg||refreshApkIcon(),html:files.html,css:files.css,js:files.js};
 const size=new Blob([JSON.stringify(payload)]).size;
 if(size>58000){apkFeedback.textContent='Loyiha juda katta ('+(size/1024).toFixed(1)+' KB). APK build uchun kod hajmini 58 KB dan kamaytiring.';return}
 if(!/^[a-zA-Z][a-zA-Z0-9_]*(\.[a-zA-Z][a-zA-Z0-9_]*){2,}$/.test(payload.appId)){apkFeedback.textContent='Paket nomi noto‘g‘ri. Masalan: uz.example.myapp';return}
 $('#startApkBuild').disabled=true;apkFeedback.textContent='Android APK yig‘ish navbatiga yuborilmoqda…';
 try{
  const headers={'Content-Type':'application/json','Authorization':'Bearer '+(sessionStorage.getItem('devstudio-access-code')||'')};
  const r=await fetch(endpoint+'/api/build-apk',{method:'POST',headers,body:JSON.stringify(payload)});
  const d=await r.json();if(!r.ok)throw Error(d.error||'HTTP '+r.status);
  apkFeedback.textContent='Build boshlandi. Tayyor bo‘lishi bilan APK yuklanadi…';
  let done=false;
  for(let i=0;i<180;i++){
   await new Promise(resolve=>setTimeout(resolve,5000));
   const s=await fetch(endpoint+'/api/build-apk/status?key='+encodeURIComponent(d.buildKey),{headers:{'Authorization':headers.Authorization},cache:'no-store'});
   const state=await s.json();if(!s.ok)throw Error(state.error||'Build holatini olishda xato');
   if(state.status==='success'&&state.downloadUrl){apkFeedback.textContent='APK tayyor. Yuklab olinmoqda…';const file=await fetch(endpoint+state.downloadUrl,{headers:{'Authorization':headers.Authorization}});if(!file.ok)throw Error('APK faylini yuklab bo‘lmadi');const blob=await file.blob(),objectUrl=URL.createObjectURL(blob),a=document.createElement('a');a.href=objectUrl;a.download=(payload.appName.replace(/[^a-z0-9_-]/gi,'_')||'app')+'.apk';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(objectUrl),30000);apkFeedback.textContent='APK yuklash boshlandi. Telefoningizdagi Yuklanmalar papkasini tekshiring.';done=true;break}
   if(state.status==='failed')throw Error(state.error||'APK build muvaffaqiyatsiz tugadi');
   apkFeedback.textContent='Android build ishlayapti… '+(i+1)*5+' soniya';
  }
  if(!done)throw Error('Build uzoq davom etmoqda. Keyinroq qayta tekshiring.');
 }catch(e){apkFeedback.textContent='Xatolik: '+e.message}
 finally{$('#startApkBuild').disabled=false}
};
setEditor();preview();updateBackendStatus();renderAgents([]);setSimulator('desktop');

switchView('home',true);

/* Game Studio: touch-friendly browser prototype preview. */
const gameStarter = "<!doctype html><html><head><meta name=\"viewport\" content=\"width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no\"><style>*{box-sizing:border-box}body{margin:0;background:linear-gradient(#111b38,#070b18);color:white;font:15px Arial;display:grid;place-items:center;min-height:100vh}main{width:100%;max-width:430px;padding:14px;text-align:center}canvas{width:100%;aspect-ratio:9/13;background:linear-gradient(#1d3860,#101a31);border:1px solid #8beaff66;border-radius:18px;touch-action:none}p{color:#b7c9e9;font-size:13px}.controls{display:flex;gap:12px;justify-content:center;margin-top:12px}button{font-size:18px;padding:13px 20px;border:1px solid #8beaff66;border-radius:13px;background:#173354;color:white}</style></head><body><main><h2>Neon Runner</h2><p>To‘siqdan sakrang. Ekranga teging yoki tugmani bosing.</p><canvas id=\"c\" width=\"360\" height=\"520\"></canvas><div class=\"controls\"><button id=\"jump\">↑ Sakrash</button><button id=\"reset\">↻ Qayta</button></div><p id=\"score\">Hisob: 0</p></main><script>const c=document.querySelector(\"#c\"),x=c.getContext(\"2d\"),score=document.querySelector(\"#score\");let y=430,vy=0,o=360,n=0,over=false;function hop(){if(y>=429&&!over)vy=-13}document.querySelector(\"#jump\").onclick=hop;c.onclick=hop;addEventListener(\"keydown\",e=>{if(e.code===\"Space\")hop()});document.querySelector(\"#reset\").onclick=()=>{y=430;vy=0;o=360;n=0;over=false;loop()};function loop(){if(over)return;x.clearRect(0,0,360,520);x.fillStyle=\"#8beaff\";x.fillRect(0,455,360,3);vy+=.55;y+=vy;if(y>430){y=430;vy=0}o-=4;if(o< -25){o=380;n++;score.textContent=\"Hisob: \"+n}x.fillStyle=\"#72f0d1\";x.fillRect(55,y,28,28);x.fillStyle=\"#ff729e\";x.fillRect(o,427,24,28);if(o<83&&o>30&&y>397){over=true;x.fillStyle=\"white\";x.font=\"bold 26px Arial\";x.fillText(\"O‘yin tugadi\",105,230);return}requestAnimationFrame(loop)}loop();</script></body></html>";
const gameFrame = document.querySelector('#gamePreview');
if (gameFrame) gameFrame.srcdoc = gameStarter;
document.querySelectorAll('[data-engine]').forEach(button => button.addEventListener('click', () => { document.querySelectorAll('[data-engine]').forEach(item => item.classList.toggle('selected', item === button)); const label=document.querySelector('#gameEngineLabel'); if(label) label.textContent='Tanlangan dvigatel: '+button.dataset.engine; }));
document.querySelector('#reloadGamePreview')?.addEventListener('click', () => { if(gameFrame) gameFrame.srcdoc=gameStarter; });
document.querySelector('#createGameTemplate')?.addEventListener('click', () => { files.html=gameStarter; files.css=''; files.js=''; active='html'; setEditor(); save(); preview(); switchView('editor'); });


// GitHub repository Auto-Diagnosis and safe Auto-Fix
const repoStatus=document.querySelector('#repoStatus'),repoReport=document.querySelector('#repoReport');
async function runRepoTask(mode){
 const endpoint=(localStorage.getItem('devstudio-backend-url')||'').trim().replace(/\/+$/,'').replace(/\/api\/chat$/i,'').replace(/\/health$/i,'');
 const code=sessionStorage.getItem('devstudio-access-code')||'';
 if(!endpoint){repoStatus.textContent='Avval AI sozlamalarida backend URL kiriting.';return}
 const diagnose=$('#repoDiagnose'),fix=$('#repoAutoFix');diagnose.disabled=true;fix.disabled=true;
 repoStatus.textContent=mode==='diagnose'?'GitHub repository tekshirilmoqda…':'AI kodni tekshirib, tuzatish tayyorlamoqda…';repoReport.textContent='Iltimos, kuting…';
 try{
  const response=await fetch(endpoint+'/api/repo/'+(mode==='diagnose'?'diagnose':'auto-fix'),{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+code},body:JSON.stringify({request:mode==='auto-fix'?'Aniqlangan xatolarni ehtiyotkorlik bilan tuzat. Faqat aniq isbotlangan muammolarni o‘zgartir.':'Loyihani to‘liq diagnostika qil.'})});
  const data=await response.json();if(!response.ok)throw Error(data.error||'HTTP '+response.status);
  repoStatus.textContent=data.status==='pull_request_created'?'Tuzatishlar branchga yuborildi va Pull Request ochildi.': 'Diagnostika yakunlandi.';
  repoReport.textContent=[data.report||data.summary||'Natija mavjud emas.',data.pullRequest?'\\nPull Request: '+data.pullRequest:'',data.branch?'\\nBranch: '+data.branch:'',data.checks?'\\nTekshiruvlar: '+JSON.stringify(data.checks,null,2):''].join('');
  if(data.pullRequest){const link=document.createElement('a');link.href=data.pullRequest;link.target='_blank';link.rel='noopener';link.textContent='GitHub Pull Request’ni ochish ↗';link.style.display='inline-block';link.style.marginTop='10px';link.style.color='#82eaff';repoReport.append(document.createTextNode('\\n'));repoReport.after(link)}
 }catch(error){repoStatus.textContent='Xatolik: '+error.message;repoReport.textContent='Backend URL, maxfiy ulanish kodi, GITHUB_TOKEN va GitHub ruxsatlarini tekshiring.'}
 finally{diagnose.disabled=false;fix.disabled=false}
}
$('#repoDiagnose')?.addEventListener('click',()=>runRepoTask('diagnose'));
$('#repoAutoFix')?.addEventListener('click',()=>runRepoTask('fix'));


// API Key monitor: reads only safe status metadata from the authenticated backend.
const keyProviderGrid=document.querySelector('#keyProviderGrid');
const keyActivityList=document.querySelector('#keyActivityList');
const keysStatus=document.querySelector('#keysStatus');
function keyNode(tag,className,text){const el=document.createElement(tag);if(className)el.className=className;if(text!==undefined)el.textContent=text;return el}
function renderKeyStatus(data){
 const providers=Array.isArray(data.providers)?data.providers:[];
 $('#keyProviderCount').textContent=providers.filter(p=>p.configured).length+' / '+providers.length;
 $('#keyTotalCount').textContent=providers.reduce((n,p)=>n+(p.keyCount||0),0);
 $('#keyActiveCount').textContent=providers.filter(p=>p.active).length;
 keyProviderGrid.replaceChildren();
 providers.forEach(p=>{
  const card=keyNode('article','key-provider-card');
  const head=keyNode('div','key-provider-head');
  head.append(keyNode('b','',p.label||p.name));
  const state=keyNode('span','key-state '+(p.active?'working':p.lastStatus==='error'?'error':p.configured?'ready':'missing'),p.active?'ISH YURITYAPTI':p.lastStatus==='error'?'XATOLIK':p.configured?'SOZLANGAN':'KALIT YO‘Q');
  head.append(state);card.append(head);
  const count=keyNode('div','key-count',p.keyCount+' ta kalit');card.append(count);
  card.append(keyNode('div','key-task',p.active?'Vazifa: '+(p.lastTask||'AI so‘rovi bajarilmoqda'):p.lastTask?'Oxirgi vazifa: '+p.lastTask:'Hali vazifa bajarmagan'));
  card.append(keyNode('div','key-meta',p.lastUsedAt?'Oxirgi faollik: '+new Date(p.lastUsedAt).toLocaleString():'Faollik qaydi yo‘q'));
  if(p.lastError)card.append(keyNode('div','key-error','Xato: '+p.lastError));
  keyProviderGrid.append(card);
 });
 keyActivityList.replaceChildren();
 const activity=Array.isArray(data.activity)?data.activity:[];
 if(!activity.length)keyActivityList.append(keyNode('div','key-empty','Hozircha AI so‘rovlari bajarilmagan.'));
 activity.slice(0,15).forEach(item=>{
  const row=keyNode('div','key-activity-row');
  row.append(keyNode('b','',item.providerLabel||item.provider));
  row.append(keyNode('span','',item.task||'AI vazifasi'));
  row.append(keyNode('small','',new Date(item.at).toLocaleString()+' · '+(item.status==='success'?'Muvaffaqiyatli':item.status==='error'?'Xatolik':'Bajarilmoqda')));
  keyActivityList.append(row);
 });
 $('#keysUpdatedAt').textContent='Yangilandi: '+new Date().toLocaleTimeString();
 keysStatus.textContent='Server bilan aloqa faol. Kalit qiymatlari maxfiy saqlanmoqda.';
}
async function loadKeyStatus(){
  const endpoint=(localStorage.getItem('devstudio-backend-url')||'https://devstudio-ai-backend.onrender.com').trim().replace(/\/+$/,'').replace(/\/api\/chat$/i,'').replace(/\/health$/i,'');
 const code=sessionStorage.getItem('devstudio-access-code')||'';
 if(!code){keysStatus.textContent='Shaxsiy ulanish kodini AI sozlamalarida kiriting.';return}
 const button=$('#refreshKeys');if(button)button.disabled=true;
 try{
  const response=await fetch(endpoint+'/api/keys/status',{headers:{Authorization:'Bearer '+code},cache:'no-store'});
  const data=await response.json();if(!response.ok)throw Error(data.error||'HTTP '+response.status);
  renderKeyStatus(data);
 }catch(error){keysStatus.textContent='API holatini olib bo‘lmadi: '+error.message}
 finally{if(button)button.disabled=false}
}
$('#refreshKeys')?.addEventListener('click',loadKeyStatus);
document.querySelector('[data-view-target="keys"]')?.addEventListener('click',loadKeyStatus);

// Simple Profile API: paste from clipboard, validate automatically, then save locally.
(()=>{
 const form=document.getElementById('profileApiForm');if(!form)return;
 const count=document.getElementById('profileApiCount'),status=document.getElementById('profileApiStatus');
 const keyInput=document.getElementById('profileApiKey'),modelInput=document.getElementById('profileApiModel');
 const saveButton=document.getElementById('profileApiAdd');
 const pasteButton=document.getElementById('pasteGeminiApiKey');
 let entries=[];let verifyTimer=0;let verifiedSignature='';
 try{entries=JSON.parse(localStorage.getItem('devstudio-api-profiles')||'[]')}catch{}
 const active=entries.find(x=>x.type==='gemini'&&x.key&&x.lastStatus==='ok')||entries.find(x=>x.type==='gemini'&&x.key)||entries[0];
 if(active){keyInput.value=active.key||'';modelInput.value=active.model||'gemini-3.5-flash';count.textContent='API saqlangan';status.textContent='Saqlangan model: '+modelInput.options[modelInput.selectedIndex]?.text+' · Kalit yashirilgan'}
 function saveEntries(){localStorage.setItem('devstudio-api-profiles',JSON.stringify(entries));window.updateGeminiCount?.();if(typeof updateBackendStatus==='function')updateBackendStatus()}
 async function loadAvailableModels(){
  const key=keyInput.value.trim();if(!key)return;
  try{
   const response=await fetch('https://generativelanguage.googleapis.com/v1beta/models?pageSize=1000',{headers:{'x-goog-api-key':key},cache:'no-store'});
   const data=await response.json().catch(()=>({}));
   if(!response.ok)throw Error(data.error?.message||'Model ro‘yxati olinmadi');
   const models=(data.models||[]).filter(x=>(x.supportedGenerationMethods||[]).includes('generateContent')).map(x=>({id:(x.name||'').replace(/^models\//,''),label:x.displayName||x.name})).filter(x=>x.id);
   if(!models.length)return;
   const selected=modelInput.value;modelInput.replaceChildren();
    if(!models.some(m=>m.id==='gemini-3.5-flash'))models.unshift({id:'gemini-3.5-flash',label:'Gemini 3.5 Flash (API’da mavjud bo‘lsa)'});
   models.sort((a,b)=>b.id.localeCompare(a.id,'en',{numeric:true}));
   models.forEach(m=>{const option=document.createElement('option');option.value=m.id;option.textContent=m.label+' · '+m.id;modelInput.append(option)});
   if(models.some(m=>m.id===selected))modelInput.value=selected;
   status.textContent='✓ '+models.length+' ta mavjud Gemini modeli topildi. Ro‘yxat API kalitingizga mos.';
  }catch(error){status.textContent='Model ro‘yxati olinmadi: '+error.message}
 }
 async function verifyKey({save=true}={}){
  const key=keyInput.value.trim().replace(/^["']|["']$/g,''),model=modelInput.value,signature=model+'|'+key;
  if(!key||!model){status.textContent='API Key va modelni kiriting.';return false}
  if(verifiedSignature===signature&&entries[0]?.lastStatus==='ok'){status.textContent='✓ Bu API kaliti oldin tekshirilgan.';return true}
  if(key.length<10){count.textContent='Kalit kutilmoqda';status.textContent='API Key juda qisqa. To‘liq kalitni kiriting yoki buferdan qo‘ying.';return false;}
  count.textContent='Tekshirilmoqda…';status.textContent='Kalit Google serverida tekshirilmoqda…';
  if(saveButton)saveButton.disabled=true;
  const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),20000);
  try{
   const modelListResponse=await fetch('https://generativelanguage.googleapis.com/v1beta/models?pageSize=1000',{headers:{'x-goog-api-key':key},cache:'no-store',signal:controller.signal});
   const modelList=await modelListResponse.json().catch(()=>({}));
   if(!modelListResponse.ok)throw Error(modelList.error?.message||('Model ro‘yxati HTTP '+modelListResponse.status));
   const supported=(modelList.models||[]).filter(x=>(x.supportedGenerationMethods||[]).includes('generateContent')).map(x=>(x.name||'').replace(/^models\//,''));
   if(supported.length&&!supported.includes(model))throw Error('Tanlangan '+model+' modeli bu API kalitida mavjud emas. Ro‘yxatdan mavjud modelni tanlang.');
   const res=await fetch('https://generativelanguage.googleapis.com/v1beta/models/'+encodeURIComponent(model)+':generateContent',{
    method:'POST',headers:{'Content-Type':'application/json','x-goog-api-key':key},
    body:JSON.stringify({contents:[{parts:[{text:'Reply with OK'}]}],generationConfig:{maxOutputTokens:8,temperature:0}}),
    cache:'no-store',signal:controller.signal
   });
   const data=await res.json().catch(()=>({}));
   if(!res.ok)throw Error(data.error?.message||('HTTP '+res.status));
   const existing=entries.findIndex(x=>x.type==='gemini'&&x.key===key);
   const profile={name:existing>=0?(entries[existing].name||'My API'):'Gemini API '+(entries.filter(x=>x.type==='gemini').length+1),type:'gemini',endpoint:'',model,key,lastStatus:'ok',lastError:'',lastChecked:new Date().toLocaleString('uz-UZ')};
   if(existing>=0)entries[existing]=profile;else entries.push(profile);
   verifiedSignature=signature;localStorage.setItem('devstudio-active-gemini',String(Math.max(0,entries.findIndex(x=>x.type==='gemini'&&x.key===key)));
   if(save)saveEntries();
   count.textContent='API tayyor';status.textContent='✓ API kaliti tekshirildi va saqlandi. '+model+' ishlayapti.';
   return true;
  }catch(err){
   const message=err.name==='AbortError'?'Tekshiruv vaqti tugadi. Internetni tekshirib qayta urinib ko‘ring.':(err.message||String(err));
   const failedIndex=entries.findIndex(x=>x.type==='gemini'&&x.key===key);
   const failed={name:failedIndex>=0?(entries[failedIndex].name||'My API'):'Gemini API '+(entries.filter(x=>x.type==='gemini').length+1),type:'gemini',endpoint:'',model,key,lastStatus:'error',lastError:String(message).slice(0,220),lastChecked:new Date().toLocaleString('uz-UZ')};
   if(failedIndex>=0)entries[failedIndex]=failed;else entries.push(failed);
   verifiedSignature='';if(save)saveEntries();
   count.textContent='API xatosi';status.textContent='✕ Gemini tekshiruvi muvaffaqiyatsiz: '+message;
   return false;
  }finally{clearTimeout(timeout);if(saveButton)saveButton.disabled=false}
 }
 async function pasteFromClipboard(){
  try{
   if(!navigator.clipboard?.readText)throw Error('Clipboard API mavjud emas');
   const value=(await navigator.clipboard.readText()).trim();
   if(!value)throw Error('Bufer bo‘sh');
   keyInput.value=value;keyInput.dispatchEvent(new Event('input',{bubbles:true}));
   status.textContent='Kalit buferdan joylandi. Modellar yuklanmoqda…';
   await loadAvailableModels();await verifyKey();
  }catch(err){status.textContent='Buferdan olish imkoni bo‘lmadi. Ruxsat bering yoki “Buferdan qo‘yish” tugmasini bosing. '+err.message}
 }
 pasteButton?.addEventListener('click',pasteFromClipboard);
 keyInput.addEventListener('click',()=>{
  if(keyInput.value.trim())return;
  pasteFromClipboard();
 });
 keyInput.addEventListener('input',()=>{
  verifiedSignature='';
  clearTimeout(verifyTimer);
  const key=keyInput.value.trim();
  if(!key)return;
  status.textContent='Kalit kiritildi. Avtomatik tekshiruv tayyorlanmoqda…';
  verifyTimer=setTimeout(async()=>{await loadAvailableModels();await verifyKey()},650);
 });
 modelInput.addEventListener('change',()=>{verifiedSignature='';if(keyInput.value.trim())verifyKey()});
 form.addEventListener('submit',async e=>{
  e.preventDefault();
  const key=keyInput.value.trim();
  if(!key){status.textContent='Avval API Key kiriting yoki buferdan joylang.';return}
  if(verifiedSignature===modelInput.value+'|'+key&&entries[0]?.lastStatus==='ok'){status.textContent='✓ API avval tekshirildi va saqlandi.';return}
  await verifyKey();
 });
 document.querySelector('[data-view-target="profile"]')?.addEventListener('click',()=>{
  try{entries=JSON.parse(localStorage.getItem('devstudio-api-profiles')||'[]')}catch{entries=[]}
  const x=entries.find(p=>p.type==='gemini'&&p.key)||entries[0];
  if(x){keyInput.value=x.key||'';modelInput.value=x.model||'gemini-3.5-flash';verifiedSignature=x.lastStatus==='ok'?modelInput.value+'|'+keyInput.value.trim():'';count.textContent=x.lastStatus==='ok'?'API tayyor':x.lastStatus==='error'?'API xatosi':'API saqlangan';status.textContent=x.lastStatus==='ok'?'Saqlangan API tekshiruvdan o‘tgan · '+x.model:x.lastError||'Saqlangan API ma’lumotlari yuklandi.'}
 });
 window.updateGeminiCount=()=>{count.textContent=entries.some(x=>x.type==='gemini'&&x.key)?'API saqlangan':'API ulanmagan'};
 window.refreshProfileApis=()=>{};
})();
// Built-in local self-check, safe auto-repair, and feature creation shortcut (Gemini direct).
(()=>{
 const $id=id=>document.getElementById(id);
 const status=$id('localHealthStatus'),report=$id('localHealthReport'),badge=$id('localHealthBadge');
 if(!$id('localDiagnose'))return;
 const check=()=>{
  const tests=[];
  const add=(name,ok,detail)=>tests.push({name,ok,detail});
  add('Asosiy interfeys',!!$id('appDrawer')&&!!$id('menuToggle')&&!!$id('codeEditor'),'Menyu va kod muharriri elementlari');
  add('Menyu tugmalari',!!$id('drawerClose')&&!!$id('drawerScrim'),'Hamburger menyu yopish va fon qatlami');
  add('AI moduli',typeof sendAI==='function'&&!!$id('aiPrompt')&&!!$id('aiSend'),'AI yuborish moduli');
  let profiles=[];try{profiles=JSON.parse(localStorage.getItem('devstudio-api-profiles')||'[]')}catch{}
  add('Gemini API',profiles.some(p=>p.type==='gemini'&&p.key),'Saqlangan Gemini kalitlari: '+profiles.filter(p=>p.type==='gemini'&&p.key).length);
  add('Internet',navigator.onLine,'Brauzer internet holati');
  add('Service Worker','serviceWorker'in navigator,'Offline ilova qo‘llovi');
  add('Loyiha fayllari',!!files.html&&!!files.css&&!!files.js,'HTML, CSS va JS muharriri tayyor');
  return tests;
 };
 const show=tests=>{
  const passed=tests.filter(t=>t.ok).length;
  badge.textContent=passed+'/'+tests.length+' TEKSHIRUVDAN O‘TDI';
  badge.style.color=passed===tests.length?'#72edb5':'#ffd27b';
  status.textContent=passed===tests.length?'Barcha mahalliy tekshiruvlar muvaffaqiyatli.':'Muammo topildi: '+(tests.length-passed)+' ta.';
  report.textContent=tests.map(t=>(t.ok?'✓ ':'✕ ')+t.name+' — '+t.detail).join('\n');
  return tests;
 };
 $id('localDiagnose').addEventListener('click',()=>show(check()));
 $id('localAutoFix').addEventListener('click',async()=>{
  status.textContent='Xavfsiz avtomatik tuzatish bajarilmoqda…';
  const fixes=[];
  try{
   const drawer=$id('appDrawer'),scrim=$id('drawerScrim'),toggle=$id('menuToggle');
   if(drawer&&toggle){toggle.setAttribute('aria-label','Menyuni ochish');toggle.setAttribute('aria-expanded','false');drawer.setAttribute('aria-hidden','true');drawer.classList.remove('open');if(scrim)scrim.hidden=true;fixes.push('Menyu holati tiklandi')}
   if(typeof updateBackendStatus==='function'){updateBackendStatus();fixes.push('AI ulanish holati yangilandi')}
   if('serviceWorker'in navigator){const regs=await navigator.serviceWorker.getRegistrations();await Promise.all(regs.map(r=>r.update().catch(()=>{})));fixes.push('Ilova yangilanishi tekshirildi')}
   try{JSON.parse(localStorage.getItem('devstudio-api-profiles')||'[]')}catch{localStorage.setItem('devstudio-api-profiles','[]');fixes.push('Buzilgan API profili ro‘yxati tiklandi')}
  }catch(e){fixes.push('Ogohlantirish: '+e.message)}
  const tests=show(check());
  report.textContent+='\n\nAVTOMATIK TUZATISHLAR:\n'+(fixes.length?fixes.map(x=>'✓ '+x).join('\n'):'Qo‘shimcha tuzatish talab qilinmadi.');
  status.textContent='Avto-tuzatish yakunlandi. '+tests.filter(t=>t.ok).length+'/'+tests.length+' tekshiruv muvaffaqiyatli.';
 });
 $id('addFeatureShortcut').addEventListener('click',()=>{
  const target=$id('aiPrompt');
  const task=prompt('Loyihaga qanday yangi imkoniyat qo‘shilsin? Masalan: fayl yuklash, sozlamalar oynasi, yangi sahifa yoki animatsiya.');
  if(!task)return;
  const keyProfiles=(()=>{try{return JSON.parse(localStorage.getItem('devstudio-api-profiles')||'[]').some(p=>p.type==='gemini'&&p.key)}catch{return false}})();
  if(!keyProfiles){status.textContent='Avval API kalitlarim bo‘limidan Gemini API kalitini ulang. Backend kerak emas.';switchView('profile');return}
  switchView('ai');target.value='Mavjud loyihamga quyidagi yangi imkoniyatni to‘liq qo‘sh, dizaynini mosla va ishlashini tekshir: '+task;target.dispatchEvent(new Event('input',{bubbles:true}));sendAI();
 });
 window.runLocalSelfCheck=()=>show(check());
})();
