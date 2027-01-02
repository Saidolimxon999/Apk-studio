/* APK Studio Blender + Claude cloud integration. */
(() => {
 'use strict';
 const shell=document.querySelector('#studioV2');
 if(!shell||document.querySelector('#studioV2BlenderPage'))return;
 const base=()=>((localStorage.getItem('devstudio-backend-url')||'https://devstudio-access-code.onrender.com').trim().replace(/\\/+$/,''));
 async function token(){
  let value=localStorage.getItem('devstudio-device-token')||'';
  if(value)return value;
  const response=await fetch(base()+'/api/device-token',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({deviceId:crypto.randomUUID()}),cache:'no-store'});
  const data=await response.json().catch(()=>({}));
  if(!response.ok||!data.token)throw Error(data.error||'Qurilma tokenini olish imkoni bo‘lmadi.');
  localStorage.setItem('devstudio-device-token',data.token);return data.token;
 }
 const page=document.createElement('section');
 page.id='studioV2BlenderPage';page.className='studio-v2-page';page.dataset.pageView='blender';
 page.innerHTML='<div class="studio-v2-page-title"><span class="eyebrow">CLAUDE AI · BLENDER CLOUD</span><h1>3D Studio</h1><p>Claude sahna rejasini tuzadi, bulutdagi Blender model va render yaratadi.</p></div><article class="studio-v2-profile-card glass blender-card"><div class="blender-status-row"><span>Blender serveri</span><b id="blenderConnectionState">Tekshirilmoqda…</b></div><label for="blenderPrompt">Qanday 3D model yaratamiz?</label><textarea id="blenderPrompt" rows="5" placeholder="Masalan: GTA Qo‘qon uchun sport mashinasi, kuzovi metall ko‘k, katta g‘ildiraklar, futuristik faralar."></textarea><div class="blender-actions"><button class="secondary" id="blenderCheck" type="button">Ulanishni tekshirish</button><button class="primary" id="blenderGenerate" type="button">✦ Claude bilan 3D yaratish</button></div><p class="muted" id="blenderResult" role="status">Claude API kalitingiz Profil → API provayderlar bo‘limida saqlangan bo‘lishi kerak.</p><div class="blender-output" id="blenderOutput" hidden><img id="blenderPreview" alt="Blender render preview"><a id="blenderDownload" class="secondary" href="#" download="apk-studio-3d-scene.zip">3D loyiha ZIP faylini yuklab olish</a><small>ZIP ichida GLB, BLEND, PNG preview va manifest bor.</small></div></article>';
 shell.append(page);
 const nav=shell.querySelector('.studio-v2-header');
 const drawer=document.querySelector('#appDrawer .drawer-studio-nav')||document.querySelector('#appDrawer .drawer-nav');
 if(drawer){
  const item=document.createElement('button');item.type='button';item.className='app-menu-item';item.dataset.page='blender';item.innerHTML='<span class="drawer-icon" aria-hidden="true">◇</span><span>3D Studio · Blender</span>';
  drawer.append(item);
  item.addEventListener('click',()=>{window.showDevStudioPage?.('blender');window.setDevStudioDrawer?.(false);checkStatus()});
 }
 const state=page.querySelector('#blenderConnectionState'),result=page.querySelector('#blenderResult'),generate=page.querySelector('#blenderGenerate'),output=page.querySelector('#blenderOutput');
 async function checkStatus(){
  state.textContent='Tekshirilmoqda…';
  try{const t=await token();const r=await fetch(base()+'/api/blender/status',{headers:{Authorization:'Bearer '+t},cache:'no-store'});const d=await r.json().catch(()=>({}));if(!r.ok)throw Error(d.error||'Backend bilan aloqa yo‘q');state.textContent=d.ready?'Ulandi':'Server sozlanmagan';state.style.color=d.ready?'#72edb5':'#ffca80';result.textContent=d.ready?'Claude va Blender serveri ishlashga tayyor.':'Render backendiga BLENDER_WORKER_URL va BLENDER_WORKER_TOKEN sozlash kerak.';}
  catch(e){state.textContent='Ulanmadi';state.style.color='#ff9a9a';result.textContent=e.message;}
 }
 page.querySelector('#blenderCheck').addEventListener('click',checkStatus);
 generate.addEventListener('click',async()=>{
  const prompt=page.querySelector('#blenderPrompt').value.trim();
  if(prompt.length<8){result.textContent='3D model tavsifini batafsilroq yozing.';return;}
  generate.disabled=true;generate.textContent='Claude va Blender ishlayapti…';output.hidden=true;result.textContent='Claude 3D sahna rejasini tuzmoqda. Keyin Blender model va render yaratadi.';
  try{
   const t=await token();
   const response=await fetch(base()+'/api/blender/generate',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+t},body:JSON.stringify({prompt}),cache:'no-store'});
   if(!response.ok){const data=await response.json().catch(()=>({}));throw Error(data.error||data.detail||'3D yaratishda xatolik (HTTP '+response.status+')');}
   const blob=await response.blob(),url=URL.createObjectURL(blob),link=page.querySelector('#blenderDownload');
   link.href=url;link.download='apk-studio-3d-scene.zip';output.hidden=false;result.textContent='3D loyiha tayyor. ZIP ichidagi scene.glb faylini o‘yin loyihangizga import qilishingiz mumkin.';
  }catch(e){result.textContent=e.message;}
  finally{generate.disabled=false;generate.textContent='✦ Claude bilan 3D yaratish';}
 });
 window.addEventListener('beforeunload',()=>{const link=page.querySelector('#blenderDownload');if(link?.href?.startsWith('blob:'))URL.revokeObjectURL(link.href)});
 const style=document.createElement('style');
 style.textContent='.blender-card{display:grid;gap:14px;max-width:850px}.blender-card label{font-size:12px;font-weight:700}.blender-card textarea{width:100%;min-height:120px;resize:vertical;background:#080f20c9;border:1px solid #9cb7ee2c;border-radius:12px;padding:14px;color:#fff;font:12px/1.65 Manrope,system-ui;outline:none}.blender-card textarea:focus{border-color:#73ddff88}.blender-status-row{display:flex;justify-content:space-between;gap:12px;padding:12px;border:1px solid #ffffff16;border-radius:10px;font-size:12px}.blender-status-row b{color:#ffca80}.blender-actions{display:flex;gap:9px;flex-wrap:wrap}.blender-output{display:grid;gap:10px}.blender-output img{width:100%;max-width:520px;border:1px solid #ffffff20;border-radius:12px}.blender-output a{display:inline-flex;width:max-content;text-decoration:none}.blender-output small{color:#91a3c3}@media(max-width:600px){.blender-actions button{width:100%}}';
 document.head.append(style);
 if(window.showDevStudioPage){const original=window.showDevStudioPage;window.showDevStudioPage=(name)=>{original(name);if(name==='blender')checkStatus()};}
 checkStatus();
})();