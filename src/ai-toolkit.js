/* APK Studio AI Toolkit: provider routing + UZCODE workspace entry point.
   This browser UI stores only gateway URL/model preference, never provider API keys. */
(()=>{'use strict';
const $=s=>document.querySelector(s),shell=$('#studioV2');if(!shell||$('#aiToolkitPage'))return;
const nav=$('.studio-v2-nav'),profile=$('[data-page-view="profile"]');
const tab=document.createElement('button');tab.className='studio-v2-tab';tab.dataset.page='toolkit';tab.innerHTML='⚡ <span>AI + UZCODE</span>';nav.append(tab);
const page=document.createElement('section');page.id='aiToolkitPage';page.className='studio-v2-page';page.dataset.pageView='toolkit';
page.innerHTML=`<div class="studio-v2-page-title"><span class="eyebrow">MODEL ROUTER · UZCODE</span><h1>AI Toolkit</h1><p>Bir nechta model gateway, rasm/fayl bilan AI va UZCODE dasturlash muhiti.</p></div>
<div class="studio-v2-profile-grid">
<article class="studio-v2-profile-card glass"><span class="studio-v2-profile-icon">⇄</span><h2>AI Gateway / FreeLLMAPI / Magpie</h2><p>OpenAI-compatible gateway manzilini kiriting. FreeLLMAPI yoki Magpie alohida server/kompyuterda ishga tushishi kerak.</p><label for="aiGatewayUrl">Gateway URL</label><input class="settings-input" id="aiGatewayUrl" placeholder="https://your-gateway.example/v1"><label for="aiGatewayModel">Model ID (ixtiyoriy)</label><input class="settings-input" id="aiGatewayModel" placeholder="provider/model"><div class="modal-actions"><button class="secondary" id="saveGateway">Saqlash</button><button class="primary" id="testGateway">Tekshirish</button></div><div class="settings-feedback" id="gatewayFeedback">API kalitlarini saytga yozmang. Gateway auth server yoki gateway tomonida sozlanadi.</div></article>
<article class="studio-v2-profile-card glass"><span class="studio-v2-profile-icon">🇺🇿</span><h2>UZCODE</h2><p>UZCODE interpreterining Python/C++ manba va o‘rnatish yo‘riqnomasi. Brauzerda to‘liq interpreter ishga tushirish uchun WebAssembly/JS porti kerak; sayt interpreter manbasini alohida saqlashga tayyor.</p><textarea id="uzCodeSample" class="settings-input" rows="7" spellcheck="false">chiqar("Salom APK Studio!")
a = 7
b = 5
chiqar("Yig'indi:", a + b)</textarea><div class="modal-actions"><button class="secondary" id="uzCodeCopy">Koddan nusxa olish</button><button class="primary" id="uzCodeAsk">UZCODE kodini AI'ga yuborish</button></div><div class="settings-feedback">Hozirgi panel kodni tahrirlaydi va AI yordamga yuboradi; to‘liq UZCODE runtime alohida interpreter bilan ulanadi.</div></article>
</div>
<div class="studio-v2-note">Gateway orqali model tanlash va failover, multimodal rasm/video tahlili esa backend/provider qo‘llab-quvvatlasa ishlaydi. Saytning mavjud AI chatidagi ＋ biriktirish tugmasi rasm va fayl yuboradi. Emulyator va APK build funksiyalari oldingi bo‘limda saqlangan.</div>`;
shell.append(page);
function show(){shell.querySelectorAll('[data-page-view]').forEach(p=>p.classList.toggle('active',p.dataset.pageView==='toolkit'));shell.querySelectorAll('.studio-v2-tab').forEach(t=>{const on=t.dataset.page==='toolkit';t.classList.toggle('active',on);t.setAttribute('aria-current',on?'page':'false')});try{sessionStorage.setItem('devstudio-v2-page','toolkit')}catch{}window.scrollTo({top:0,behavior:'smooth'})}
tab.addEventListener('click',show);
$('#aiGatewayUrl').value=localStorage.getItem('devstudio-ai-gateway-url')||'';
$('#aiGatewayModel').value=localStorage.getItem('devstudio-ai-gateway-model')||'';
$('#saveGateway').addEventListener('click',()=>{localStorage.setItem('devstudio-ai-gateway-url',$('#aiGatewayUrl').value.trim());localStorage.setItem('devstudio-ai-gateway-model',$('#aiGatewayModel').value.trim());$('#gatewayFeedback').textContent='Gateway sozlamasi shu qurilmada saqlandi. API key saqlanmadi.'});
$('#testGateway').addEventListener('click',async()=>{const url=$('#aiGatewayUrl').value.trim().replace(/\\/$/,'');if(!url){$('#gatewayFeedback').textContent='Gateway URL kiriting.';return}$('#gatewayFeedback').textContent='Gateway tekshirilmoqda…';try{const r=await fetch(url.replace(/\\/v1$/,'')+'/api/hello',{mode:'cors'});$('#gatewayFeedback').textContent=r.ok?'Gateway javob berdi: '+(await r.text()).slice(0,220):'Gateway HTTP '+r.status+' qaytardi.'}catch(e){$('#gatewayFeedback').textContent='Ulanmadi. Gateway ishlayotganini, CORS va manzilni tekshiring. '+e.message}});
$('#uzCodeCopy').addEventListener('click',async()=>{try{await navigator.clipboard.writeText($('#uzCodeSample').value);$('#uzCodeCopy').textContent='Nusxalandi ✓'}catch{$('#uzCodeSample').select();document.execCommand('copy')}});
$('#uzCodeAsk').addEventListener('click',()=>{const input=$('#aiPrompt');if(input){input.value='UZCODE kodini tushuntir, xatolarini top yoki davom ettir:\\n'+$('#uzCodeSample').value;const aiTab=$('.studio-v2-tab[data-page="ai"]');aiTab?.click();input.focus()}});
})();