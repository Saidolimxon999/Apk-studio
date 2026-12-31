/* DevStudio AI v2: simplified three-page workspace. */
(() => {
 'use strict';
 const $=s=>document.querySelector(s), main=$('.main');
 if(!main||$('#studioV2'))return;
 const shell=document.createElement('section');
 shell.id='studioV2';shell.className='studio-v2';
 shell.innerHTML=
 '<header class="studio-v2-header glass">'+
 '</header>'+
 '<section class="studio-v2-page active" data-page-view="ai">'+
 '<div class="studio-v2-chat-heading"><h1>Nima yaratamiz?</h1></div>'+
 '<div id="studioV2AiMount" class="studio-v2-content"></div></section>'+
 '<section class="studio-v2-page" data-page-view="emulator"><div class="studio-v2-page-title"><span class="eyebrow">PREVIEW · TEST · EXPORT</span><h1>Emulyator</h1><p>Yaratilgan loyihani ishga tushiring, tekshiring va yuklab oling.</p></div><div id="studioV2EditorMount"></div><div id="studioV2SimulatorMount"></div><div class="studio-v2-note">Bu sahifadagi preview brauzer simulyatori; haqiqiy Android/Windows emulyatori alohida build muhiti talab qiladi.</div></section>'+
 '<section class="studio-v2-page" data-page-view="profile"><div class="studio-v2-page-title"><span class="eyebrow">PROFIL</span><h1>Sozlamalar va tarix</h1></div><div class="studio-v2-profile-grid"><article id="studioV2ProfileCard" class="studio-v2-profile-card glass"><span class="studio-v2-profile-icon">DS</span><h2>DevStudio AI</h2><p>Shaxsiy ish maydoni</p><button class="secondary" id="studioV2OpenSettings">AI sozlamalari</button><button class="secondary" id="studioV2OpenKeys">API provayderlar</button></article><article class="studio-v2-profile-card glass"><div class="studio-v2-section-head"><div><span class="eyebrow">TARIX</span><h2>Topshiriqlar</h2></div><button class="secondary" id="studioV2ClearHistory">Tozalash</button></div><div id="studioV2History" class="studio-v2-history"><p class="muted">Hozircha tarix yo‘q.</p></div></article></div><div id="studioV2KeysMount"></div></section>';
 main.prepend(shell);
 // Particle title: gather slowly, hold for two seconds, then disperse.
 const particleHeading=shell.querySelector('.studio-v2-chat-heading h1');
 if(particleHeading&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
  const host=particleHeading.parentElement,canvas=document.createElement('canvas');
  canvas.className='studio-v2-title-particles';canvas.setAttribute('aria-hidden','true');host.append(canvas);
  particleHeading.classList.add('particles-title-pending');
  const ctx=canvas.getContext('2d'),sample=document.createElement('canvas'),sctx=sample.getContext('2d');
  let particles=[],raf=0,resizeTimer=0,started=performance.now(),finished=false;
  const build=()=>{
   const box=host.getBoundingClientRect(),w=Math.max(280,Math.round(box.width)),h=Math.max(100,Math.round(box.height)),dpr=Math.min(window.devicePixelRatio||1,2);
   canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);canvas.style.width=w+'px';canvas.style.height=h+'px';
   sample.width=w;sample.height=h;sctx.clearRect(0,0,w,h);
   const style=getComputedStyle(particleHeading);sctx.font=style.font;sctx.textAlign='center';sctx.textBaseline='middle';sctx.fillStyle='#fff';sctx.fillText(particleHeading.textContent,w/2,h/2,w-24);
   const data=sctx.getImageData(0,0,w,h).data,targets=[];
   for(let y=0;y<h;y+=2)for(let x=0;x<w;x+=2)if(data[(y*w+x)*4+3]>110)targets.push({x,y});
   particles=targets.map(p=>({sx:Math.random()*w,sy:Math.random()*h,tx:p.x,ty:p.y,delay:Math.random()*.28,size:.7+Math.random()*.55,phase:Math.random()*6.28}));
   ctx.setTransform(dpr,0,0,dpr,0,0);started=performance.now();finished=false;
  };
  build();
  const gather=2.2,hold=2,disperse=1.05;
  const draw=now=>{
   if(finished||!canvas.isConnected)return;
   const elapsed=(now-started)/1000,w=canvas.width/Math.min(window.devicePixelRatio||1,2),h=canvas.height/Math.min(window.devicePixelRatio||1,2);
   const fade=elapsed<gather+hold?1:Math.max(0,1-(elapsed-gather-hold)/disperse);
   ctx.clearRect(0,0,w,h);
   for(const p of particles){
    const t=Math.max(0,Math.min(1,(elapsed-p.delay)/gather)),ease=t*t*(3-2*t);
    const drift=elapsed<gather?Math.sin(elapsed*1.5+p.phase)*(1-t)*2:0;
    const spread=elapsed>gather+hold?(elapsed-gather-hold)*22:0,angle=p.phase+elapsed*.45;
    const x=p.sx+(p.tx-p.sx)*ease+drift+Math.cos(angle)*spread,y=p.sy+(p.ty-p.sy)*ease+Math.cos(elapsed+p.phase)*(1-t)*2+Math.sin(angle)*spread;
    ctx.globalAlpha=fade*(.35+.65*t);ctx.fillStyle='#f5f7fa';ctx.shadowColor='#f5f7fa';ctx.shadowBlur=3;
    ctx.beginPath();ctx.arc(x,y,p.size,0,Math.PI*2);ctx.fill();
   }
   ctx.globalAlpha=1;ctx.shadowBlur=0;
   if(elapsed<gather+hold+disperse)raf=requestAnimationFrame(draw);
   else{finished=true;particleHeading.classList.remove('particles-title-pending','particles-title-revealed');particleHeading.remove();canvas.remove();}
  };
  raf=requestAnimationFrame(draw);
  window.addEventListener('resize',()=>{cancelAnimationFrame(raf);clearTimeout(resizeTimer);resizeTimer=setTimeout(()=>{if(!canvas.isConnected||finished)return;build();raf=requestAnimationFrame(draw)},180)},{passive:true});
 }
 // Keep the existing three-line drawer control visible in the simplified header.
 let menuToggle=$('#menuToggle');
 if(!menuToggle){menuToggle=document.createElement('button');menuToggle.id='menuToggle';menuToggle.className='menu-toggle';menuToggle.type='button';menuToggle.setAttribute('aria-label','Menyuni ochish');menuToggle.setAttribute('aria-expanded','false');menuToggle.innerHTML='<span></span><span></span><span></span>';}
 shell.querySelector('.studio-v2-header')?.prepend(menuToggle);
 const chatHeading=shell.querySelector('.studio-v2-chat-heading');
 if(chatHeading)shell.querySelector('.studio-v2-header')?.append(chatHeading);
 // Click handler is assigned after setDrawer is defined below.
 shell.querySelector('.studio-v2-brand')?.remove();shell.querySelector('.studio-v2-status')?.remove();shell.querySelectorAll('.studio-v2-header>*:not(#menuToggle)').forEach(el=>el.remove());
 const drawer=$('#appDrawer'),scrim=$('#drawerScrim');
 window.devstudioDissolveMessage=el=>{
  if(!el||!el.isConnected||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const rect=el.getBoundingClientRect(),dpr=Math.min(window.devicePixelRatio||1,2);
  const canvas=document.createElement('canvas');canvas.className='studio-v2-message-dissolve';canvas.setAttribute('aria-hidden','true');
  canvas.width=Math.max(1,Math.ceil(rect.width*dpr));canvas.height=Math.max(1,Math.ceil(rect.height*dpr));
  Object.assign(canvas.style,{position:'fixed',left:rect.left+'px',top:rect.top+'px',width:rect.width+'px',height:rect.height+'px',zIndex:'8',pointerEvents:'none'});
  const ctx=canvas.getContext('2d');ctx.scale(dpr,dpr);
  const style=getComputedStyle(el);ctx.font=style.font;ctx.textBaseline='top';ctx.fillStyle=style.color;
  const words=(el.textContent||'').split(/\s+/),lines=[];let line='';const pad=10,lineHeight=parseFloat(style.lineHeight)||18,maxWidth=Math.max(80,rect.width-pad*2);
  for(const word of words){const test=line?line+' '+word:word;if(ctx.measureText(test).width>maxWidth&&line){lines.push(line);line=word}else line=test}if(line)lines.push(line);
  lines.forEach((value,i)=>ctx.fillText(value,pad,pad+i*lineHeight));
  const pixels=ctx.getImageData(0,0,canvas.width,canvas.height).data,points=[];
  for(let y=0;y<canvas.height;y+=Math.max(3,Math.round(3*dpr)))for(let x=0;x<canvas.width;x+=Math.max(3,Math.round(3*dpr))){if(pixels[(y*canvas.width+x)*4+3]>90)points.push({x:x/dpr,y:y/dpr})}
  if(!points.length)return;
  el.style.visibility='hidden';el.parentElement.append(canvas);
  const start=performance.now(),duration=1500;
  const frame=now=>{const t=Math.min(1,(now-start)/duration);ctx.clearRect(0,0,rect.width,rect.height);ctx.fillStyle=style.color;
   for(let i=0;i<points.length;i++){const p=points[i],angle=(i*2.39996)%6.283,travel=8+((i*17)%31)*t;ctx.globalAlpha=1-t;ctx.beginPath();ctx.arc(p.x+Math.cos(angle)*travel,p.y+Math.sin(angle)*travel,Math.max(.45,1.05*(1-t*.65)),0,Math.PI*2);ctx.fill()}
   ctx.globalAlpha=1;if(t<1)requestAnimationFrame(frame);else{canvas.remove();el.remove()}
  };requestAnimationFrame(frame);
 };
 const setDrawer=open=>{drawer?.classList.toggle('open',open);if(scrim)scrim.hidden=!open;menuToggle.setAttribute('aria-expanded',String(open));drawer?.setAttribute('aria-hidden',String(!open));};
 menuToggle.onclick=e=>{e.preventDefault();e.stopPropagation();if(!drawer)return;setDrawer(!drawer.classList.contains('open'));};
 menuToggle.style.pointerEvents='auto';menuToggle.style.position='relative';menuToggle.style.zIndex='1300';
 // The main app script owns the single hamburger click handler.
 $('#drawerClose')?.addEventListener('click',()=>setDrawer(false));
 scrim?.addEventListener('click',()=>setDrawer(false));
 document.addEventListener('keydown',e=>{if(e.key==='Escape')setDrawer(false)});
 const drawerNav=document.createElement('div');drawerNav.className='drawer-studio-nav';drawerNav.innerHTML='<button class="app-menu-item" data-page="ai"><span class="drawer-icon" aria-hidden="true">✦</span><span>AI Studio</span></button><button class="app-menu-item" data-page="emulator"><span class="drawer-icon" aria-hidden="true">▣</span><span>Emulyator</span></button><button class="app-menu-item" data-page="profile"><span class="drawer-icon" aria-hidden="true">◉</span><span>Profil va API</span></button><button class="app-menu-item" id="v2DrawerImport" type="button"><span class="drawer-icon" aria-hidden="true">⇧</span><span>Fayl import qilish</span></button><button class="app-menu-item" id="v2DrawerSettings" type="button"><span class="drawer-icon" aria-hidden="true">⚙</span><span>AI sozlamalari</span></button><button class="app-menu-item" id="v2DrawerKeys" type="button"><span class="drawer-icon" aria-hidden="true">⌁</span><span>API kalitlari</span></button>';$('#appDrawer .drawer-nav')?.prepend(drawerNav);
 function move(selector,target){const el=$(selector);if(!el||!target)return;target.appendChild(el);el.hidden=false;el.classList.remove('view-section');el.removeAttribute('data-view');}
 const installButton=$('#installAppBtn');
 $('.welcome')?.remove();
 if(installButton)$('#studioV2ProfileCard')?.append(installButton);

 move('.bottom-grid .ai-panel',$('#studioV2AiMount'));
 const aiPanel=$('#studioV2AiMount .ai-panel');aiPanel?.querySelector('.panel-head')?.remove();aiPanel?.querySelector('.ai-note')?.remove();aiPanel?.querySelector(':scope > .muted')?.remove();
 $('.agents-panel')?.remove();
 move('#workspace',$('#studioV2EditorMount'));
 move('.simulator-panel',$('#studioV2SimulatorMount'));
 $('.game-studio')?.remove();
 $('.stats')?.remove();
 move('.api-keys-panel',$('#studioV2KeysMount'));
 // Show the working Gemini API key + model form directly inside Profile.
 move('.profile-api-panel',$('#studioV2ProfileCard'));
 $('.repo-health-panel')?.remove();
 $('.health-panel')?.remove();
 $('.sidebar')?.setAttribute('hidden','');$('.topbar')?.setAttribute('hidden','');
 document.querySelectorAll('.bottom-nav').forEach(el=>el.remove());$('footer')?.setAttribute('hidden','');
 $('.app-shell')?.classList.add('studio-v2-app-shell');
 $('.bottom-grid')?.remove();
 function showPage(name){
  shell.querySelectorAll('[data-page-view]').forEach(el=>el.classList.toggle('active',el.dataset.pageView===name));
  document.querySelectorAll('#studioV2 [data-page],#appDrawer [data-page]').forEach(el=>{const active=el.dataset.page===name;el.classList.toggle('active',active);el.setAttribute('aria-current',active?'page':'false')});
  try{sessionStorage.setItem('devstudio-v2-page',name)}catch{}
  window.scrollTo({top:0,behavior:'smooth'});
  if(name==='profile')renderHistory();
 }
 document.querySelectorAll('#studioV2 [data-page],#appDrawer [data-page]').forEach(b=>b.addEventListener('click',()=>{showPage(b.dataset.page);setDrawer(false)}));
 shell.querySelectorAll('[data-prompt]').forEach(b=>b.addEventListener('click',()=>{const input=$('#aiPrompt');if(input){input.value=b.dataset.prompt;showPage('ai');input.focus()}}));
 $('#studioV2OpenSettings').addEventListener('click',()=>$('#openSettings')?.click());
 $('#v2DrawerSettings')?.addEventListener('click',()=>{setDrawer(false);$('#openSettings')?.click()});
 $('#v2DrawerKeys')?.addEventListener('click',()=>{setDrawer(false);showPage('profile');$('#studioV2KeysMount')?.scrollIntoView({behavior:'smooth',block:'start'})});
 $('#v2DrawerImport')?.addEventListener('click',()=>{setDrawer(false);$('#sidebarImportBtn')?.click()||$('#drawerImport')?.click()});
 $('#studioV2OpenKeys').addEventListener('click',()=>showPage('profile'));

 const historyKey='devstudio-v2-history';
 function readHistory(){try{return JSON.parse(localStorage.getItem(historyKey)||'[]')}catch{return []}}
 function renderHistory(){const host=$('#studioV2History');host.replaceChildren();const items=readHistory();if(!items.length){const p=document.createElement('p');p.className='muted';p.textContent='Hozircha tarix yo‘q.';host.append(p);return;}items.forEach(item=>{const b=document.createElement('button');b.className='studio-v2-history-item';const s=document.createElement('span');s.textContent=item.text;const t=document.createElement('small');t.textContent=new Date(item.at).toLocaleString();b.append(s,t);b.addEventListener('click',()=>{const input=$('#aiPrompt');if(input){input.value=item.text;showPage('ai');input.focus()}});host.append(b)})}
 function remember(value){const text=String(value||'').trim();if(!text)return;const items=readHistory();items.unshift({text:text.slice(0,1000),at:Date.now()});localStorage.setItem(historyKey,JSON.stringify(items.slice(0,60)))}
 document.addEventListener('click',e=>{if(e.target.closest('#aiSend'))remember($('#aiPrompt')?.value)},true);
 document.addEventListener('keydown',e=>{if(e.target?.id==='aiPrompt'&&e.key==='Enter')remember(e.target.value)},true);
 $('#studioV2ClearHistory').addEventListener('click',()=>{if(confirm('Topshiriqlar tarixi tozalansinmi?')){localStorage.removeItem(historyKey);renderHistory()}});
 const media=document.createElement('input');media.type='file';media.multiple=true;media.accept='image/*,video/*,.pdf,.txt,.md,.js,.ts,.py,.html,.css,.json';media.hidden=true;document.body.append(media);
 $('#freefallBridge')?.remove();
 const aiInput=$('.ai-input');let attachments=[];
 if(aiInput){const attach=document.createElement('button');attach.type='button';attach.className='voice-btn studio-v2-attach';attach.textContent='＋';attach.title='Rasm, video yoki fayl biriktirish';aiInput.insertBefore(attach,aiInput.firstChild);attach.addEventListener('click',()=>media.click());const list=document.createElement('div');list.id='studioV2Attachments';list.className='studio-v2-attachments';aiInput.insertAdjacentElement('afterend',list);
 media.addEventListener('change',async()=>{attachments=[];list.replaceChildren();let total=0;for(const file of [...media.files].slice(0,4)){if(file.size>8*1024*1024||total+file.size>12*1024*1024){const warn=document.createElement('small');warn.textContent=file.name+' — hajm limiti sabab qo‘shilmadi.';list.append(warn);continue;}const dataUrl=await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=reject;reader.readAsDataURL(file)});attachments.push({name:file.name,type:file.type||'application/octet-stream',size:file.size,dataUrl});total+=file.size;const tag=document.createElement('span');tag.textContent=file.name;list.append(tag)}media.value='';window.__devstudioAttachments=attachments;if(attachments.length)$('#aiNote').textContent='Fayllar biriktirildi. Tahlil backend va modelning fayl/rasm/video qo‘llashiga bog‘liq.'})}
 const originalFetch=window.fetch.bind(window);
 window.fetch=(resource,options={})=>{const url=typeof resource==='string'?resource:(resource?.url||'');if(options&&typeof options.body==='string'&&/\/api\/chat(?:\?|$)/.test(url)){try{const body=JSON.parse(options.body);body.agent_count=30;body.capabilities=['code','code_review','debug','image_analysis','image_generation','video_analysis','video_storyboard','video_editing','animation_2d','animation_3d','motion_graphics','game_design','game_development','3d_assets','voice','testing','security','performance','documentation','build'];if(window.__devstudioAttachments?.length)body.attachments=window.__devstudioAttachments;options={...options,body:JSON.stringify(body)}}catch{}}return originalFetch(resource,options)};
 const endpoint=localStorage.getItem('devstudio-backend-url');$('#studioV2Status').textContent=endpoint?'Backend manzili sozlangan':'Backend ulanmagan';
 try{showPage(sessionStorage.getItem('devstudio-v2-page')||'ai')}catch{showPage('ai')}
})();