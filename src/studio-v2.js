/* DevStudio AI v2: simplified three-page workspace. */
(() => {
 'use strict';
 const $=s=>document.querySelector(s), main=$('.main');
 if(!main||$('#studioV2'))return;
 const shell=document.createElement('section');
 shell.id='studioV2';shell.className='studio-v2';
 shell.innerHTML=
 '<header class="studio-v2-header glass">'+
 '<a class="studio-v2-brand" href="#"><span class="brand-mark">DS</span><span>DevStudio <b>AI</b><small>ONE WORKSPACE · 30 SPECIALISTS</small></span></a>'+
 '<nav class="studio-v2-nav" aria-label="Asosiy sahifalar">'+
 '<button class="studio-v2-tab active" data-page="ai">✦ <span>AI Studio</span></button>'+
 '<button class="studio-v2-tab" data-page="emulator">▣ <span>Emulyator</span></button>'+
 '<button class="studio-v2-tab" data-page="profile">◉ <span>Profil</span></button></nav>'+
 '<span class="studio-v2-status"><i></i><span id="studioV2Status">Tayyor</span></span></header>'+
 '<section class="studio-v2-page active" data-page-view="ai">'+
 '<div class="studio-v2-hero glass"><div><span class="eyebrow">BIRTA SO‘ROV · KO‘P MUTAXASSIS</span><h1>G‘oyangizni yozing. <em>AI bajarsin.</em></h1><p>Kod, ilova, o‘yin, rasm, video, 2D/3D animatsiya yoki loyiha tekshiruvi — vazifani oddiy tilda yozing.</p></div><div class="studio-v2-orb">✦</div></div>'+
 '<div class="studio-v2-quick"><button data-prompt="Ilovam uchun kod yoz, tekshir va xatolarini tuzat.">⌘ Kod yozish</button><button data-prompt="Yuqori sifatli 3D o‘yin konsepsiyasi, mexanikasi va prototipini yarat.">🎮 O‘yin yaratish</button><button data-prompt="Rasm konsepsiyasi va vizual assetlar yarat.">▧ Rasm yaratish</button><button data-prompt="Video ssenariy, storyboard va montaj rejasini yarat.">▶ Video yaratish</button><button data-prompt="2D va 3D animatsiya sahnalari va harakatlarini yarat.">✧ Animatsiya</button><button data-prompt="Loyihamdagi kod, rasm va video materiallarini tekshir.">⌕ Tekshirish</button></div>'+
 '<div id="studioV2AiMount" class="studio-v2-content"></div>'+
 '<div class="studio-v2-agent-wrap glass"><div class="studio-v2-section-head"><div><span class="eyebrow">AI ORCHESTRATOR</span><h2>30 ta mutaxassis</h2></div><span class="studio-v2-chip">Bitta boshqaruv oynasi</span></div><p class="muted">Bosh agent vazifaga mos rollarni tanlaydi. Amallar backend va ulangan modellarning imkoniyatlariga bog‘liq.</p><div class="agent-grid studio-v2-agent-grid" id="studioV2AgentGrid"></div></div>'+
 '<p class="studio-v2-disclaimer">Rasm/video generatsiyasi va multimodal tahlil uchun mos model/API; video render va og‘ir 3D buildlar uchun server/GPU kerak bo‘lishi mumkin. Interfeysning o‘zi bu xizmatlarni avtomatik ta’minlamaydi.</p></section>'+
 '<section class="studio-v2-page" data-page-view="emulator"><div class="studio-v2-page-title"><span class="eyebrow">PREVIEW · TEST · EXPORT</span><h1>Emulyator</h1><p>Ilovani tekshiring, telefon/kompyuter o‘lchamida ko‘ring va build faylini oling.</p></div><div id="studioV2EditorMount"></div><div id="studioV2SimulatorMount"></div><div id="studioV2GameMount"></div><div class="studio-v2-note">Brauzer preview va responsive simulyator haqiqiy Android/Windows emulyatori emas. Haqiqiy qurilma emulyatsiyasi uchun cloud runner yoki qurilma laboratoriyasi kerak.</div></section>'+
 '<section class="studio-v2-page" data-page-view="profile"><div class="studio-v2-page-title"><span class="eyebrow">ACCOUNT · HISTORY · SETTINGS</span><h1>Profil va boshqaruv</h1><p>Loyihalar, topshiriqlar tarixi, API provayderlar va sozlamalar.</p></div><div class="studio-v2-profile-grid"><article class="studio-v2-profile-card glass"><span class="studio-v2-profile-icon">DS</span><h2>DevStudio AI</h2><p>Shaxsiy ish maydoni</p><button class="secondary" id="studioV2OpenSettings">⚙ AI sozlamalari</button><button class="secondary" id="studioV2OpenKeys">⌁ API provayderlar</button><button class="secondary" id="studioV2Install">⇩ Ilovani o‘rnatish</button></article><article class="studio-v2-profile-card glass"><div class="studio-v2-section-head"><div><span class="eyebrow">LOCAL HISTORY</span><h2>Topshiriqlar tarixi</h2></div><button class="secondary" id="studioV2ClearHistory">Tozalash</button></div><div id="studioV2History" class="studio-v2-history"><p class="muted">Hozircha tarix yo‘q.</p></div></article></div><div id="studioV2KeysMount"></div><div id="studioV2GithubMount"></div></section>';
 main.prepend(shell);
 function move(selector,target){const el=$(selector);if(!el||!target)return;target.appendChild(el);el.hidden=false;el.classList.remove('view-section');el.removeAttribute('data-view');}
 move('.welcome',$('#studioV2AiMount'));
 move('.bottom-grid .ai-panel',$('#studioV2AiMount'));
 move('.agents-panel',$('#studioV2AiMount'));
 move('#workspace',$('#studioV2EditorMount'));
 move('.simulator-panel',$('#studioV2SimulatorMount'));
 move('.game-studio',$('#studioV2GameMount'));
 move('.stats',$('#studioV2KeysMount'));
 move('.api-keys-panel',$('#studioV2KeysMount'));
 move('.repo-health-panel',$('#studioV2GithubMount'));
 move('.health-panel',$('#studioV2GithubMount'));
 $('.sidebar')?.setAttribute('hidden','');$('.topbar')?.setAttribute('hidden','');
 $('.bottom-nav')?.setAttribute('hidden','');$('footer')?.setAttribute('hidden','');
 $('.app-shell')?.classList.add('studio-v2-app-shell');
 $('.bottom-grid')?.remove();
 function showPage(name){
  shell.querySelectorAll('[data-page-view]').forEach(el=>el.classList.toggle('active',el.dataset.pageView===name));
  shell.querySelectorAll('.studio-v2-tab').forEach(el=>{const active=el.dataset.page===name;el.classList.toggle('active',active);el.setAttribute('aria-current',active?'page':'false')});
  try{sessionStorage.setItem('devstudio-v2-page',name)}catch{}
  window.scrollTo({top:0,behavior:'smooth'});
  if(name==='profile')renderHistory();
 }
 shell.querySelectorAll('.studio-v2-tab').forEach(b=>b.addEventListener('click',()=>showPage(b.dataset.page)));
 shell.querySelectorAll('[data-prompt]').forEach(b=>b.addEventListener('click',()=>{const input=$('#aiPrompt');if(input){input.value=b.dataset.prompt;showPage('ai');input.focus()}}));
 $('#studioV2OpenSettings').addEventListener('click',()=>$('#openSettings')?.click());
 $('#studioV2OpenKeys').addEventListener('click',()=>showPage('profile'));
 $('#studioV2Install').addEventListener('click',()=>$('#installAppBtn')?.click());
 const roles=['Rejalashtiruvchi','Arxitektor','UI dizayner','UX mutaxassisi','Frontend dasturchi','Backend dasturchi','Mobil ilova','Desktop ilova','API mutaxassisi','Ma’lumotlar bazasi','Kod tekshiruvchi','Xato topuvchi','Xavfsizlik tahlilchisi','QA testchi','Tezlik optimizatori','O‘yin dizayneri','O‘yin dasturchisi','Level dizayner','3D model va sahna','Shader mutaxassisi','Rasm generatsiyasi','Rasm tahlili','Video ssenariy','Video montaj','2D animatsiya','3D animatsiya','Motion grafika','Ovoz va nutq','Hujjat va tarjima','Build va release'];
 const grid=$('#studioV2AgentGrid');
 roles.forEach((name,i)=>{const el=document.createElement('div');el.className='agent-chip studio-v2-role';el.innerHTML='<i></i><span></span><small>Mutaxassis '+(i+1)+'</small>';el.querySelector('span').textContent=name;grid.append(el)});
 const historyKey='devstudio-v2-history';
 function readHistory(){try{return JSON.parse(localStorage.getItem(historyKey)||'[]')}catch{return []}}
 function renderHistory(){const host=$('#studioV2History');host.replaceChildren();const items=readHistory();if(!items.length){const p=document.createElement('p');p.className='muted';p.textContent='Hozircha tarix yo‘q.';host.append(p);return;}items.forEach(item=>{const b=document.createElement('button');b.className='studio-v2-history-item';const s=document.createElement('span');s.textContent=item.text;const t=document.createElement('small');t.textContent=new Date(item.at).toLocaleString();b.append(s,t);b.addEventListener('click',()=>{const input=$('#aiPrompt');if(input){input.value=item.text;showPage('ai');input.focus()}});host.append(b)})}
 function remember(value){const text=String(value||'').trim();if(!text)return;const items=readHistory();items.unshift({text:text.slice(0,1000),at:Date.now()});localStorage.setItem(historyKey,JSON.stringify(items.slice(0,60)))}
 document.addEventListener('click',e=>{if(e.target.closest('#aiSend'))remember($('#aiPrompt')?.value)},true);
 document.addEventListener('keydown',e=>{if(e.target?.id==='aiPrompt'&&e.key==='Enter')remember(e.target.value)},true);
 $('#studioV2ClearHistory').addEventListener('click',()=>{if(confirm('Topshiriqlar tarixi tozalansinmi?')){localStorage.removeItem(historyKey);renderHistory()}});
 const media=document.createElement('input');media.type='file';media.multiple=true;media.accept='image/*,video/*,.pdf,.txt,.md,.js,.ts,.py,.html,.css,.json';media.hidden=true;document.body.append(media);
 const aiInput=$('.ai-input');let attachments=[];
 if(aiInput){const attach=document.createElement('button');attach.type='button';attach.className='voice-btn studio-v2-attach';attach.textContent='＋';attach.title='Rasm, video yoki fayl biriktirish';aiInput.insertBefore(attach,aiInput.firstChild);attach.addEventListener('click',()=>media.click());const list=document.createElement('div');list.id='studioV2Attachments';list.className='studio-v2-attachments';aiInput.insertAdjacentElement('afterend',list);
 media.addEventListener('change',async()=>{attachments=[];list.replaceChildren();let total=0;for(const file of [...media.files].slice(0,4)){if(file.size>8*1024*1024||total+file.size>12*1024*1024){const warn=document.createElement('small');warn.textContent=file.name+' — hajm limiti sabab qo‘shilmadi.';list.append(warn);continue;}const dataUrl=await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=reject;reader.readAsDataURL(file)});attachments.push({name:file.name,type:file.type||'application/octet-stream',size:file.size,dataUrl});total+=file.size;const tag=document.createElement('span');tag.textContent=file.name;list.append(tag)}media.value='';window.__devstudioAttachments=attachments;if(attachments.length)$('#aiNote').textContent='Fayllar biriktirildi. Tahlil backend va modelning fayl/rasm/video qo‘llashiga bog‘liq.'})}
 const originalFetch=window.fetch.bind(window);
 window.fetch=(resource,options={})=>{const url=typeof resource==='string'?resource:(resource?.url||'');if(options&&typeof options.body==='string'&&/\/api\/chat(?:\?|$)/.test(url)){try{const body=JSON.parse(options.body);body.agent_count=30;body.capabilities=['code','code_review','debug','image_analysis','image_generation','video_analysis','video_storyboard','video_editing','animation_2d','animation_3d','motion_graphics','game_design','game_development','3d_assets','voice','testing','security','performance','documentation','build'];if(window.__devstudioAttachments?.length)body.attachments=window.__devstudioAttachments;options={...options,body:JSON.stringify(body)}}catch{}}return originalFetch(resource,options)};
 const endpoint=localStorage.getItem('devstudio-backend-url');$('#studioV2Status').textContent=endpoint?'Backend manzili sozlangan':'Backend ulanmagan';
 try{showPage(sessionStorage.getItem('devstudio-v2-page')||'ai')}catch{showPage('ai')}
})();