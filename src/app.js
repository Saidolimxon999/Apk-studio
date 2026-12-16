const $=s=>document.querySelector(s);
const files={html:`<!doctype html>
<html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Mening loyiham</title></head>
<body><main><h1>Salom, DevStudio AI!</h1><p>Bu sizning birinchi jonli preview sahifangiz.</p><button onclick="document.querySelector('p').textContent='Tugma ishladi!'">Sinab ko‘rish</button></main></body></html>`,
css:`body{font-family:Arial,sans-serif;background:#f3f7ff;color:#15223b;padding:35px}main{max-width:650px;margin:10vh auto;padding:35px;background:white;border-radius:20px;box-shadow:0 15px 45px #243b6420}h1{color:#4268d8}button{background:#4268d8;color:white;border:0;padding:12px 18px;border-radius:9px}`,
js:`// JavaScript kodingizni shu yerga yozing\nconsole.log("DevStudio AI tayyor!");`};
let active='html';
const editor=$('#codeEditor');
function setEditor(){editor.value=files[active];document.querySelectorAll('.file-tab').forEach(b=>b.classList.toggle('selected',b.dataset.file===active));updateLines()}
function updateLines(){ $('#lineCount').textContent=editor.value.split('\\n').length+' qator';}
function save(){files[active]=editor.value;$('#saveState').textContent='● Saqlangan';localStorage.setItem('devstudio-files',JSON.stringify(files));updateLines()}
function preview(){save();const safeJs=files.js;const html=files.html.replace('</head>',`<style>${files.css}</style></head>`).replace('</body>',`<script>${safeJs}</script></body>`);$('#preview').srcdoc=html}
const stored=localStorage.getItem('devstudio-files');if(stored){try{Object.assign(files,JSON.parse(stored))}catch{}}
document.querySelectorAll('.file-tab').forEach(b=>b.addEventListener('click',()=>{save();active=b.dataset.file;setEditor()}));
editor.addEventListener('input',()=>{$('#saveState').textContent='● Saqlanmoqda…';updateLines();clearTimeout(window.saveTimer);window.saveTimer=setTimeout(save,450)});
$('#runPreview').onclick=preview;$('#refreshPreview').onclick=preview;$('#openEditor').onclick=()=>editor.focus();$('#sampleProject').onclick=()=>{active='html';setEditor();preview()};
$('#newProject').onclick=()=>{if(confirm('Joriy namunaviy kodni yangi loyiha bilan almashtiraymi?')){files.html='<!doctype html>\\n<html><head><meta charset="utf-8"></head><body>\\n<h1>Yangi loyiha</h1>\\n</body></html>';files.css='';files.js='';active='html';setEditor();preview()}};
$('#importBtn').onclick=()=>$('#fileInput').click();
$('#fileInput').onchange=async e=>{const f=e.target.files[0];if(!f)return;const t=await f.text();const ext=f.name.split('.').pop().toLowerCase();active=ext==='css'?'css':ext==='js'?'js':'html';files[active]=t;setEditor();preview();e.target.value=''};
const modal=$('#settingsModal'),urlInput=$('#backendUrl'),feedback=$('#settingsFeedback');
function openSettings(){urlInput.value=localStorage.getItem('devstudio-backend-url')||'';$('#accessCode').value=sessionStorage.getItem('devstudio-access-code')||'';feedback.textContent='API kaliti brauzerga kiritilmaydi. Server URL manzilini kiriting.';modal.hidden=false}
function closeSettings(){modal.hidden=true}
$('#openSettings').onclick=openSettings;$('#healthSettings').onclick=openSettings;$('#closeSettings').onclick=closeSettings;modal.addEventListener('click',e=>{if(e.target===modal)closeSettings()});
$('#saveBackend').onclick=()=>{const u=urlInput.value.trim();if(u&&!/^https:\\/\\//i.test(u)){feedback.textContent='Xatolik: HTTPS manzil kiriting.';return}if(u)localStorage.setItem('devstudio-backend-url',u);else localStorage.removeItem('devstudio-backend-url');const access=$('#accessCode').value.trim();if(access)sessionStorage.setItem('devstudio-access-code',access);else sessionStorage.removeItem('devstudio-access-code');updateBackendStatus();feedback.textContent=u?'Backend manzili saqlandi. Endi ulanishni tekshiring.':'Backend manzili tozalandi.'};
function updateBackendStatus(){const connected=!!localStorage.getItem('devstudio-backend-url');$('#backendHealth').textContent=connected?'Manzil kiritilgan':'Ulanmagan';$('#aiBadge').textContent=connected?'ENDPOINT SOZLANGAN':'BACKEND KERAK';$('#connectionLabel').textContent=connected?'Backend manzili kiritilgan':'Frontend tayyor'}
async function testBackend(){const u=urlInput.value.trim();if(!u){feedback.textContent='Avval backend URL manzilini kiriting.';return}feedback.textContent='Tekshirilmoqda…';try{const r=await fetch(u,{method:'OPTIONS'});feedback.textContent=r.ok||r.status===204?'Server javob berdi. AI endpointni POST bilan ham tekshiring.':'Server javobi: HTTP '+r.status+' (CORS sozlamasini tekshiring).'}catch(e){feedback.textContent='Ulanib bo‘lmadi. URL, server va CORS sozlamalarini tekshiring.'}}
$('#testBackend').onclick=testBackend;
function addMessage(text,role){const el=document.createElement('div');el.className='chat-message '+role;el.textContent=text;$('#aiMessages').appendChild(el);$('#aiMessages').scrollTop=$('#aiMessages').scrollHeight}
async function sendAI(){const prompt=$('#aiPrompt').value.trim();if(!prompt)return;const endpoint=localStorage.getItem('devstudio-backend-url');if(!endpoint){addMessage(prompt,'user');addMessage('AI hali ulanmagan. AI sozlamalariga backend URL kiriting. API kalitini bu sahifaga yoki GitHub kodiga joylamang.','assistant');$('#aiPrompt').value='';return}
addMessage(prompt,'user');$('#aiPrompt').value='';$('#aiSend').disabled=true;$('#aiNote').textContent='AI javob tayyorlamoqda…';
try{const r=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+(sessionStorage.getItem('devstudio-access-code')||'')},body:JSON.stringify({message:prompt,language:$('#language').value,project:{html:files.html,css:files.css,js:files.js}})});const data=await r.json();if(!r.ok)throw new Error(data.error||'HTTP '+r.status);const answer=data.reply||data.output_text||'Server javobi bo‘sh.';addMessage(answer,'assistant');$('#aiNote').textContent='Javob olindi. Kodni o‘zgartirishdan oldin natijani tekshiring.'}catch(e){addMessage('Ulanish xatosi: '+e.message,'assistant');$('#aiNote').textContent='Backend yoki CORS sozlamalarini tekshiring.'}finally{$('#aiSend').disabled=false}}
$('#aiSend').onclick=sendAI;$('#aiPrompt').addEventListener('keydown',e=>{if(e.key==='Enter')sendAI()});
document.querySelectorAll('.nav-item[data-panel]').forEach(b=>b.onclick=()=>{document.querySelectorAll('.nav-item[data-panel]').forEach(x=>x.classList.remove('active'));b.classList.add('active');if(b.dataset.panel==='workspace')$('#workspace').scrollIntoView({behavior:'smooth'});else{addMessage(b.textContent.trim()+' bo‘limi keyingi versiyada to‘liq faollashtiriladi.','assistant');document.querySelector('.ai-panel').scrollIntoView({behavior:'smooth'})}});
setEditor();preview();updateBackendStatus();
