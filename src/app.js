const $=s=>document.querySelector(s);
window.__devstudioAppNavigation=true;
const codingSkillFiles=['src/skills/code-review/SKILL.md','src/skills/workflow-design/SKILL.md','src/skills/llm-development/SKILL.md'];
let codingSkillsPromise=null;
async function loadCodingSkills(){
 if(!codingSkillsPromise){
  codingSkillsPromise=Promise.all(codingSkillFiles.map(async path=>{
   try{const response=await fetch(path,{cache:'no-store'});if(!response.ok)throw Error('Skill yuklanmadi: '+path);return await response.text()}
   catch{return ''}
  })).then(parts=>parts.filter(Boolean).join('\n\n'));
 }
 const loaded=await codingSkillsPromise;
 return loaded||'\n\nKODLASH SKILL QOIDALARI: mavjud arxitekturani tekshir; eng kichik xavfsiz o‘zgarishni qil; mavjud funksiyalarni saqla; JSON natijani tekshir; xatolar va chekka holatlarni sinab ko‘r; bajarilmagan test yoki buildni bajarildi deb aytma.';
}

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
$('#newProject').onclick=()=>startNewProjectChat();
$('#importBtn')?.addEventListener('click',()=>$('#fileInput').click());
$('#sidebarImportBtn')?.addEventListener('click',()=>$('#fileInput').click());
$('#sidebarSettingsBtn')?.addEventListener('click',openSettings);
$('#sidebarKeysBtn')?.addEventListener('click',()=>switchView('keys'));
/* Mobile navigation is handled by the single app drawer below. Avoid a second hamburger handler. */

$('#fileInput').onchange=async e=>{const f=e.target.files[0];if(!f)return;const ext=f.name.split('.').pop().toLowerCase();active=ext==='css'?'css':ext==='js'?'js':'html';files[active]=await f.text();setEditor();preview();e.target.value=''};
const drawer=$('#appDrawer'),drawerScrim=$('#drawerScrim');
function closeAppDrawer(){if(typeof window.setDevStudioDrawer==='function'){window.setDevStudioDrawer(false);return}drawer?.classList.remove('open');if(drawerScrim){drawerScrim.hidden=true;drawerScrim.classList.remove('visible')}$('#menuToggle')?.setAttribute('aria-expanded','false');drawer?.setAttribute('aria-hidden','true')}
function openAppDrawer(){if(!drawer)return;drawer.classList.add('open');if(drawerScrim)drawerScrim.hidden=false;$('#menuToggle')?.setAttribute('aria-expanded','true');drawer.setAttribute('aria-hidden','false');renderChatHistory()}
// Hamburger tugmasini faqat studio-v2.js boshqaradi; takroriy click handler yo‘q.
$('#drawerClose')?.addEventListener('click',closeAppDrawer);
drawerScrim?.addEventListener('click',closeAppDrawer);
$('#drawerNewProject')?.addEventListener('click',startNewProjectChat);

