/* Freefall protocol v1 browser companion. Dry-run only; no OS input injection. */
(() => {
  'use strict';
  const $ = (s) => document.querySelector(s);
  const root = $('#freefallBridge');
  if (!root) return;
  const urlField=$('#freefallUrl'), connectButton=$('#freefallConnect'), disconnectButton=$('#freefallDisconnect');
  const taskField=$('#freefallTask'), runButton=$('#freefallRun'), shareButton=$('#freefallShare');
  const stopShareButton=$('#freefallStopShare'), status=$('#freefallStatus'), log=$('#freefallLog'), preview=$('#freefallScreenPreview');
  let socket=null, session=null, stream=null, captureTimer=null, sequence=0, connecting=false;
  const stamp=()=>performance.now()/1000;
  const makeId=()=>window.crypto?.randomUUID?.()||('ds-'+Date.now()+'-'+Math.random().toString(16).slice(2));
  function note(message){log.textContent=String(message||'').slice(0,5000)}
  function setStatus(message,connected=false){status.textContent=message;status.classList.toggle('connected',connected)}
  function send(type,data,at=stamp()){
    if(!socket||socket.readyState!==WebSocket.OPEN)return false;
    socket.send(JSON.stringify({type,id:makeId(),session,ts:at,data}));return true;
  }
  function setButtons(connected){
    connectButton.disabled=connected||connecting;disconnectButton.disabled=!connected&&!connecting;
    runButton.disabled=!connected||!session;
    shareButton.disabled=!connected||!session||!navigator.mediaDevices?.getDisplayMedia;
  }
  function validAddress(value){
    try{const u=new URL(value);if(u.protocol==='wss:')return true;
      return u.protocol==='ws:'&&['127.0.0.1','localhost','[::1]'].includes(u.hostname);
    }catch{return false}
  }
  function connect(){
    if(socket||connecting)return;
    const address=urlField.value.trim();
    if(!validAddress(address)){note('Faqat wss:// masofaviy manzil yoki ws://127.0.0.1 / localhost ruxsat etiladi.');return}
    if(!('WebSocket'in window)){note('Brauzer WebSocket’ni qo‘llamaydi.');return}
    connecting=true;localStorage.setItem('devstudio-freefall-url',address);setStatus('Ulanmoqda…');setButtons(false);
    try{
      socket=new WebSocket(address);
      socket.addEventListener('open',()=>{
        connecting=false;session=null;setStatus('Brain javobi kutilmoqda…');
        const ua=navigator.userAgent;
        const platform=/Win/i.test(ua)?'windows':/Mac/i.test(ua)?'macos':/Linux|Android/i.test(ua)?'linux':undefined;
        const data={client:'DevStudio AI web companion/1.0',modes:['dry-run'],mode:'dry-run',capture:'screen',confirmations:true,app_notes:false,capabilities:[]};
        if(platform)data.platform=platform;
        send('session.create',data);
      });
      socket.addEventListener('message',onMessage);
      socket.addEventListener('error',()=>{connecting=false;setStatus('Ulanish xatosi');note('Freefall brain javob bermadi. Kompyuterda freefall serve ishga tushganini tekshiring.');setButtons(false)});
      socket.addEventListener('close',()=>{connecting=false;session=null;socket=null;stopScreenShare();setStatus('Ulanmagan');setButtons(false)});
    }catch(error){connecting=false;socket=null;setStatus('Ulanish xatosi');note('WebSocket: '+error.message);setButtons(false)}
  }
  function onMessage(event){
    if(typeof event.data!=='string')return;
    let message;try{message=JSON.parse(event.data)}catch{return}
    const data=message.data||{};
    switch(message.type){
      case 'session.created':
        session=data.session;setStatus('Freefall ulandi · dry-run',true);setButtons(true);
        send('client.state',{held:[],pointer:{x:0,y:0}});
        note('Ulandi: '+(data.brain||'Freefall brain')+(data.provider?'\nModel: '+data.provider:'')+
          '\nXavfsiz dry-run faol. Buyruqlar faqat reja sifatida ko‘rsatiladi.');break;
      case 'say':note('Freefall: '+(data.text||''));break;
      case 'task.updated':
        note('Vazifa: '+(data.title||'Freefall task')+'\nHolat: '+(data.state||'unknown')+
          (data.notes?'\n'+(Array.isArray(data.notes)?data.notes.join('\n'):data.notes):''));break;
      case 'computer.commands':{
        const commands=Array.isArray(data.cmds)?data.cmds:[];
        const lines=commands.map(c=>c.line||'').filter(Boolean);
        note('Freefall dry-run rejasi:\n'+(lines.length?lines.map((line,i)=>(i+1)+'. '+line).join('\n'):'Buyruq yo‘q')+
          '\n\nBrauzer klienti bu buyruqlarni bajarmaydi.');
        const results=commands.map(c=>({cmd_id:c.cmd_id,ok:true,at:stamp(),observed:{via:'dry-run',planned:[String(c.line||'').slice(0,500)]}}));
        if(results.length)send('computer.command.results',{results});break;
      }
      case 'confirm.request':
        send('confirm.reply',{confirm_id:data.confirm_id,approved:false});
        note('Xavfsizlik: tasdiqlash so‘rovi rad etildi. Web klient OS amallariga ruxsat bermaydi.');break;
      case 'error':note('Freefall xatosi: '+(data.message||data.error||'noma’lum'));break;
    }
  }
  function submitTask(){
    const task=(taskField.value||$('#aiPrompt')?.value||'').trim();
    if(!task){note('Vazifani yozing yoki AI oynasidagi tayyor matndan foydalaning.');return}
    if(!session||!send('input.text.append',{text:task.slice(0,1200)})){note('Avval Freefall lokal brain’ga ulaning.');return}
    taskField.value='';note('Vazifa Freefall brain’ga yuborildi. Javob kutilmoqda…');
  }
  async function captureFrame(){
    if(!stream||!socket||socket.readyState!==WebSocket.OPEN||!session)return;
    const video=preview;if(!video.videoWidth||!video.videoHeight)return;
    const scale=Math.min(1,1280/video.videoWidth),width=Math.max(1,Math.round(video.videoWidth*scale)),height=Math.max(1,Math.round(video.videoHeight*scale));
    const canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;
    const context=canvas.getContext('2d',{alpha:false});if(!context)return;
    context.drawImage(video,0,0,width,height);
    const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/jpeg',0.62));
    if(!blob||!stream||socket?.readyState!==WebSocket.OPEN)return;
    const seq=sequence++>>>0,captured=stamp();
    send('media.frame.meta',{seq,width,height,display:1,scale:1,changed_rect:[],captured},captured);
    const bytes=await blob.arrayBuffer(),header=new ArrayBuffer(13),view=new DataView(header);
    view.setUint8(0,1);view.setFloat64(1,captured,false);view.setUint32(9,seq,false);
    socket.send(new Blob([header,bytes],{type:'application/octet-stream'}));
  }
  async function startScreenShare(){
    if(!navigator.mediaDevices?.getDisplayMedia){note('Ekran ulashish uchun HTTPS va qo‘llab-quvvatlanadigan desktop brauzer kerak.');return}
    try{
      stream=await navigator.mediaDevices.getDisplayMedia({video:{frameRate:{ideal:1,max:2},width:{ideal:1280}},audio:false});
      preview.srcObject=stream;preview.hidden=false;await preview.play();
      shareButton.disabled=true;stopShareButton.disabled=false;
      stream.getVideoTracks()[0].addEventListener('ended',stopScreenShare,{once:true});
      await captureFrame();captureTimer=window.setInterval(captureFrame,1800);
      note('Ekran ulashildi. Kadrlar tanlangan Freefall brain’ga taxminan har 1.8 soniyada yuboriladi.');
    }catch(error){note(error.name==='NotAllowedError'?'Ekran ulashishga ruxsat berilmadi.':'Ekran ulashish xatosi: '+error.message);stopScreenShare()}
  }
  function stopScreenShare(){
    if(captureTimer)clearInterval(captureTimer);captureTimer=null;
    if(stream)stream.getTracks().forEach(track=>track.stop());stream=null;
    preview.pause();preview.srcObject=null;preview.hidden=true;stopShareButton.disabled=true;
    shareButton.disabled=!(session&&socket?.readyState===WebSocket.OPEN)||!navigator.mediaDevices?.getDisplayMedia;
  }
  function disconnect(){stopScreenShare();if(socket)socket.close(1000,'User disconnected')}
  urlField.value=localStorage.getItem('devstudio-freefall-url')||urlField.value;
  connectButton.addEventListener('click',connect);disconnectButton.addEventListener('click',disconnect);
  runButton.addEventListener('click',submitTask);taskField.addEventListener('keydown',e=>{if(e.key==='Enter')submitTask()});
  shareButton.addEventListener('click',startScreenShare);stopShareButton.addEventListener('click',stopScreenShare);
  setButtons(false);
})();