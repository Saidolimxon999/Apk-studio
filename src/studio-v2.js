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
 '<section class="studio-v2-page" data-page-view="emulator"><div class="studio-v2-page-title" style="display:flex;align-items:flex-start;justify-content:space-between;gap:12px"><div><span class="eyebrow">PREVIEW · TEST · EXPORT</span><h1>Emulyator</h1><p>Yaratilgan loyihani ishga tushiring, tekshiring va yuklab oling.</p></div></div><div id="studioV2EditorMount"></div><div id="studioV2SimulatorMount"></div><div class="studio-v2-note">Bu sahifadagi preview brauzer simulyatori; haqiqiy Android/Windows emulyatori alohida build muhiti talab qiladi.</div></section>'+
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
   else{finished=true;particleHeading.classList.remove('particles-title-pending','particles-title-revealed');canvas.remove();}
  };
  raf=requestAnimationFrame(draw);
  window.addEventListener('resize',()=>{cancelAnimationFrame(raf);clearTimeout(resizeTimer);resizeTimer=setTimeout(()=>{if(!canvas.isConnected||finished)return;build();raf=requestAnimationFrame(draw)},180)},{passive:true});
 }
 // Keep the three-line menu control; remove only the empty decorative header panel.
  const header=shell.querySelector('.studio-v2-header');
  const chatHeading=shell.querySelector('.studio-v2-chat-heading');chatHeading?.remove();
  // Reuse the original hamburger; never create a duplicate DOM id.
  let menuToggle=$('#menuToggle');
  if(!menuToggle){menuToggle=document.createElement('button');menuToggle.id='menuToggle';menuToggle.type='button';menuToggle.className='menu-toggle';menuToggle.innerHTML='<span></span><span></span><span></span>';}
  menuToggle.setAttribute('aria-label','Menyuni ochish');menuToggle.setAttribute('aria-expanded','false');header?.appendChild(menuToggle);
  const drawer=$('#appDrawer'),scrim=$('#drawerScrim');
  function setDrawer(open){const isOpen=Boolean(open);drawer?.classList.toggle('open',isOpen);if(drawer)drawer.setAttribute('aria-hidden',String(!isOpen));if(scrim){scrim.hidden=!isOpen;scrim.classList.toggle('visible',isOpen);}menuToggle.setAttribute('aria-expanded',String(isOpen));}
  window.setDevStudioDrawer=setDrawer;
  menuToggle.onclick=null;
  document.addEventListener('click',event=>{const trigger=event.target.closest?.('#menuToggle');if(!trigger)return;event.preventDefault();event.stopImmediatePropagation();setDrawer(!drawer?.classList.contains('open'));},true);
  const drawerClose=$('#drawerClose');if(drawerClose)drawerClose.onclick=(event)=>{event.preventDefault();event.stopPropagation();setDrawer(false);};scrim?.addEventListener('click',()=>setDrawer(false));
  document.addEventListener('keydown',e=>{if(e.key==='Escape')setDrawer(false)});
  // Reliable mobile/desktop dismissal: selecting any drawer item or tapping outside closes it.
  document.addEventListener('click',event=>{
   if(!drawer?.classList.contains('open'))return;
   if(event.target.closest?.('#menuToggle'))return;
   if(event.target.closest?.('#appDrawer')){if(event.target.closest?.('.app-menu-item'))setDrawer(false);return;}
   setDrawer(false);
  },true);
  drawer?.addEventListener('click',event=>{if(event.target.closest?.('.app-menu-item'))setDrawer(false)});
 const drawerNav=document.createElement('div');drawerNav.className='drawer-studio-nav';drawerNav.innerHTML='<div class="drawer-studio-label">ISH MAYDONI</div><button class="app-menu-item" data-page="ai"><span class="drawer-icon" aria-hidden="true">✦</span><span>AI Studio</span></button><button class="app-menu-item" data-page="emulator"><span class="drawer-icon" aria-hidden="true">▣</span><span>Emulyator</span></button><button class="app-menu-item" data-page="profile"><span class="drawer-icon" aria-hidden="true">◉</span><span>Profil va API</span></button>';$('#appDrawer .drawer-nav')?.prepend(drawerNav);
 function move(selector,target){const el=$(selector);if(!el||!target)return;target.appendChild(el);el.hidden=false;el.classList.remove('view-section');el.removeAttribute('data-view');}
 const installButton=$('#installAppBtn');
 $('.welcome')?.remove();
 if(installButton)$('#studioV2ProfileCard')?.append(installButton);

 move('.bottom-grid .ai-panel',$('#studioV2AiMount'));
 const aiPanel=$('#studioV2AiMount .ai-panel');aiPanel?.querySelector('.panel-head')?.remove();/* Keep #aiNote mounted: sendAI updates it while checking and calling Gemini. */aiPanel?.querySelector(':scope > .muted')?.remove();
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
  window.showDevStudioPage=showPage;
  document.querySelectorAll('#studioV2 [data-page],#appDrawer [data-page]').forEach(el=>{const active=el.dataset.page===name;el.classList.toggle('active',active);el.setAttribute('aria-current',active?'page':'false')});
  try{sessionStorage.setItem('devstudio-v2-page',name)}catch{}
  window.scrollTo({top:0,behavior:'smooth'});
  if(name==='profile')renderHistory();
 }
 document.querySelectorAll('#studioV2 [data-page],#appDrawer [data-page]').forEach(b=>b.addEventListener('click',()=>{showPage(b.dataset.page);setDrawer(false)}));

 // Add a consistent close control to every top-level Studio window.
 shell.querySelectorAll('.studio-v2-page').forEach(page=>{
  // The AI page is the main screen; it must not show a close button.
  if(page.dataset.pageView==='ai')return;
  page.style.position='relative';
  let close=page.querySelector('.studio-v2-window-close');
  if(!close){
   close=document.createElement('button');
   close.type='button';close.className='studio-v2-window-close';
   close.textContent='×';close.setAttribute('aria-label','Oynani yopish');
   close.title='Oynani yopish';
   Object.assign(close.style,{position:'absolute',top:'8px',right:'8px',zIndex:'9999',width:'44px',height:'44px',border:'1px solid #737b83',borderRadius:'50%',background:'#292d31',color:'#fff',fontSize:'27px',lineHeight:'1',cursor:'pointer',display:'grid',placeItems:'center',pointerEvents:'auto',touchAction:'manipulation'});
   close.addEventListener('click',event=>{event.preventDefault();event.stopPropagation();showPage('ai');});
   page.appendChild(close);
  }
 });
 shell.addEventListener('click',event=>{
  if(event.target.closest('.studio-v2-window-close')){event.preventDefault();event.stopPropagation();showPage('ai');}
 });

 shell.querySelectorAll('[data-prompt]').forEach(b=>b.addEventListener('click',()=>{const input=$('#aiPrompt');if(input){input.value=b.dataset.prompt;showPage('ai');input.focus()}}));
  $('#studioV2OpenSettings').addEventListener('click',()=>{showPage('profile');$('#profileApiKey')?.focus()});
  $('#v2DrawerSettings')?.addEventListener('click',()=>{setDrawer(false);showPage('profile');$('#profileApiKey')?.focus()});
 $('#v2DrawerKeys')?.addEventListener('click',()=>{setDrawer(false);showPage('profile');$('#studioV2KeysMount')?.scrollIntoView({behavior:'smooth',block:'start'})});
 $('#v2DrawerImport')?.addEventListener('click',()=>{setDrawer(false);$('#sidebarImportBtn')?.click()||$('#drawerImport')?.click()});
 $('#studioV2OpenKeys').addEventListener('click',()=>showPage('profile'));

 const historyKey='devstudio-v2-history';
 function readHistory(){try{return JSON.parse(localStorage.getItem(historyKey)||'[]')}catch{return []}}
 function renderHistory(){const host=$('#studioV2History');host.replaceChildren();const items=readHistory();if(!items.length){const p=document.createElement('p');p.className='muted';p.textContent='Hozircha tarix yo‘q.';host.append(p);return;}items.forEach(item=>{const b=document.createElement('button');b.className='studio-v2-history-item';const s=document.createElement('span');s.textContent=item.text;const t=document.createElement('small');t.textContent=new Date(item.at).toLocaleString();b.append(s,t);b.addEventListener('click',()=>{const input=$('#aiPrompt');if(input){input.value=item.text;showPage('ai');input.focus()}});host.append(b)})}
  function remember(value){const text=String(value||'').trim();if(!text)return;try{const items=readHistory();items.unshift({text:text.slice(0,1000),at:Date.now()});localStorage.setItem(historyKey,JSON.stringify(items.slice(0,60)))}catch(error){const note=$('#aiNote');if(note)note.textContent='Tarixni saqlab bo‘lmadi: brauzer xotirasi bloklangan.'}}
 document.addEventListener('click',e=>{if(e.target.closest('#aiSend'))remember($('#aiPrompt')?.value)},true);
 document.addEventListener('keydown',e=>{if(e.target?.id==='aiPrompt'&&e.key==='Enter')remember(e.target.value)},true);
 $('#studioV2ClearHistory').addEventListener('click',()=>{if(confirm('Topshiriqlar tarixi tozalansinmi?')){localStorage.removeItem(historyKey);renderHistory()}});
 const media=document.createElement('input');media.type='file';media.multiple=true;media.accept='image/*,video/*,.pdf,.txt,.md,.js,.ts,.py,.html,.css,.json,.kt,.java,.cpp,.sql';media.hidden=true;document.body.append(media);
 const cameraMedia=document.createElement('input');cameraMedia.type='file';cameraMedia.accept='image/*';cameraMedia.setAttribute('capture','environment');cameraMedia.hidden=true;document.body.append(cameraMedia);
 $('#freefallBridge')?.remove();
 const aiInput=$('.ai-input');let attachments=[];
 if(aiInput){
  const attach=document.createElement('button');attach.type='button';attach.className='voice-btn studio-v2-attach';attach.textContent='＋';attach.title='Qo‘shimcha amallar';attach.setAttribute('aria-label','Qo‘shimcha amallar');attach.setAttribute('aria-expanded','false');aiInput.insertBefore(attach,aiInput.firstChild);
  const menu=document.createElement('div');menu.id='studioV2PlusMenu';menu.className='studio-v2-plus-menu';menu.hidden=true;
  menu.innerHTML='<button type="button" data-plus-action="file"><span class="plus-line-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></span><span><b>Fayl biriktirish</b><small>PDF, matn va boshqa fayllar</small></span></button><button type="button" data-plus-action="media"><span class="plus-line-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9" r="1.5"/><path d="m21 15-5-5L5 20"/></svg></span><span><b>Rasm yoki video</b><small>Galereyadan tanlash</small></span></button><button type="button" data-plus-action="camera"><span class="plus-line-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h4l2-2h4l2 2h4a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2Z"/><circle cx="12" cy="13" r="4"/></svg></span><span><b>Kamera</b><small>Yangi rasm olish</small></span></button><button type="button" data-plus-action="code"><span class="plus-line-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m8 7-5 5 5 5M16 7l5 5-5 5m-3-13-2 16"/></svg></span><span><b>Kod fayli</b><small>JS, Python, HTML, CSS va boshqalar</small></span></button><div class="studio-v2-plus-divider"></div><button type="button" data-plus-action="analyze"><span class="plus-line-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5M8 10h5M10.5 7.5v5"/></svg></span><span><b>Loyihani tahlil qilish</b><small>Kod va xatolarni tekshirish</small></span></button><button type="button" data-plus-action="project"><span class="plus-line-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z"/><path d="m19 16 .8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16Z"/></svg></span><span><b>Yangi loyiha yaratish</b><small>G‘oyadan loyiha rejasigacha</small></span></button>';
  aiInput.style.position='relative';aiInput.append(menu);
  attach.addEventListener('click',e=>{e.stopPropagation();menu.hidden=!menu.hidden;attach.setAttribute('aria-expanded',String(!menu.hidden))});
  menu.addEventListener('click',e=>{const action=e.target.closest('[data-plus-action]')?.dataset.plusAction;if(!action)return;menu.hidden=true;attach.setAttribute('aria-expanded','false');if(action==='file'){media.accept='*/*';media.click()}else if(action==='media'){media.accept='image/*,video/*';media.click()}else if(action==='code'){media.accept='.js,.ts,.jsx,.tsx,.py,.html,.css,.json,.java,.kt,.cpp,.c,.h,.sql,.php,.md,.txt';media.click()}else if(action==='camera'){cameraMedia.click()}else{const prompt=$('#aiPrompt');if(prompt){prompt.value=action==='analyze'?'Loyihamni to‘liq tahlil qil: fayllar tuzilmasi, xatolar, xavfsizlik va ishlash holatini tekshir. Avval mavjud kodni o‘rgan, keyin aniq taklif ber.':'Yangi loyiha yaratishga yordam ber. Avval talablarimni aniqlashtir, keyin loyiha tuzilmasi va kerakli fayllarni rejalashtir.';prompt.focus();prompt.dispatchEvent(new Event('input',{bubbles:true}))}}});
  document.addEventListener('click',e=>{if(!menu.contains(e.target)&&!attach.contains(e.target)){menu.hidden=true;attach.setAttribute('aria-expanded','false')}});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'){menu.hidden=true;attach.setAttribute('aria-expanded','false')}});
  const list=document.createElement('div');list.id='studioV2Attachments';list.className='studio-v2-attachments';list.setAttribute('aria-live','polite');aiInput.insertAdjacentElement('beforebegin',list);
  const renderAttachments=()=>{
   list.replaceChildren();
   attachments.forEach((item,index)=>{
    const card=document.createElement('div');card.className='studio-v2-attachment-card';
    if(item.type.startsWith('image/')){const img=document.createElement('img');img.src=item.dataUrl;img.alt=item.name;img.loading='lazy';card.append(img)}
    else{const icon=document.createElement('span');icon.className='studio-v2-file-icon';icon.textContent=item.type==='application/pdf'?'PDF':(item.type.startsWith('video/')?'VID':'FILE');card.append(icon)}
    const meta=document.createElement('div');meta.className='studio-v2-attachment-meta';
    const name=document.createElement('b');name.textContent=item.name;name.title=item.name;
    const size=document.createElement('small');size.textContent=(item.size/1024).toFixed(0)+' KB';
    meta.append(name,size);card.append(meta);
    const remove=document.createElement('button');remove.type='button';remove.className='studio-v2-attachment-remove';remove.textContent='×';remove.setAttribute('aria-label',item.name+' faylini olib tashlash');
    remove.addEventListener('click',()=>{attachments.splice(index,1);window.__devstudioAttachments=attachments;renderAttachments()});
    card.append(remove);list.append(card);
   });
   list.hidden=!attachments.length;
  };
  const textLike=file=>file.type.startsWith('text/')||/\.(txt|md|js|ts|jsx|tsx|py|html|htm|css|json|java|kt|cpp|c|h|sql|php|xml|yaml|yml|csv)$/i.test(file.name);
  const handleFiles=async input=>{
   let total=attachments.reduce((n,x)=>n+x.size,0);
   for(const file of [...input.files].slice(0,4)){
    if(attachments.length>=4||file.size>8*1024*1024||total+file.size>12*1024*1024){const warn=document.createElement('small');warn.className='studio-v2-attachment-warning';warn.textContent=file.name+' — 8 MB/fayl, 12 MB jami va 4 ta fayl limiti.';list.append(warn);continue;}
    const dataUrl=await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=reject;reader.readAsDataURL(file)});
    let textContent='';if(textLike(file)){try{textContent=await file.text()}catch{}}
    attachments.push({id:(crypto.randomUUID?.()||String(Date.now()+Math.random())),name:file.name,type:file.type||'application/octet-stream',size:file.size,dataUrl,textContent});
    total+=file.size;
   }
   input.value='';window.__devstudioAttachments=attachments;renderAttachments();
   if(attachments.length)$('#aiNote').textContent='Biriktirmalar tayyor. Yuborish uchun xabar yozing yoki to‘g‘ridan-to‘g‘ri yuboring.';
  };
  window.__clearDevstudioAttachments=()=>{attachments=[];window.__devstudioAttachments=[];renderAttachments()};
  window.devstudioRenderSentAttachments=(message,items)=>{
   const supported=(items||[]).filter(x=>x&&x.dataUrl);
   if(!supported.length)return;
   const gallery=document.createElement('div');gallery.className='chat-attachment-gallery';
   supported.forEach(item=>{
    const card=document.createElement('div');card.className='chat-attachment-item';
    if(item.type.startsWith('image/')){const media=document.createElement('img');media.src=item.dataUrl;media.alt=item.name;media.loading='lazy';card.append(media)}
    else if(item.type.startsWith('video/')){const media=document.createElement('video');media.src=item.dataUrl;media.controls=true;media.playsInline=true;card.append(media)}
    else if(item.type.startsWith('audio/')){const media=document.createElement('audio');media.src=item.dataUrl;media.controls=true;card.append(media)}
    const link=document.createElement('a');link.href=item.dataUrl;link.download=item.name;link.textContent='⬇ '+item.name+' · '+Math.max(1,Math.round((item.size||0)/1024))+' KB';link.className='chat-attachment-download';card.append(link);
    gallery.append(card);
   });
   message.append(gallery);
  };
  media.addEventListener('change',()=>handleFiles(media));cameraMedia.addEventListener('change',()=>handleFiles(cameraMedia));
 }
 const originalFetch=window.fetch.bind(window);
 window.fetch=(resource,options={})=>{const url=typeof resource==='string'?resource:(resource?.url||'');if(options&&typeof options.body==='string'&&/\/api\/chat(?:\?|$)/.test(url)){try{const body=JSON.parse(options.body);body.agent_count=30;body.capabilities=['code','code_review','debug','image_analysis','image_generation','video_analysis','video_storyboard','video_editing','animation_2d','animation_3d','motion_graphics','game_design','game_development','3d_assets','voice','testing','security','performance','documentation','build'];if(window.__devstudioAttachments?.length)body.attachments=window.__devstudioAttachments;options={...options,body:JSON.stringify(body)}}catch{}}return originalFetch(resource,options)};
 const endpoint=localStorage.getItem('devstudio-backend-url');$('#studioV2Status').textContent=endpoint?'Backend manzili sozlangan':'Backend ulanmagan';
 try{showPage(sessionStorage.getItem('devstudio-v2-page')||'ai')}catch{showPage('ai')}
})();