function openSettings(){if(typeof window.showDevStudioPage==='function')window.showDevStudioPage('profile');else switchView('profile');document.getElementById('profileApiKey')?.focus()}
function closeSettings(){}
$('#openSettings')?.addEventListener('click',openSettings);$('#openApiKeys')?.addEventListener('click',()=>switchView('profile'));$('#keysShortcut')?.addEventListener('click',()=>switchView('profile'));$('#healthSettings')?.addEventListener('click',openSettings);$('#settingsShortcut')?.addEventListener('click',openSettings);
function dedupeGeminiProfiles(list){
 const unique=new Map();
 for(const item of Array.isArray(list)?list:[]){
  if(!item||item.type!=='gemini'||typeof item.key!=='string')continue;
  const key=item.key.trim().replace(/^["']|["']$/g,'');if(!key)continue;
  const old=unique.get(key);
  if(!old||(item.lastStatus==='ok'&&old.lastStatus!=='ok'))unique.set(key,{...old,...item,key});
 }
 return [...unique.values()];
}
function readApiProfiles(){for(const store of [localStorage,sessionStorage]){try{const v=JSON.parse(store.getItem('devstudio-api-profiles')||'[]');if(Array.isArray(v)&&v.length){const clean=dedupeGeminiProfiles(v);if(clean.length!==v.length)writeApiProfiles(clean);return clean}}catch{}}return []}
function writeApiProfiles(value){const raw=JSON.stringify(dedupeGeminiProfiles(value));let saved=false;for(const store of [localStorage,sessionStorage]){try{store.setItem('devstudio-api-profiles',raw);if(store.getItem('devstudio-api-profiles')===raw)saved=true}catch{}}return saved}
function updateBackendStatus(){let n=readApiProfiles().filter(x=>x.type==='gemini'&&x.key).length;const el=$('#backendHealth');if(el)el.textContent=n?'Gemini API · '+n+' ta':'Gemini API ulanmagan';$('#aiBadge').textContent=n?'GEMINI DIRECT · '+n+' API':'GEMINI API KERAK';$('#connectionLabel').textContent=n?'Gemini API · '+n+' ta':'Gemini API kalitini ulang'}

function backendBase(){
 const raw=(localStorage.getItem('devstudio-backend-url')||'https://devstudio-access-code.onrender.com').trim();
 return raw.replace(/\/+$/,'').replace(/\/api\/chat$/i,'').replace(/\/health$/i,'');
}
async function backendDeviceToken(){let token=localStorage.getItem('devstudio-device-token')||'';if(token)return token;const deviceId=crypto.randomUUID();const response=await fetch(backendBase()+'/api/device-token',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({deviceId}),cache:'no-store'});const data=await response.json().catch(()=>({}));if(!response.ok||!data.token)throw Error(data.error||'Qurilma tokenini olish imkoni bo‘lmadi');localStorage.setItem('devstudio-device-token',data.token);return data.token}
 function saveBackendSettings(){
 const url=$('#backendUrlInput')?.value.trim()||'https://devstudio-access-code.onrender.com';
 if(!/^https:\/\//i.test(url)){const s=$('#backendConfigStatus');if(s)s.textContent='Backend URL https:// bilan boshlanishi kerak.';return false}
 localStorage.setItem('devstudio-backend-url',url.replace(/\/+$/,''));


  const s=$('#backendConfigStatus');if(s)s.textContent='Backend manzili saqlandi. Qurilma avtomatik avtorizatsiya qilinadi.';
 return true;
}
function initBackendSettings(){
  const url=$('#backendUrlInput');
 if(url)url.value=localStorage.getItem('devstudio-backend-url')||'https://devstudio-access-code.onrender.com';
 $('#saveBackendConfig')?.addEventListener('click',()=>{if(saveBackendSettings())$('#backendConnectionBadge').textContent='SAQLANDI'});
 $('#testBackendConfig')?.addEventListener('click',async()=>{
  if(!saveBackendSettings())return;
  const status=$('#backendConfigStatus'),badge=$('#backendConnectionBadge'),button=$('#testBackendConfig');
  button.disabled=true;status.textContent='Render server tekshirilmoqda…';badge.textContent='TEKSHIRILMOQDA';
  try{const response=await fetch(backendBase()+'/health',{cache:'no-store'});const data=await response.json().catch(()=>({}));
   if(!response.ok||data.status!=='ok')throw Error(data.error||'HTTP '+response.status);
   badge.textContent='SERVER FAOL';status.textContent='Server ishlayapti. AI provayderlari: '+((data.providers||[]).join(', ')||'hali sozlanmagan')+'. GitHub diagnostika qurilma tokeni orqali ishlaydi.';
  }catch(e){badge.textContent='ULANMADI';status.textContent='Serverga ulanib bo‘lmadi: '+e.message}
  finally{button.disabled=false}
 });
}
initBackendSettings();


function addMessage(text,role){const el=document.createElement('div');el.className='chat-message '+role;el.textContent=text;$('#aiMessages').appendChild(el);$('#aiMessages').scrollTop=$('#aiMessages').scrollHeight;if(!window.__restoringDevstudioChat)saveCurrentConversation();return el}
const CHAT_STORE_KEY='devstudio-chat-history-v1';
let chatHistory=[];
let currentChatId='';
function readChatHistory(){try{const value=JSON.parse(localStorage.getItem(CHAT_STORE_KEY)||'[]');return Array.isArray(value)?value.filter(x=>x&&typeof x.id==='string'&&Array.isArray(x.messages)):[]}catch{return []}}
function persistChatHistory(){try{localStorage.setItem(CHAT_STORE_KEY,JSON.stringify(chatHistory.slice(0,60)))}catch{}}
function saveCurrentConversation(){
 if(!currentChatId)return;
 const messages=[...($('#aiMessages')?.children||[])].filter(el=>el.classList.contains('chat-message')&&!el.classList.contains('ai-typing')).map(el=>({role:el.classList.contains('user')?'user':'assistant',text:el.textContent||''}));
 let chat=chatHistory.find(x=>x.id===currentChatId);
 if(!chat){chat={id:currentChatId,title:'Yangi suhbat',updatedAt:Date.now(),messages:[]};chatHistory.unshift(chat)}
 chat.messages=messages;chat.updatedAt=Date.now();
 const firstUser=messages.find(x=>x.role==='user');
 if(firstUser&&chat.title==='Yangi suhbat')chat.title=firstUser.text.slice(0,42)+(firstUser.text.length>42?'…':'');
 chatHistory=[chat,...chatHistory.filter(x=>x.id!==chat.id)].slice(0,60);
 persistChatHistory();renderChatHistory();
}
function renderChatHistory(){
 const host=$('#chatHistoryList');if(!host)return;host.replaceChildren();
 if(!chatHistory.length){const empty=document.createElement('p');empty.className='chat-history-empty';empty.textContent='Hozircha eski suhbatlar yo‘q';host.appendChild(empty);return}
 chatHistory.forEach(chat=>{const button=document.createElement('button');button.type='button';button.className='chat-history-item'+(chat.id===currentChatId?' active':'');button.textContent=chat.title||'Yangi suhbat';button.title=button.textContent;button.addEventListener('click',()=>openSavedConversation(chat.id));host.appendChild(button)});
}
function openSavedConversation(id){
 const chat=chatHistory.find(x=>x.id===id);if(!chat)return;
 currentChatId=id;window.__restoringDevstudioChat=true;const host=$('#aiMessages');if(host)host.replaceChildren();
 (chat.messages||[]).forEach(message=>{const el=document.createElement('div');el.className='chat-message '+(message.role==='user'?'user':'assistant');el.textContent=message.text||'';host?.appendChild(el)});
 window.__restoringDevstudioChat=false;
 if(host)host.scrollTop=host.scrollHeight;
 renderChatHistory();switchView('ai');closeAppDrawer();
}
function startNewChat(){
 currentChatId='chat-'+Date.now()+'-'+Math.random().toString(36).slice(2,8);
 const host=$('#aiMessages');if(host)host.replaceChildren();if($('#aiPrompt'))$('#aiPrompt').value='';
 const heading=document.querySelector('#studioV2 .studio-v2-chat-heading');heading?.classList.remove('is-dismissed');
 switchView('ai');closeAppDrawer();renderChatHistory();$('#aiPrompt')?.focus();
}
function startNewProjectChat(){
 files.html='<!doctype html>\\n<html><head><meta charset="utf-8"></head><body><h1>Yangi loyiha</h1></body></html>';
 files.css='';files.js='';files.uz='';active='html';setEditor();preview();startNewChat();
}
chatHistory=readChatHistory();
if(chatHistory.length){const latest=chatHistory[0];openInitialSavedChat(latest)}
function openInitialSavedChat(chat){
 currentChatId=chat.id;window.__restoringDevstudioChat=true;const host=$('#aiMessages');if(host)host.replaceChildren();
 (chat.messages||[]).forEach(message=>{const el=document.createElement('div');el.className='chat-message '+(message.role==='user'?'user':'assistant');el.textContent=message.text||'';host?.appendChild(el)});
 window.__restoringDevstudioChat=false;renderChatHistory();
}
function offerChanges(changes){const valid=changes.filter(c=>c&&['html','css','js','uz'].includes(c.file)&&typeof c.content==='string'&&c.content.trim());if(!valid.length)return;valid.forEach(c=>files[c.file]=c.content);active=valid[0].file;if(active==='uz'){$('#language').value='UZCODE';$('#uzcodeConsole').hidden=false;$('#runPreview').textContent='▶ UZCODE ishga tushirish'}setEditor();if(active==='uz')editor.value=files.uz;else preview();addMessage('AI '+valid.length+' ta faylni yangiladi va avtomatik saqladi.','assistant')}
function renderAgents(statuses=[]){const host=$('#agentGrid');if(!host)return;const state=new Map(statuses.map(x=>[x.id,x.status]));host.innerHTML='';agentRoster.forEach(([id,name])=>{const status=state.get(id)||'idle';const el=document.createElement('div');el.className='agent-chip '+(status==='completed'?'completed':status==='working'?'working':'');el.dataset.agent=id;el.innerHTML='<i></i><span></span><small></small>';el.querySelector('span').textContent=name;el.querySelector('small').textContent=status==='completed'?'Bajarildi':status==='not_selected'?'Tanlanmadi':'Kutmoqda';host.appendChild(el)})}
function setSimulator(mode){['#preview','#simulatorPreview'].forEach(selector=>{const frame=$(selector);if(frame){frame.classList.toggle('phone-sim',mode==='phone');frame.classList.toggle('desktop-sim',mode==='desktop')}});document.querySelectorAll('[data-simulator]').forEach(b=>b.classList.toggle('selected',b.dataset.simulator===mode));$('#simulatorLabel').textContent=mode==='phone'?'Telefon simulyatori · 390px':'Kompyuter simulyatori · Desktop'}
document.querySelectorAll('[data-simulator]').forEach(b=>b.onclick=()=>setSimulator(b.dataset.simulator));
function setChatSending(sending,indicator=null){
 const button=$('#aiSend');if(!button)return;
 button.disabled=Boolean(sending);
 button.classList.toggle('is-sending',Boolean(sending));
 if(sending){
  button.setAttribute('aria-label','Yuborilmoqda');button.title='Javob tayyorlanmoqda';
  button.innerHTML='<span class="send-spinner" aria-hidden="true"></span>';
 }else{
  button.setAttribute('aria-label','Yuborish');button.title='Yuborish';
  button.innerHTML='<svg class="send-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6"/></svg>';
 }
 if(indicator){indicator.remove();window.__devstudioTypingIndicator=null}
}
function showTypingIndicator(){
 const host=$('#aiMessages');if(!host)return null;
 const el=document.createElement('div');el.className='chat-message assistant ai-typing';el.setAttribute('role','status');el.setAttribute('aria-label','Javob tayyorlanmoqda');
 el.innerHTML='<span class="typing-dots"><i></i><i></i><i></i></span><span class="typing-label">Javob tayyorlanmoqda</span>';
 host.appendChild(el);host.scrollTop=host.scrollHeight;window.__devstudioTypingIndicator=el;return el;
}
async function requestBackendVaultAI(prompt,attachments=[]){
  const token=await backendDeviceToken();
 const needsCodeContext=/\b(kod|code|html|css|javascript|typescript|python|java|kotlin|c\+\+|sql|php|xato|error|bug|tuzat|yoz|yarat|loyiha|fayl|apk|build|debug)\b/i.test(prompt);
 const payload={message:prompt,language:$('#language')?.value||'HTML',project:needsCodeContext?{html:files.html,css:files.css,js:files.js,uz:files.uz||''}:{},attachments:(attachments||[]).filter(x=>x&&x.dataUrl&&(/^(image\/|application\/pdf|video\/)/i.test(x.type||''))).slice(0,4).map(x=>({name:x.name,type:x.type,dataUrl:x.dataUrl}))};
  const response=await fetch(backendBase()+'/api/chat',{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+token},body:JSON.stringify(payload),cache:'no-store'});
 const data=await response.json().catch(()=>({}));if(!response.ok)throw Error(data.error||('Backend HTTP '+response.status));
 if(!data.reply)throw Error('Backend AI javobi bo‘sh qaytdi.');
 return data;
}
async function collectLocalDiagnostics(){
 const findings=[];
 try{const doc=new DOMParser().parseFromString(String(files.html||''),'text/html');if(doc.querySelector('parsererror'))findings.push('HTML: parser xatosi aniqlandi.');if(!String(files.html||'').trim())findings.push('HTML: fayl bo‘sh.')}
 catch(e){findings.push('HTML tekshiruvi: '+e.message)}
 try{new Function(String(files.js||''))}catch(e){findings.push('JavaScript sintaksis xatosi: '+e.message)}
 try{
  const css=String(files.css||'');let depth=0,quote='',escaped=false,comment=false;
  for(let i=0;i<css.length;i++){const c=css[i],n=css[i+1];if(comment){if(c==='*'&&n==='/'){comment=false;i++}continue}if(quote){if(escaped)escaped=false;else if(c==='\\')escaped=true;else if(c===quote)quote='';continue}if(c==='/'&&n==='*'){comment=true;i++;continue}if(c==='"'||c==="'"){quote=c;continue}if(c==='{')depth++;if(c==='}')depth--;if(depth<0)throw Error('ortiqcha yopuvchi } belgisi')}
  if(depth!==0)findings.push('CSS: { } qavslar muvozanati buzilgan.');if(quote)findings.push('CSS: yopilmagan qo‘shtirnoq.');if(comment)findings.push('CSS: yopilmagan kommentariya.')
 }catch(e){findings.push('CSS sintaksis xatosi: '+e.message)}
 return findings.length?findings:['Oddiy HTML/JS/CSS sintaksis tekshiruvida xato topilmadi. Bu to‘liq brauzer yoki qurilma testi o‘rnini bosmaydi.'];
}
async function sendAI(){
 const attachments=[...(window.__devstudioAttachments||[])];
 const userText=$('#aiPrompt')?.value.trim()||'';
 const attachmentText=attachments.filter(x=>x.textContent).map(x=>'\n\nFAYL: '+x.name+'\n'+x.textContent.slice(0,30000)).join('');
 const prompt=(userText+attachmentText).trim();
 if((!prompt&&!attachments.length)||$('#aiSend')?.disabled)return;
 window.__lastAiPrompt=prompt||'Biriktirilgan fayllarni tahlil qil.';
 const sentMessage=addMessage(userText||'Biriktirilgan fayllarni ko‘rib chiq.', 'user');
 if(typeof window.devstudioRenderSentAttachments==='function')window.devstudioRenderSentAttachments(sentMessage,attachments);
 document.querySelector('#studioV2 .studio-v2-chat-heading')?.classList.add('is-dismissed');
 if(typeof window.devstudioDissolveMessage==='function')window.devstudioDissolveMessage(sentMessage);
 $('#aiPrompt').value='';setChatSending(true);const typing=showTypingIndicator();
 const inlineParts=attachments.filter(x=>x.dataUrl&&(/^(image\/|application\/pdf|video\/)/i.test(x.type))).map(x=>({inlineData:{mimeType:x.type,data:x.dataUrl.split(',')[1]||''}}));
 const finish=()=>{setChatSending(false,typing);window.__clearDevstudioAttachments?.()};
 let profiles=readApiProfiles().filter(x=>x.type==='gemini'&&x.key);
 if(profiles.length){
  let active=Math.max(0,Math.min(profiles.length-1,Number(localStorage.getItem('devstudio-active-gemini')||profiles.length-1)));
  const order=[...profiles.slice(active),...profiles.slice(0,active)];
  const needsCodeContext=/\b(kod|code|html|css|javascript|typescript|python|java|kotlin|c\+\+|sql|php|xato|error|bug|tuzat|yoz|yarat|loyiha|fayl|apk|build|debug)\b/i.test(prompt);
  const skillsContext=needsCodeContext?await loadCodingSkills():'';
  const projectText=needsCodeContext?'\n\nJoriy loyiha fayllari:\nindex.html:\n'+files.html+'\n\nstyles.css:\n'+files.css+'\n\nscript.js:\n'+files.js+'\n\nUZCODE (.uz):\n'+(files.uz||'Hozircha UZCODE fayli yo‘q')+'\n\nAvtomatik dastlabki diagnostika:\n'+collectLocalDiagnostics().map((x,i)=>(i+1)+'. '+x).join('\n'):'';
  const appGuide="\n\nILOVANING HAQIQIY IMKONIYATLARI VA NAVIGATSIYA:\n- Asosiy sahifa: yangi loyiha boshlash, muharrirni ochish, namuna loyihani yuklash, ilovani o‘rnatish.\n- Kod muharriri (editor): HTML, CSS, JavaScript va UZCODE yozish/tahrirlash, avtomatik saqlash, preview ko‘rish va UZCODE ni ishga tushirish.\n- AI yordamchi (ai): lokal Gemini kalitlari yoki Cloud Backenddagi 15 ta AI provayder orqali savollarga javob, kod yozish, tahlil va xatolarni tuzatish.\n- AI agentlar (agents): agentlar holatini kuzatish.\n- Qurilma sinovi (lab): turli ekran o‘lchamlarida sinash; bu to‘liq Android Studio emulyatori emas.\n- Game Studio (game): o‘yin loyihasi ustida ishlash.\n- GitHub diagnostika (github): GitHub bilan bog‘liq tekshiruvlar.\n- Profil API (profile): 15 ta AI provayder kalitlarini shifrlab saqlash, tekshirish va boshqarish.\n- APK yaratish: muharrirdagi HTML/CSS/JS loyihasini Android APK paketiga tayyorlash; bu universal Android emulyator emas.\n- Ilovada “Emulyator” nomli alohida bo‘lim yo‘q; uning o‘rniga “Qurilma sinovi” mavjud. Menyuda “Kod muharriri” deb nomlangan bo‘lim bor.\n- Ilova imkoniyatlari haqida so‘ralsa, yuqoridagilarni sodda tushuntir. Foydalanuvchidan kod faylini ko‘rsatishni so‘rama, agar u aynan tashqi faylni tahrirlashni so‘ramagan bo‘lsa.\n";
const isGameTask=/\b(game|gaming|unity|unreal|godot|3d|2d|o.?yin|o.?yinchi|qahramon|xarita|poyga|jang|platformer|survival|shooter|rpg)\b/i.test(prompt);
  const selectedGameEngine=document.querySelector('#gameEngineLabel')?.textContent||'Godot 4';
  const gameGuide=isGameTask?'\n\nGAME STUDIO — YUQORI SIFATLI O‘YIN YARATISH TALABLARI (majburiy):\n- Oddiy demo, kvadratni yurgizish yoki bitta ekranli placeholder bilan cheklanma. Foydalanuvchi so‘ragan janrga mos, boshidan oxirigacha o‘ynaladigan, vizual jihatdan puxta mini-o‘yin yoki kengaytiriladigan vertical-slice yarat.\n- Avval ichingda game design hujjatini tuz: o‘yin maqsadi, core loop, boshqaruv, yutish/yutqazish shartlari, darajalar, qiyinchilik progressiyasi, UI oqimi va texnik arxitektura. So‘ng kodga tatbiq qil.\n- Vizual sifat: janrga mos rang palitrasi, fon va muhit qatlamlari, yorug‘lik/soya, parallax, animatsiyali personajlar, zarracha effektlari, zarba feedback, kamera harakati, chiroyli HUD, start/pause/game-over/victory ekranlari. Bir xil rangli primitive shakllar va bo‘sh sahnani yakuniy natija sifatida bermagin. Assetlar bo‘lmasa, original SVG/canvas procedural art yarat; soxta asset URL yozma.\n- Gameplay: aniq input mapping, klaviatura + mobil touch boshqaruvi, collision/physics, dushman yoki to‘siq AI, score/health/inventory kabi janrga mos tizimlar, kamida 3 bosqich yoki mazmunli progression, qayta boshlash, pause/resume, original Web Audio API SFX, local save va responsive layout. Janrga mos keladiganlarini tanla, ammo o‘yin to‘liq loopga ega bo‘lsin.\n- Kod sifati: game state machine, update/render loop, delta time, modulga ajratilgan funksiyalar, resize/device pixel ratio, input cleanup, asset fallback, xatolarni boshqarish. Mobil qurilmada ishlashini hisobga ol.\n- APK Studio hozir HTML/CSS/JS/UZCODE preview qiladi. Joriy ishchi preview uchun o‘ynaladigan browser buildni html/css/js fayllarida to‘liq yarat. Tanlangan dvigatel: '+selectedGameEngine+'. Bu tanlovni ko‘rsat, lekin Unity/Godot/Unreal native loyiha yoki build tayyor deb da’vo qilma: native eksport uchun alohida engine project/export pipeline kerak. Agar foydalanuvchi aniq native loyiha so‘rasa, browser preview cheklovini ochiq ayt; browser kodini native loyiha deb atama.\n- Javobda qo‘shilgan gameplay va kontentni sanab ber; bajarilmagan testlarni bajarildi deb ko‘rsatma.\n':'';
const instruction='Sen APK Studio ichidagi mustaqil dasturchi AI agentisan. Foydalanuvchiga o‘zbek tilida javob ber. Maqsading faqat maslahat berish emas: foydalanuvchi xatoni aniqlashni yoki tuzatishni so‘rasa, loyiha fayllarini tekshir, sababini top, tuzat va to‘liq yangilangan fayllarni qaytar. Yangi funksiya, dizayn yoki imkoniyat so‘ralsa, uni mavjud loyihaga amalda qo‘sh; faqat reja bilan cheklanma. Mavjud arxitektura va bog‘liqliklarni hisobga ol, ishlayotgan imkoniyatlarni saqla, kerakli fayllarni birgalikda yangila. Biriktirilgan rasm, PDF, video va fayllarni diqqat bilan tahlil qil. Diagnostika xatolarini ustuvorlik bo‘yicha ko‘rsat. Sintaksis tekshiruvi muvaffaqiyatli bo‘lsa ham runtime, UI, API yoki qurilma testlari bajarilmagan bo‘lsa, bajarildi deb da’vo qilma. GitHub, internet, emulyator yoki tashqi servisga haqiqiy ulanish bo‘lmasa, tekshirdim deb aytma. Agar kodni o‘zgartirish so‘ralsa, faqat quyidagi JSON formatida javob qaytar: {"reply":"qisqa izoh","changes":[{"file":"html|css|js|uz","content":"faylning to‘liq yangi matni"}]}. Agar kodni o‘zgartirish shart bo‘lmasa changes bo‘sh massiv bo‘lsin. JSON dan tashqari matn yozma. Mavjud loyiha tuzilishini saqla.'+gameGuide+appGuide+skillsContext+projectText+'\n\nVazifa: '+prompt;
  const note=$('#aiNote');if(note)note.textContent='Gemini javob tayyorlamoqda…';renderAgents(agentRoster.map(a=>a[0]));
  let lastError=null,used=null,result=null;const apiErrors=[];
  for(let n=0;n<order.length;n++){
   const profile=order[n],originalIndex=profiles.indexOf(profile);
   try{
    if(note)note.textContent='API '+(n+1)+'/'+order.length+' · Gemini ulanmoqda…';
    let model=profile.model||'';
    if(!model){
     const listController=new AbortController(),listTimer=setTimeout(()=>listController.abort(),10000);
     let listResponse,listData;
     try{
      listResponse=await fetch('https://generativelanguage.googleapis.com/v1beta/models?pageSize=1000',{headers:{'x-goog-api-key':profile.key},cache:'no-store',signal:listController.signal});
      listData=await listResponse.json().catch(()=>({}));
     }finally{clearTimeout(listTimer)}
     if(!listResponse.ok)throw Error(listData.error?.message||('Model ro‘yxati HTTP '+listResponse.status));
     const available=(listData.models||[]).filter(m=>(m.supportedGenerationMethods||[]).includes('generateContent')).map(m=>{const name=m.name||'';return name.startsWith('models/')?name.slice(7):name}).filter(Boolean);
     const preferred=['gemini-3.8-flash','gemini-3.5-flash-lite'].filter(Boolean);
     model=preferred.find(id=>available.includes(id))||available.find(id=>/flash/i.test(id))||available[0]||'';
    }
    if(!model)throw Error('Bu API kalitida generateContent qo‘llaydigan Gemini modeli topilmadi.');
    if(note)note.textContent='Gemini javob yozmoqda…';
    const controller=new AbortController(),requestTimeout=setTimeout(()=>controller.abort(),45000);
    let response,data;
    try{
     response=await fetch('https://generativelanguage.googleapis.com/v1beta/models/'+encodeURIComponent(model)+':generateContent',{
      method:'POST',headers:{'Content-Type':'application/json','x-goog-api-key':profile.key},
      body:JSON.stringify({contents:[{parts:[{text:instruction},...inlineParts]}],generationConfig:{maxOutputTokens:needsCodeContext?8192:2048,temperature:0.6}}),
      cache:'no-store',signal:controller.signal
     });
     data=await response.json().catch(()=>({}));
    }finally{clearTimeout(requestTimeout)}
    if(!response.ok && (response.status===429 || /high demand|resource_exhausted|rate.?limit/i.test(data.error?.message||''))){
     if(note)note.textContent='Model band. Boshqa Gemini Flash modeli sinab ko‘rilmoqda…';
     try{
      const modelRes=await fetch('https://generativelanguage.googleapis.com/v1beta/models?pageSize=1000',{headers:{'x-goog-api-key':profile.key},cache:'no-store'});
      const modelData=await modelRes.json().catch(()=>({}));
      if(modelRes.ok){
       const alternatives=(modelData.models||[])
        .filter(m=>(m.supportedGenerationMethods||[]).includes('generateContent'))
        .map(m=>(m.name||'').replace(/^models\//,''))
        .filter(id=>id && id!==model && /flash/i.test(id))
        .sort((a,b)=>b.localeCompare(a,'en',{numeric:true}))
        .slice(0,3);
       for(const alternative of alternatives){
        if(note)note.textContent='Muqobil model sinovi: '+alternative;
        const retryController=new AbortController(),retryTimer=setTimeout(()=>retryController.abort(),45000);
        let retryResponse,retryData;
        try{
         retryResponse=await fetch('https://generativelanguage.googleapis.com/v1beta/models/'+encodeURIComponent(alternative)+':generateContent',{
          method:'POST',headers:{'Content-Type':'application/json','x-goog-api-key':profile.key},
          body:JSON.stringify({contents:[{parts:[{text:instruction},...inlineParts]}],generationConfig:{maxOutputTokens:needsCodeContext?8192:2048,temperature:0.6}}),
          cache:'no-store',signal:retryController.signal
         });
         retryData=await retryResponse.json().catch(()=>({}));
        }finally{clearTimeout(retryTimer)}
        if(retryResponse.ok){response=retryResponse;data=retryData;model=alternative;break}
        data=retryData;response=retryResponse;
       }
      }
     }catch(fallbackError){apiErrors.push((profile.name||'API '+(n+1))+' muqobil model: '+fallbackError.message)}
    }
    if(!response.ok)throw Error(data.error?.message||('Gemini HTTP '+response.status));
    const candidate=data.candidates?.[0];
    const raw=(candidate?.content?.parts||[]).map(p=>p.text||'').join('').trim();
    if(!raw){const reason=candidate?.finishReason||data.promptFeedback?.blockReason||'bo‘sh javob';throw Error('Gemini matn qaytarmadi: '+reason)}
    try{result=JSON.parse(raw.replace(/^\x60{3}(?:json)?\s*/i,'').replace(/\s*\x60{3}$/,''))}
    catch{result={reply:raw,changes:[]}}
    if(!result||typeof result!=='object')result={reply:String(raw),changes:[]};
    if(!Array.isArray(result.changes))result.changes=[];
    if(!result.reply)result.reply=raw||'Gemini javobi bo‘sh qaytdi.';
    profile.model=model;used=profile;localStorage.setItem('devstudio-active-gemini',String(originalIndex));profile.lastStatus='ok';profile.lastError='';profile.lastChecked=Date.now();writeApiProfiles(readApiProfiles().map(x=>x.key===profile.key?{...x,...profile}:x));
    break;
   }catch(e){
    lastError=e.name==='AbortError'?Error('Gemini so‘rovi vaqtida javob kelmadi (45 soniya).'):e;
    apiErrors.push((profile.name||'API '+(n+1))+': '+lastError.message);
    profile.lastStatus='error';profile.lastError=lastError.message;profile.lastChecked=Date.now();
   }
  }
  const saved=readApiProfiles();writeApiProfiles(saved.map(x=>{const p=profiles.find(y=>y.name===x.name&&y.key===x.key);return p||x}));
  window.updateGeminiCount?.();
  if(!used){
   try{if(note)note.textContent='Gemini kalitlari javob bermadi. Backenddagi zaxira provayderlar tekshirilmoqda…';result=await requestBackendVaultAI(prompt,attachments);used={name:'Cloud AI · '+(result.provider||'zaxira provayder'),model:'Avtomatik zaxira'};}
   catch(backendError){apiErrors.push('Cloud Backend: '+backendError.message)}
  }
  if(!used){
   const details=apiErrors.join(' · ')||lastError?.message||'Noma’lum xato';
   if(typing)typing.remove();addMessage('Ulangan '+profiles.length+' ta Gemini kaliti va backenddagi zaxira provayderlar javob bermadi. Xatolar: '+details,'assistant');
   if(note)note.textContent='Barcha API kalitlar tekshirildi, javob olinmadi.';
   const switchBtn=$('#apiSwitchRetry');if(switchBtn)switchBtn.hidden=profiles.length<2;
   renderAgents([]);finish();return;
  }
  if(note)note.textContent='Ishlayapti: '+used.name+' · '+used.model;
  const switchBtn=$('#apiSwitchRetry');if(switchBtn)switchBtn.hidden=profiles.length<2;
  if(typing)typing.remove();const reply=result.reply||'Gemini javob berdi.';addMessage(reply,'assistant');speakReply(reply);
  if(Array.isArray(result.changes)&&result.changes.length){offerChanges(result.changes);if(note)note.textContent='API: '+used.name+' — kod yangilandi.'}
  renderAgents([]);finish();return;
 }
 try{
  if(note)note.textContent='Cloud Backenddagi 15 ta AI provayder tekshirilmoqda…';
  const result=await requestBackendVaultAI(prompt,attachments);
  if(typing)typing.remove();addMessage(result.reply,'assistant');speakReply(result.reply);
  if(Array.isArray(result.changes)&&result.changes.length)offerChanges(result.changes);
  if(note)note.textContent='Cloud AI: '+(result.provider||'zaxira provayder')+' orqali javob olindi.';
  renderAgents([]);finish();return;
 }catch(error){
  if(typing)typing.remove();addMessage('AI provayderi ulanmagan yoki javob bermadi: '+error.message,'assistant');
  if(note)note.textContent='Gemini yoki Cloud Backend API kalitlarini tekshiring.';
  finish();return;
 }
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
const speakerIcon='<svg class="voice-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10v4h4l5 4V6l-5 4H4z"/><path d="M16 9a5 5 0 0 1 0 6M18.5 6.5a9 9 0 0 1 0 11"/></svg>';const muteIcon='<svg class="voice-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10v4h4l5 4V6l-5 4H4z"/><path d="m17 9 5 6m0-6-5 6"/></svg>';const micIcon='<svg class="voice-icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="#92999f" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3M9 21h6"/></svg>';const stopIcon='<svg class="voice-icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="7" y="7" width="10" height="10" rx="1.5"/></svg>';
function updateVoiceOutput(){if(!voiceOutputButton)return;voiceOutputButton.innerHTML=voiceEnabled?speakerIcon:muteIcon;voiceOutputButton.classList.toggle('voice-output-on',voiceEnabled);voiceOutputButton.title=voiceEnabled?'Ovozli javob yoqilgan':'Ovozli javob o‘chirilgan'}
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
if(voiceOutputButton)voiceOutputButton.onclick=()=>{voiceEnabled=!voiceEnabled;localStorage.setItem('devstudio-voice-output',voiceEnabled?'on':'off');if(!voiceEnabled&&'speechSynthesis'in window)window.speechSynthesis.cancel();updateVoiceOutput();if(voiceEnabled)speakReply('Ovozli javob yoqildi.');else $('#aiNote').textContent='Ovozli javob o‘chirildi.'};
updateVoiceOutput();
let voiceListening=false;
function resetVoiceButton(){voiceButton.classList.remove('recording');voiceButton.innerHTML=micIcon;voiceButton.title='Ovoz bilan gapirish';voiceButton.setAttribute('aria-pressed','false');voiceButton.disabled=false}
function stopVoiceInput(){
 voiceListening=false;voiceAutoSend=false;
 const active=recognition;
 recognition=null;
 if(active){try{active.onend=null;active.stop()}catch{}}
 resetVoiceButton();
}
voiceButton.onclick=()=>{
 const SpeechRecognition=window.SpeechRecognition||window.webkitSpeechRecognition;
 if(!SpeechRecognition){addMessage('Bu brauzer ovozdan matnga funksiyasini qo‘llamaydi. Chrome brauzerida sinab ko‘ring.','assistant');return}
 if(voiceListening){
   voiceListening=false;
   const active=recognition;recognition=null;
   if(active){try{active.onend=null;active.stop()}catch{}}
   resetVoiceButton();
   const spokenText=$('#aiPrompt').value.trim();
   if(spokenText){$('#aiNote').textContent='Ovozli xabar yuborilmoqda…';sendAI()}
   else $('#aiNote').textContent='Ovoz aniqlanmadi. Qayta urinib ko‘ring.';
   return;
  }
 voiceListening=true;voiceAutoSend=false;
 recognition=new SpeechRecognition();
 recognition.lang='uz-UZ';recognition.continuous=true;recognition.interimResults=true;
 let finalText='';
 recognition.onstart=()=>{voiceButton.classList.add('recording');voiceButton.innerHTML=stopIcon;voiceButton.title='Gapiring, yuborish uchun yana bosing';voiceButton.setAttribute('aria-pressed','true');$('#aiNote').textContent='Mikrofon yoqilgan. Gapiring; to‘xtatish uchun mikrofonni yana bosing.'};
 recognition.onresult=e=>{
  let interim='';
  for(let i=e.resultIndex;i<e.results.length;i++){
   const part=e.results[i][0].transcript;
   if(e.results[i].isFinal)finalText+=part+' ';else interim+=part;
  }
  $('#aiPrompt').value=(finalText+interim).trim();
 };
 recognition.onerror=e=>{
  $('#aiNote').textContent=e.error==='not-allowed'?'Mikrofonga ruxsat bering.':'Ovoz tanishda xatolik: '+e.error;
  if(e.error==='not-allowed'||e.error==='service-not-allowed'){voiceListening=false;recognition=null;resetVoiceButton()}
 };
 recognition.onend=()=>{
  if(!voiceListening)return;
  // Some mobile browsers end a recognition session after silence; restart while the mic is still enabled.
  $('#aiNote').textContent='Mikrofon yoqilgan. Gapirishni davom ettiring…';
  setTimeout(()=>{
   if(!voiceListening||!recognition)return;
   try{recognition.start()}catch{}
  },250);
 };
 try{recognition.start()}catch{
  voiceListening=false;recognition=null;resetVoiceButton();
  $('#aiNote').textContent='Mikrofonni ishga tushirib bo‘lmadi.';
 }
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
$('#generateAiIcon').onclick=()=>{aiIconSvg=refreshApkIcon();apkFeedback.textContent='Ikonka tavsifingiz asosida lokal SVG ko‘rinishida yangilandi.'};
$('#startApkBuild').onclick=async()=>{
  const button=$('#startApkBuild'),base=backendBase();

 save();const payload={appName:apkName.value.trim(),appId:apkId.value.trim(),iconSvg:aiIconSvg||refreshApkIcon(),html:files.html,css:files.css,js:files.js};
 const size=new Blob([JSON.stringify(payload)]).size;
 if(size>58000){apkFeedback.textContent='Loyiha juda katta ('+(size/1024).toFixed(1)+' KB). Build uchun kod hajmini 58 KB dan kamaytiring.';return}
 if(!/^[a-zA-Z][a-zA-Z0-9_]*(\.[a-zA-Z][a-zA-Z0-9_]*){2,}$/.test(payload.appId)){apkFeedback.textContent='Paket nomi noto‘g‘ri. Masalan: uz.example.myapp';return}
 button.disabled=true;apkFeedback.textContent='Android APK build navbatiga yuborilmoqda…';
 try{
  const token=await backendDeviceToken();
  const headers={'Content-Type':'application/json','Authorization':'Bearer '+token};
  const response=await fetch(base+'/api/build-apk',{method:'POST',headers,body:JSON.stringify(payload)});
  const data=await response.json().catch(()=>({}));if(!response.ok)throw Error(data.error||'HTTP '+response.status);
  apkFeedback.textContent='Build boshlandi. APK tayyorlanmoqda…';
  let downloaded=false;
  for(let i=0;i<180;i++){
   await new Promise(resolve=>setTimeout(resolve,5000));
   const check=await fetch(base+'/api/build-apk/status?key='+encodeURIComponent(data.buildKey),{headers,cache:'no-store'});
   const state=await check.json().catch(()=>({}));if(!check.ok)throw Error(state.error||'Build holatini tekshirib bo‘lmadi');
   if(state.status==='failed')throw Error(state.error||'Android build muvaffaqiyatsiz tugadi');
   if(state.status==='success'&&state.downloadUrl){
    apkFeedback.textContent='APK tayyor. Yuklab olinmoqda…';
    const file=await fetch(base+state.downloadUrl,{headers});if(!file.ok)throw Error('Tayyor APK faylini yuklab bo‘lmadi');
    const blob=await file.blob(),url=URL.createObjectURL(blob),a=document.createElement('a');
    a.href=url;a.download=(payload.appName.replace(/[^a-z0-9_-]/gi,'_')||'devstudio')+'.apk';
    document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);
    apkFeedback.textContent='APK tayyorlandi va yuklash boshlandi. Telefoningizdagi Yuklanmalar papkasini tekshiring.';
    downloaded=true;break;
   }
   apkFeedback.textContent='Android build ishlayapti… '+((i+1)*5)+' soniya';
  }
  if(!downloaded)throw Error('Build hali tugamadi. GitHub Actions sahifasida holatini tekshiring.');
 }catch(error){apkFeedback.textContent='APK build xatosi: '+error.message}
 finally{button.disabled=false}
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


// Browser-local project and DevStudio UI diagnostics. This does not claim to run a native Android build.
function runLocalDiagnostics(){
 const issues=[],passed=[];
 const check=(ok,label,detail='')=>{(ok?passed:issues).push((ok?'✓ ':'✕ ')+label+(detail?' — '+detail:''))};
 const required=['#codeEditor','#aiSend','#aiPrompt','#buildApk','#startApkBuild','#preview','#profileApiVerify'];
 required.forEach(selector=>check(Boolean(document.querySelector(selector)),'Interfeys elementi '+selector,document.querySelector(selector)?'topildi':'topilmadi'));
 check(Boolean(window.__devstudioAppNavigation),'Asosiy navigatsiya',window.__devstudioAppNavigation?'ishga tushgan':'ishga tushmagan');
 const html=String(files.html||'').trim(),css=String(files.css||''),js=String(files.js||'');
 check(Boolean(html),'HTML fayli',html?'bo‘sh emas':'bo‘sh');
 if(html){
  const doc=new DOMParser().parseFromString(html,'text/html');
  check(Boolean(doc.documentElement&&doc.body),'HTML tuzilishi','html/body mavjud');
  const ids=[...doc.querySelectorAll('[id]')].map(el=>el.id),duplicates=ids.filter((id,i)=>ids.indexOf(id)!==i);
  check(!duplicates.length,'HTML ID takrorlanishi',duplicates.length?'Takroriy ID: '+[...new Set(duplicates)].join(', '):'takroriy ID yo‘q');
  const missing=[...doc.querySelectorAll('script[src],link[rel="stylesheet"][href]')].map(el=>el.getAttribute('src')||el.getAttribute('href')).filter(Boolean).filter(url=>!/^https?:|^data:|^\/\//i.test(url)&&!url.startsWith('#'));
  check(!missing.length,'Tashqi JS/CSS havolalari',missing.length?'Tekshirish kerak: '+missing.join(', '):'nisbiy tashqi havola yo‘q');
 }else check(false,'HTML tahlili','HTML faylini to‘ldiring');
 if(css.trim()){
  let depth=0,quote='',escaped=false;
  for(const ch of css){if(escaped){escaped=false;continue}if(ch==='\\'){escaped=true;continue}if(quote){if(ch===quote)quote='';continue}if(ch==='"'||ch==="'"){quote=ch;continue}if(ch==='{')depth++;if(ch==='}')depth--;}
  check(depth===0&&depth>=0&&!quote,'CSS qavs va qo‘shtirnoqlari',depth===0&&!quote?'muvozanatli':'yopilmagan yoki ortiqcha qavs/qo‘shtirnoq');
 }else passed.push('✓ CSS fayli — bo‘sh (xato emas)');
 if(js.trim()){
  try{new Function(js);check(true,'JavaScript sintaksisi','parse bo‘ldi')}
  catch(e){check(false,'JavaScript sintaksisi',e.message)}
 }else passed.push('✓ JavaScript fayli — bo‘sh (xato emas)');
 const report='Mahalliy diagnostika natijasi\n'+passed.join('\n')+(issues.length?'\n\nTopilgan muammolar ('+issues.length+'):\n'+issues.join('\n'):'\n\nJiddiy statik xato topilmadi.')+'\n\nEslatma: bu tekshiruv haqiqiy Android APK buildi, barcha runtime xatolari yoki serverni sinamaydi.'
 const note=document.querySelector('#aiNote');if(note)note.textContent=issues.length?issues.length+' ta muammo topildi.':'Mahalliy tekshiruv tugadi: statik xato topilmadi.';
 if(typeof addMessage==='function')addMessage(report,'assistant');
 return {issues,passed,report};
}
window.runDevStudioDiagnostics=runLocalDiagnostics;
document.addEventListener('click',event=>{
 const action=event.target.closest('[data-plus-action="analyze"]');
 if(action)runLocalDiagnostics();
},true);

// Backend-backed GitHub diagnosis and safe Auto-Fix.
async function runRepoTask(mode='diagnose'){
 const base=backendBase(),status=$('#backendConfigStatus'),badge=$('#backendConnectionBadge');
 if(!code){if(status)status.textContent='Maxfiy ulanish kodi kiritilmagan. Render Dashboard’dagi DEVSTUDIO_ACCESS_CODE qiymatini kiriting.';return}
 const diagnose=$('#backendRepoDiagnose'),fix=$('#backendRepoAutoFix');
 if(diagnose)diagnose.disabled=true;if(fix)fix.disabled=true;
 if(status)status.textContent=mode==='diagnose'?'GitHub repozitoriy AI orqali tekshirilmoqda…':'AI xatolarni tekshirib, xavfsiz Pull Request tayyorlamoqda…';
 try{
  let token=localStorage.getItem('devstudio-device-token')||'';if(!token){const deviceId=crypto.randomUUID();const tokenResponse=await fetch(base+'/api/device-token',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({deviceId}),cache:'no-store'});const tokenData=await tokenResponse.json().catch(()=>({}));if(!tokenResponse.ok||!tokenData.token)throw Error(tokenData.error||'Qurilma tokenini olish imkoni bo‘lmadi');token=tokenData.token;localStorage.setItem('devstudio-device-token',token)}
   const response=await fetch(base+'/api/repo/'+(mode==='diagnose'?'diagnose':'auto-fix'),{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+token},body:JSON.stringify({request:mode==='diagnose'?'DevStudio AI repozitoriysini kod, integratsiya, xavfsizlik va build xatolari bo‘yicha diagnostika qil. Faqat manbadan tasdiqlanadigan xatolarni yoz.':'Aniq tasdiqlangan xatolarni ehtiyotkorlik bilan tuzat. Main branchga yozma; Pull Request och.'})});
  const data=await response.json().catch(()=>({}));
  if(!response.ok)throw Error(data.error||'HTTP '+response.status);
  const report=[data.report||'Diagnostika yakunlandi.',data.findings?.length?'\nTopilgan muammolar:\n'+data.findings.map((x,i)=>(i+1)+'. ['+x.severity+'] '+x.file+': '+x.issue+' → '+x.recommendation).join('\n'):'',data.pullRequest?'\nPull Request: '+data.pullRequest:'',data.branch?'\nBranch: '+data.branch:'',data.checks?'\nTekshiruvlar: '+JSON.stringify(data.checks,null,2):''].join('');
  if(status)status.textContent=data.status==='pull_request_created'?'Tuzatishlar alohida branchga joylandi. Pull Requestni tekshiring.':'GitHub diagnostika yakunlandi.';
  if(badge)badge.textContent='DIAGNOSTIKA TAYYOR';
  const reportEl=$('#backendConfigStatus');if(reportEl)reportEl.textContent=report;
  addMessage(report,'assistant');
  if(data.pullRequest){const link=document.createElement('a');link.href=data.pullRequest;link.target='_blank';link.rel='noopener';link.textContent='Pull Request’ni ochish ↗';link.style.display='inline-block';link.style.marginTop='8px';$('#aiMessages').append(link)}
 }catch(e){if(status)status.textContent='Diagnostika xatosi: '+e.message;if(badge)badge.textContent='XATOLIK';addMessage('GitHub diagnostika xatosi: '+e.message,'assistant')}
 finally{if(diagnose)diagnose.disabled=false;if(fix)fix.disabled=false}
}
$('#backendRepoDiagnose')?.addEventListener('click',()=>runRepoTask('diagnose'));
$('#backendRepoAutoFix')?.addEventListener('click',()=>runRepoTask('fix'));
$('#repoDiagnose')?.addEventListener('click',()=>runRepoTask('diagnose'));
$('#repoAutoFix')?.addEventListener('click',()=>runRepoTask('fix'));
$('#localDiagnose')?.addEventListener('click',()=>{
 const result=runLocalDiagnostics();const badge=$('#localHealthBadge'),status=$('#localHealthStatus'),report=$('#localHealthReport');
 if(badge)badge.textContent=result.issues.length?'MUAMMO TOPILDI':'TEKSHIRILDI';
 if(status)status.textContent=result.issues.length?result.issues.length+' ta muammo topildi.':'Lokal statik tekshiruvda jiddiy xato topilmadi.';
 if(report)report.textContent=result.report;
});
$('#localAutoFix')?.addEventListener('click',()=>{
 const result=runLocalDiagnostics();const prompt=$('#aiPrompt');
 if(prompt){prompt.value='Mening joriy loyihamni diagnostika natijasiga qarab tuzat. Xatolarni o‘zing tekshir, faqat aniq xatolarni tuzat va to‘liq fayl matnini qaytar.\n\n'+result.report;prompt.focus();sendAI()}
});
$('#addFeatureShortcut')?.addEventListener('click',()=>{switchView('ai');$('#aiPrompt').value='Loyihamga yangi imkoniyat qo‘shishga yordam ber. Avval talablarimni so‘ra.';$('#aiPrompt').focus()});



// Server API monitoring olib tashlandi; Gemini kalitlari Profil bo‘limida boshqariladi.
// Server API monitoring olib tashlandi; Gemini kalitlari Profil bo‘limida boshqariladi.

// Reliable Gemini API key persistence: save locally first, verify second.
(()=>{
 const form=document.getElementById('profileApiForm');if(!form)return;
 const count=document.getElementById('profileApiCount'),status=document.getElementById('profileApiStatus');
 const keyInput=document.getElementById('profileApiKey'),modelInput=document.getElementById('profileApiModel');
 const saveButton=document.getElementById('profileApiAdd'),verifyButton=document.getElementById('profileApiVerify'),pasteButton=document.getElementById('pasteGeminiApiKey');
 const STORAGE='devstudio-api-profiles',MAX_KEYS=20;
 let entries=[],saveTimer=0,verifyTimer=0,verifiedSignature='',busy=false;
 const cleanEntries=list=>{
  const unique=new Map();
  for(const item of Array.isArray(list)?list:[]){
   if(!item||item.type!=='gemini'||typeof item.key!=='string')continue;
   const key=item.key.trim().replace(/^["']|["']$/g,'');if(!key)continue;
   const old=unique.get(key);
   if(!old||(item.lastStatus==='ok'&&old.lastStatus!=='ok'))unique.set(key,{...old,...item,key});
  }
  return [...unique.values()];
 };
 const read=()=>{for(const store of [localStorage,sessionStorage]){try{const raw=store.getItem(STORAGE);if(raw){const v=JSON.parse(raw);if(Array.isArray(v))return cleanEntries(v)}}catch{}}return []};
 entries=read();
 if(entries.length){const raw=JSON.stringify(entries);try{localStorage.setItem(STORAGE,raw);sessionStorage.setItem(STORAGE,raw)}catch{}}
 const active=entries.find(x=>x.type==='gemini'&&x.key&&x.lastStatus==='ok')||entries.find(x=>x.type==='gemini'&&x.key);
 if(active){keyInput.value=active.key;modelInput.value=active.model||'gemini-3.5-flash';if(!modelInput.value)modelInput.value='gemini-3.5-flash';if(![...modelInput.options].some(o=>o.value===active.model)){modelInput.value='gemini-3.5-flash';active.model='gemini-3.5-flash';persist()}count.textContent='API saqlangan';status.textContent='Saqlangan kalit yuklandi · '+modelInput.value}
 function persist(){
  try{
   const value=JSON.stringify(entries);
   localStorage.setItem(STORAGE,value);
   if(localStorage.getItem(STORAGE)!==value)throw Error('Saqlangan ma’lumotni qayta o‘qib bo‘lmadi');
   try{sessionStorage.setItem(STORAGE,value)}catch{}
   window.updateGeminiCount?.();if(typeof updateBackendStatus==='function')updateBackendStatus();
   return true;
  }catch(error){
   try{const value=JSON.stringify(entries);sessionStorage.setItem(STORAGE,value);if(sessionStorage.getItem(STORAGE)!==value)throw Error('Sessiya xotirasiga qayta yozib bo‘lmadi');status.textContent='⚠ Kalit vaqtincha saqlandi; brauzer doimiy xotiraga ruxsat bermadi.';return true}catch(fallbackError){status.textContent='Saqlash amalga oshmadi: brauzer xotirasi bloklangan. '+fallbackError.message;return false}
  }
 }
 function upsertDraft(key,model){
  if(!key)return false;
  key=key.trim().replace(/^["']|["']$/g,'');
  entries=cleanEntries(entries);
  let i=entries.findIndex(x=>x.type==='gemini'&&x.key===key);
  if(i<0&&entries.filter(x=>x.type==='gemini'&&x.key).length>=MAX_KEYS){status.textContent='Ko‘pi bilan '+MAX_KEYS+' ta Gemini API kaliti saqlash mumkin.';return false}
  const previous=i>=0?entries[i]:{};
  const profile={...previous,name:previous.name||'Gemini API '+(i>=0?i+1:entries.filter(x=>x.type==='gemini').length+1),type:'gemini',endpoint:'',model,key,lastStatus:previous.lastStatus||'pending',lastError:previous.lastError||'',lastChecked:previous.lastChecked||''};
  if(i>=0)entries[i]=profile;else entries.push(profile);
  const ok=persist();
  if(ok){count.textContent='API saqlandi';status.textContent='✓ API kaliti qurilmada saqlandi. Tekshiruv alohida bajariladi.'}
  return ok;
 }
 async function loadAvailableModels(){
  const key=keyInput.value.trim();if(!key)return;
  try{
   const response=await fetch('https://generativelanguage.googleapis.com/v1beta/models?pageSize=1000',{headers:{'x-goog-api-key':key},cache:'no-store'});
   const data=await response.json().catch(()=>({}));
   if(!response.ok)throw Error(data.error?.message||'Model ro‘yxati olinmadi');
   const models=(data.models||[]).filter(x=>(x.supportedGenerationMethods||[]).includes('generateContent')).map(x=>({id:(x.name||'').replace(/^models\//,''),label:x.displayName||x.name})).filter(x=>x.id);
   if(!models.length)return;
   const selected=modelInput.value;modelInput.replaceChildren();
   models.sort((a,b)=>b.id.localeCompare(a.id,'en',{numeric:true}));
   models.forEach(m=>{const option=document.createElement('option');option.value=m.id;option.textContent=m.label+' · '+m.id;modelInput.append(option)});
   if(models.some(m=>m.id===selected))modelInput.value=selected;
  }catch(error){status.textContent='Kalit saqlandi, lekin modellar ro‘yxati olinmadi: '+error.message}
 }
 async function verifyKey(){
  const key=keyInput.value.trim().replace(/^["']|["']$/g,'');
  if(!key){status.dataset.state='error';status.textContent='Avval API kalitini kiriting.';return false}
  if(key.length<10){status.dataset.state='error';status.textContent='Kalit juda qisqa. Google AI Studio bergan to‘liq API kalitini kiriting.';return false}
  if(busy){status.dataset.state='pending';status.textContent='API tekshiruvi davom etmoqda…';return false}
  busy=true;if(saveButton)saveButton.disabled=true;if(verifyButton)verifyButton.disabled=true;
  count.textContent='Tekshirilmoqda…';status.dataset.state='pending';status.textContent='⏳ Avval kalit va unga ruxsat berilgan modellar tekshirilmoqda…';
  let model='';
  try{
   if(!upsertDraft(key,modelInput.value||'gemini-2.5-flash'))throw Error('API kalitini brauzer xotirasiga saqlab bo‘lmadi.');
   const listController=new AbortController(),listTimeout=setTimeout(()=>listController.abort(),18000);
   let listRes,listData;
   try{
    listRes=await fetch('https://generativelanguage.googleapis.com/v1beta/models?pageSize=1000',{headers:{'x-goog-api-key':key},cache:'no-store',signal:listController.signal});
    listData=await listRes.json().catch(()=>({}));
   }finally{clearTimeout(listTimeout)}
   if(!listRes.ok)throw Error(listData.error?.message||('Google API HTTP '+listRes.status));
   const available=(listData.models||[]).filter(x=>(x.supportedGenerationMethods||[]).includes('generateContent')).map(x=>({id:(x.name||'').replace(/^models\//,''),label:x.displayName||x.name})).filter(x=>x.id);
   if(!available.length)throw Error('Bu kalit uchun generateContent model topilmadi. Google AI Studio da API kalit va loyiha ruxsatlarini tekshiring.');
   const preferred=['gemini-2.5-flash','gemini-2.0-flash','gemini-2.5-flash-lite','gemini-2.0-flash-lite'];
   model=preferred.find(id=>available.some(x=>x.id===id))||available.find(x=>/flash/i.test(x.id))?.id||available[0].id;
   const current=modelInput.value;
   if(available.some(x=>x.id===current))model=current;
   modelInput.replaceChildren();
   available.sort((x,y)=>x.id.localeCompare(y.id,'en',{numeric:true}));
   available.forEach(item=>{const option=document.createElement('option');option.value=item.id;option.textContent=item.label+' · '+item.id;modelInput.append(option)});
   modelInput.value=model;
   status.textContent='✓ Kalit qabul qilindi. Endi '+model+' modeli javobi tekshirilmoqda…';
   const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),30000);
   let res,data;
   try{
    res=await fetch('https://generativelanguage.googleapis.com/v1beta/models/'+encodeURIComponent(model)+':generateContent',{
     method:'POST',headers:{'Content-Type':'application/json','x-goog-api-key':key},
     body:JSON.stringify({contents:[{parts:[{text:'Reply with OK'}]}],generationConfig:{maxOutputTokens:8,temperature:0}}),
     cache:'no-store',signal:controller.signal
    });
    data=await res.json().catch(()=>({}));
   }finally{clearTimeout(timeout)}
   if(!res.ok)throw Error(data.error?.message||('Model HTTP '+res.status));
   const i=entries.findIndex(x=>x.type==='gemini'&&x.key===key);
   if(i>=0)entries[i]={...entries[i],model,lastStatus:'ok',lastError:'',lastChecked:new Date().toLocaleString('uz-UZ')};
   verifiedSignature=model+'|'+key;persist();count.textContent='API tayyor';status.dataset.state='success';status.textContent='✓ Muvaffaqiyatli! API kaliti va Gemini modeli ishlayapti · '+model;return true;
  }catch(error){
   const message=error.name==='AbortError'?'Google API javobi vaqtida kelmadi. Internetni tekshirib, birozdan so‘ng qayta urinib ko‘ring.':(error instanceof TypeError?'Google API ga brauzerdan ulanish amalga oshmadi. Internet/DNS yoki API kalitidagi HTTP referrer cheklovini tekshiring.':(error.message||String(error)));
   const i=entries.findIndex(x=>x.type==='gemini'&&x.key===key);
   if(i>=0)entries[i]={...entries[i],...(model?{model}:{}),lastStatus:'error',lastError:String(message).slice(0,220),lastChecked:new Date().toLocaleString('uz-UZ')};
   verifiedSignature='';persist();count.textContent='API xatosi';status.dataset.state='error';status.textContent='✕ Tekshiruv muvaffaqiyatsiz: '+message;return false;
  }finally{busy=false;if(saveButton)saveButton.disabled=false;if(verifyButton)verifyButton.disabled=false}
 }
 async function pasteFromClipboard(){
  try{
   if(!navigator.clipboard?.readText)throw Error('Clipboard ruxsati mavjud emas');
   const value=(await navigator.clipboard.readText()).trim();if(!value)throw Error('Bufer bo‘sh');
   keyInput.value=value;keyInput.dispatchEvent(new Event('input',{bubbles:true}));
   status.textContent='Kalit joylandi va saqlanmoqda…';upsertDraft(value,modelInput.value);
   await loadAvailableModels();await verifyKey();
  }catch(error){status.textContent='Buferdan olish imkoni bo‘lmadi. Kalitni maydonga qo‘lda joylang. '+error.message}
 }
 pasteButton?.addEventListener('click',pasteFromClipboard);
 verifyButton?.addEventListener('click',async event=>{event.preventDefault();event.stopPropagation();clearTimeout(saveTimer);clearTimeout(verifyTimer);const key=keyInput.value.trim().replace(/^[\\"']|[\\"']$/g,'');if(!key){status.dataset.state='error';status.textContent='Avval API kalitini kiriting.';keyInput.focus();return}keyInput.value=key;verifyButton.disabled=true;verifyButton.textContent='Tekshirilmoqda…';try{await verifyKey()}catch(error){status.dataset.state='error';status.textContent='Tekshirishda kutilmagan xato: '+(error.message||String(error));count.textContent='API tekshirilmadi'}finally{verifyButton.disabled=false;verifyButton.textContent='Qayta tekshirish'}});
 keyInput.addEventListener('input',()=>{
  verifiedSignature='';clearTimeout(saveTimer);clearTimeout(verifyTimer);
  const key=keyInput.value.trim();if(!key)return;
  status.textContent='Kalit avtomatik saqlanmoqda…';
  saveTimer=setTimeout(()=>upsertDraft(key,modelInput.value),250);
  verifyTimer=setTimeout(async()=>{upsertDraft(key,modelInput.value);await verifyKey()},900);
 });
 modelInput.addEventListener('change',()=>{
  verifiedSignature='';const key=keyInput.value.trim();if(!key)return;
  upsertDraft(key,modelInput.value);clearTimeout(verifyTimer);verifyTimer=setTimeout(verifyKey,500);
 });
 // Never allow native form navigation/reload.
 form.addEventListener('submit',event=>{event.preventDefault();event.stopPropagation();return false});
 if(saveButton){
  saveButton.type='button';
  saveButton.addEventListener('click',async event=>{
   event.preventDefault();event.stopPropagation();clearTimeout(saveTimer);clearTimeout(verifyTimer);
   const key=keyInput.value.trim().replace(/^["']|["']$/g,'');
   if(!key){status.textContent='Avval API kalitini kiriting yoki buferdan joylang.';keyInput.focus();return}
   keyInput.value=key;
   if(!upsertDraft(key,modelInput.value))return;
   status.textContent='✓ Kalit qurilma xotirasiga saqlandi. Endi ulanish tekshirilmoqda…';
   await verifyKey();
  });
 }
 document.querySelector('[data-view-target="profile"]')?.addEventListener('click',()=>{
  entries=read();const x=entries.find(p=>p.type==='gemini'&&p.key&&p.lastStatus==='ok')||entries.find(p=>p.type==='gemini'&&p.key);
  if(x){keyInput.value=x.key;modelInput.value=x.model||modelInput.value;count.textContent=x.lastStatus==='ok'?'API tayyor':'API saqlandi';status.textContent=x.lastStatus==='ok'?'Saqlangan API tekshiruvdan o‘tgan · '+x.model:(x.lastError?'Kalit saqlangan, tekshiruv xatosi: '+x.lastError:'Saqlangan API kaliti yuklandi.')}
 });
 window.updateGeminiCount=()=>{const n=read().filter(x=>x.type==='gemini'&&x.key).length;count.textContent=n?'API saqlandi · '+n+' ta':'API ulanmagan'};
 window.refreshProfileApis=()=>{};
 window.updateGeminiCount();
})(); 
// Built-in local self-check, safe auto-repair, and feature creation shortcut (Gemini direct).
(()=>{
 const $id=id=>document.getElementById(id);
 const status=$id('localHealthStatus'),report=$id('localHealthReport'),badge=$id('localHealthBadge');
 if(!$id('localDiagnose'))return;
 const check=()=>{
  const tests=[];
  const add=(name,ok,detail)=>tests.push({name,ok:Boolean(ok),detail:String(detail||'')});
  const toggleCount=document.querySelectorAll('#menuToggle').length;
  add('Asosiy interfeys',!!$id('studioV2')&&!!$id('codeEditor'),'AI Studio va kod muharriri');
  add('Hamburger menyu',toggleCount===1&&!!$id('appDrawer')&&!!$id('drawerScrim'),'Menyu ID soni: '+toggleCount+' · drawer va fon qatlami');
  add('Menyu boshqaruvi',typeof window.setDevStudioDrawer==='function','Menyuni ochish/yopish boshqaruvi');
  add('Sahifa navigatsiyasi',typeof window.showDevStudioPage==='function','AI Studio, Emulyator va Profil sahifalari');
  add('AI moduli',typeof sendAI==='function'&&!!$id('aiPrompt')&&!!$id('aiSend'),'AI yuborish tugmasi va kiritish maydoni');
  let profiles=[],storageReadable=true;
  try{for(const store of [localStorage,sessionStorage]){const parsed=JSON.parse(store.getItem('devstudio-api-profiles')||'[]');if(Array.isArray(parsed))profiles.push(...parsed)}}catch{storageReadable=false}
  const saved=profiles.filter(p=>p.type==='gemini'&&p.key);
  add('Brauzer xotirasi',storageReadable,'API profili xotiradan o‘qilishi');
  add('Gemini API kaliti',saved.length>0,'Saqlangan kalitlar: '+saved.length+' · API haqiqiy ishlashi alohida tekshiriladi');
  add('API tekshirish boshqaruvi',!!$id('profileApiStatus')&&!!$id('profileApiVerify'),'Holat xabari va tekshirish tugmasi');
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
   const toggles=[...document.querySelectorAll('#menuToggle')],toggle=document.querySelector('#studioV2 #menuToggle')||toggles[0];
   toggles.forEach(item=>{if(item!==toggle)item.remove()});
   if(typeof window.setDevStudioDrawer==='function')window.setDevStudioDrawer(false);
   else if(toggle){toggle.setAttribute('aria-expanded','false');$id('appDrawer')?.classList.remove('open');if($id('drawerScrim'))$id('drawerScrim').hidden=true}
   if(toggle)fixes.push('Menyu holati tiklandi; takroriy tugmalar olib tashlandi')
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

// Multi-provider encrypted API key vault UI.
(()=>{
 const root=document.getElementById('multiProviderVault');if(!root)return;
 const $=id=>document.getElementById(id),provider=$('vaultProvider'),model=$('vaultModel'),key=$('vaultKey'),status=$('vaultStatus'),counts=$('vaultProviderCounts'),list=$('vaultKeysList');
  const base=()=>((window.DEVSTUDIO_BACKEND_URL||localStorage.getItem('devstudio-backend-url')||'https://devstudio-access-code.onrender.com').trim().replace(/\/+$/,''));
  let deviceTokenPromise=null;
  async function deviceToken(){let token=localStorage.getItem('devstudio-device-token')||'';if(token)return token;if(!deviceTokenPromise)deviceTokenPromise=(async()=>{const id=crypto.randomUUID();const response=await fetch(base()+'/api/device-token',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({deviceId:id}),cache:'no-store'});const data=await response.json().catch(()=>({}));if(!response.ok||!data.token)throw Error(data.error||'Qurilma tokenini olish imkoni bo‘lmadi. Backend hali joylanmagan bo‘lishi mumkin.');localStorage.setItem('devstudio-device-token',data.token);return data.token})().finally(()=>{deviceTokenPromise=null});return deviceTokenPromise}
  const request=async(path,options={})=>{const token=await deviceToken();const response=await fetch(base()+path,{...options,headers:{'Content-Type':'application/json','Authorization':'Bearer '+token,...(options.headers||{})},cache:'no-store'});const data=await response.json().catch(()=>({}));if(!response.ok)throw Error(data.error||('HTTP '+response.status));return data};
 const label=name=>({gemini:'Gemini',groq:'Groq',openrouter:'OpenRouter',openai:'OpenAI',anthropic:'Anthropic',deepseek:'DeepSeek',mistral:'Mistral',xai:'xAI / Grok',together:'Together AI',fireworks:'Fireworks AI',cerebras:'Cerebras',sambanova:'SambaNova',perplexity:'Perplexity',huggingface:'Hugging Face',siliconflow:'SiliconFlow',nvidia:'NVIDIA NIM'}[name]||name);
 const makeButton=(text,cls,fn)=>{const b=document.createElement('button');b.type='button';b.className=cls;b.textContent=text;b.addEventListener('click',fn);return b};
 async function load(){
  status.textContent='Shifrlangan API kalitlari yuklanmoqda…';
  const data=await request('/api/user-keys');counts.replaceChildren();list.replaceChildren();
  for(const p of data.providers||[]){const item=document.createElement('div');item.className='vault-provider-count';const name=document.createElement('b');name.textContent=p.label;const total=document.createElement('span');total.textContent=p.count+'/'+p.limit;item.append(name,total);counts.append(item)}
  const storedCount=(data.keys||[]).length;if(storedCount){const health=$('backendHealth'),badge=$('aiBadge'),connection=$('connectionLabel');if(health)health.textContent='Cloud AI · '+storedCount+' ta';if(badge)badge.textContent='CLOUD AI · '+storedCount+' API';if(connection)connection.textContent='Cloud AI · '+storedCount+' ta'}
  for(const item of data.keys||[]){
   const row=document.createElement('div');row.className='vault-key-row';
   const info=document.createElement('div');info.className='vault-key-info';
   const name=document.createElement('b');name.textContent=label(item.provider)+' · •••• '+item.last4;
   const meta=document.createElement('span');meta.textContent=(item.model||'Standart model')+' · '+(item.requestCount||0)+' ta so‘rov · '+(item.lastStatus==='ok'?'Ishlayapti':item.lastStatus==='error'?'Xatolik':'Tekshirilmagan')+(item.lastError?' · '+item.lastError:'');
   info.append(name,meta);row.append(info);
   const actions=document.createElement('div');actions.className='vault-key-actions';
   actions.append(makeButton('Tekshirish','secondary',async()=>{try{status.textContent=label(item.provider)+' kaliti tekshirilmoqda…';const r=await request('/api/user-keys/test',{method:'POST',body:JSON.stringify({id:item.id,provider:item.provider})});status.textContent='✓ '+label(item.provider)+': '+r.message;await load()}catch(e){status.textContent='✕ '+label(item.provider)+': '+e.message;load().catch(()=>{})}}));
   actions.append(makeButton('O‘chirish','secondary',async()=>{if(!confirm(label(item.provider)+' API kalitini o‘chirasizmi?'))return;try{await request('/api/user-keys?id='+encodeURIComponent(item.id),{method:'DELETE'});status.textContent='Kalit o‘chirildi.';await load()}catch(e){status.textContent='O‘chirish xatosi: '+e.message}}));
   row.append(actions);list.append(row);
  }
  status.textContent=(data.keys||[]).length+' ta kalit backendda shifrlangan. Limit: har provayderga 20 ta, jami 300 ta.';
 }
 async function detectCurrentModel(secret=key.value.trim()){
  if(!secret)throw Error('Avval API kalitini kiriting.');
  status.textContent=label(provider.value)+' uchun mavjud model aniqlanmoqda…';
  const r=await request('/api/user-keys/test',{method:'POST',body:JSON.stringify({provider:provider.value,key:secret,model:model.value.trim()})});
  const models=Array.isArray(r.models)?r.models:[];let picker=document.getElementById('vaultModelChoices');if(!picker){picker=document.createElement('datalist');picker.id='vaultModelChoices';model.setAttribute('list',picker.id);model.insertAdjacentElement('afterend',picker)}picker.replaceChildren();for(const name of models){const option=document.createElement('option');option.value=name;picker.append(option)}
  if(!model.value&&models.length)model.value=models[0];if(models.length)model.placeholder=models.length+' ta model topildi';return r;
 }
 async function testCurrent(){
  const secret=key.value.trim();if(!secret){status.textContent='Avval API kalitini kiriting.';key.focus();return}
  try{const r=await detectCurrentModel(secret);status.textContent='✓ '+label(provider.value)+' kaliti ishlayapti. Tanlangan model: '+(model.value||'provayder standart modeli')+'. Model nomini xohlasangiz qo‘lda o‘zgartiring.';}
  catch(e){status.textContent='✕ Tekshiruv/model aniqlash xatosi: '+e.message}
 }
 async function saveCurrent(){
  const secret=key.value.trim();if(!secret){status.textContent='Avval API kalitini kiriting.';key.focus();return}
  const button=$('vaultSaveKey');button.disabled=true;status.textContent=label(provider.value)+' modeli aniqlanmoqda…';
  try{
   let selected=model.value.trim();
   if(!selected){const detected=await detectCurrentModel(secret);selected=detected.model||'';}
   const r=await request('/api/user-keys',{method:'POST',body:JSON.stringify({provider:provider.value,key:secret,model:selected,label:label(provider.value)})});
   key.value='';status.textContent='✓ '+label(provider.value)+' kaliti saqlandi · model: '+(r.model||selected||'provayder standarti')+' · •••• '+r.last4;await load()
  }
  catch(e){status.textContent='Saqlash/model aniqlash xatosi: '+e.message}
  finally{button.disabled=false}
 }
 $('vaultSaveKey').addEventListener('click',saveCurrent);$('vaultTestKey').addEventListener('click',testCurrent);$('vaultRefresh').addEventListener('click',()=>load().catch(e=>status.textContent='Ro‘yxat yuklanmadi: '+e.message));
 load().catch(e=>status.textContent='Backend bilan aloqa yo‘q: '+e.message);
})();;
