// Optional OpenAI-compatible gateway adapter (FreeLLMAPI, Magpie, vLLM, etc.).
// Gateway URL and token are server environment secrets/config, never frontend storage.
const name='gateway';
const base=()=>String(process.env.GATEWAY_BASE_URL||'').trim().replace(/\/+$/,'');
const key=()=>String(process.env.GATEWAY_API_KEY||'').trim();
const model=()=>String(process.env.GATEWAY_MODEL||'auto').trim()||'auto';

module.exports={
 name,
 configured:()=>!!(base()&&key()),
 async generate(prompt,options={}){
  if(!base()||!key())throw Error('OpenAI-compatible Gateway sozlanmagan: GATEWAY_BASE_URL va GATEWAY_API_KEY kerak');
  const root=base();
  const endpoint=/\/v1$/i.test(root)?root+'/chat/completions':root+'/v1/chat/completions';
  const icon=options.format==='svg';
  const system=icon
   ? 'Return only one complete self-contained SVG element with viewBox="0 0 512 512". No markdown or explanation.'
   : 'You are DevStudio AI. Answer in Uzbek. Return only valid JSON: {"reply":"...","changes":[{"file":"html|css|js","content":"complete file"}]}. Return changes=[] when no file edits are requested.';
  const response=await fetch(endpoint,{
   method:'POST',
   headers:{Authorization:'Bearer '+key(),'Content-Type':'application/json'},
   body:JSON.stringify({
    model:model(),
    messages:[{role:'system',content:system},{role:'user',content:prompt}],
    temperature:icon ? 0.35 : 0.2,
    max_tokens:icon?2048:7000,
    ...(icon?{}:{response_format:{type:'json_object'}})
   }),
   signal:AbortSignal.timeout(60000)
  });
  const data=await response.json().catch(()=>({}));
  if(!response.ok)throw Error(data.error?.message||'Gateway HTTP '+response.status);
  const output=data.choices?.[0]?.message?.content;
  if(!output)throw Error('Gateway bo‘sh javob qaytardi');
  return output;
 }
};
