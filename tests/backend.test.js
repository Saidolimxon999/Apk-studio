const {test,before,after}=require('node:test');
const assert=require('node:assert/strict');
const {spawn}=require('node:child_process');

const port=18000+(process.pid%10000);
const base='http://127.0.0.1:'+port;
const origin='https://saidolimxon999.github.io';
let child,childOutput='';

before(async()=>{
 child=spawn(process.execPath,['server/server.js'],{
  cwd:process.cwd(),
  env:{...process.env,PORT:String(port),DEVSTUDIO_ACCESS_CODE:'test-access-code',ALLOWED_ORIGINS:origin,AI_PROVIDER_ORDER:'gemini,groq,openrouter'},
  stdio:['ignore','pipe','pipe']
 });
 child.stdout.on('data',chunk=>{childOutput+=chunk.toString().slice(0,4000)});
 child.stderr.on('data',chunk=>{childOutput+=chunk.toString().slice(0,4000)});
 let ready=false;
 for(let i=0;i<80;i++){
  try{const r=await fetch(base+'/health');if(r.ok){ready=true;break}}catch{}
  await new Promise(resolve=>setTimeout(resolve,150));
 }
 assert.equal(ready,true,'backend server did not start: '+childOutput);
});

after(()=>{if(child&&!child.killed)child.kill('SIGTERM')});

test('health endpoint reports status without exposing secrets',async()=>{
 const r=await fetch(base+'/health');
 const d=await r.json();
 assert.equal(r.status,200);
 assert.equal(d.status,'ok');
 assert.equal(d.aiReady,false);
 assert.deepEqual(d.providers,[]);
 assert.equal(JSON.stringify(d).includes('test-access-code'),false);
});

test('health endpoint accepts a trailing slash and query string',async()=>{
 const a=await fetch(base+'/health/');
 const b=await fetch(base+'/health?check=1');
 assert.equal(a.status,200);
 assert.equal(b.status,200);
 assert.equal((await a.json()).status,'ok');
 assert.equal((await b.json()).status,'ok');
});

test('preflight returns 204 only for an allowed origin',async()=>{
 const r=await fetch(base+'/api/chat',{method:'OPTIONS',headers:{Origin:origin}});
 assert.equal(r.status,204);
 assert.equal(r.headers.get('access-control-allow-origin'),origin);
});

test('rejects an unapproved browser origin',async()=>{
 const r=await fetch(base+'/api/chat',{method:'POST',headers:{Origin:'https://bad.example','Content-Type':'application/json'},body:'{}'});
 assert.equal(r.status,403);
 assert.equal(r.headers.get('access-control-allow-origin'),null);
});

test('rejects missing or invalid access code',async()=>{
 const r=await fetch(base+'/api/chat',{method:'POST',headers:{Origin:origin,'Content-Type':'application/json'},body:JSON.stringify({message:'test'})});
 assert.equal(r.status,401);
});

test('rejects malformed JSON after authentication',async()=>{
 const r=await fetch(base+'/api/chat',{method:'POST',headers:{Origin:origin,Authorization:'Bearer test-access-code','Content-Type':'application/json'},body:'{'});
 assert.equal(r.status,400);
});

test('rejects payloads above the configured size limit',async()=>{
 const r=await fetch(base+'/api/chat',{method:'POST',headers:{Origin:origin,Authorization:'Bearer test-access-code','Content-Type':'application/json'},body:JSON.stringify({message:'x'.repeat(95000)})});
 assert.equal(r.status,413);
});

test('returns a controlled 503 when no provider keys are configured',async()=>{
 const r=await fetch(base+'/api/chat',{method:'POST',headers:{Origin:origin,Authorization:'Bearer test-access-code','Content-Type':'application/json'},body:JSON.stringify({message:'Salom'})});
 assert.equal(r.status,503);
 const d=await r.json();
 assert.match(d.error,/provayderi backendda sozlanmagan/);
});

test('unknown routes return 404',async()=>{
 const r=await fetch(base+'/not-found');
 assert.equal(r.status,404);
});
