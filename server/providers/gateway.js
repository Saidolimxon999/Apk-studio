// Optional OpenAI-compatible gateway adapter (FreeLLMAPI, Magpie, vLLM, etc.).
// Gateway URL and token are server environment secrets/config, never frontend storage.
const name='gateway';
const base=()=>String(process.env.GATEWAY_BASE_URL||'').trim().replace(/\/+$/,'');
const key=()=>String(process.env.GATEWAY_API_KEY||'').trim();
const model=()=>String(process.env.GATEWAY_MODEL||'auto').trim()||'auto';
module.exports={
 name,
 configured:()=>!!(base()&&key()),
  const endpoint=base().replace(/\/v1$/i,'')+'/v1/chat/completions';
  if(!base()||!key())throw Error('OpenAI-compatible Gateway sozlanmagan: GATEWAY_BASE_URL va GATEWAY_API_KEY kerak');
  const icon=options.format==='svg';
  const endpoint=base().replace(/\\/v1$/i,'')+'/v1/chat/completions';
  const response=await fetch(endpoint,{method:'POST',headers:{Authorization:'Bearer '+key(),'Content-Type':'application/json'},body:JSON.stringify({model:process.env.GATEWAY_MODEL||'auto',messages:[{role:'system',content:icon?'Return only one complete self-contained SVG element with viewBox 0 0 512 512.':'You are a precise DevStudio AI assistant. Answer in Uzbek. Return only valid JSON: {"reply":"...","changes":[{"file":"html|css|js","content":"complete file"}]}. Return changes=[] when no file edits are requested.'},{role:'user',content:prompt}],temperature:icon?0.35:0.2,max_tokens:icon?2048:7000}),signal:AbortSignal.timeout(60000)});
  const data=await response.json().catch(()=>({}));
  if(!response.ok)throw Error(data.error?.message||'Gateway HTTP '+response.status);
  const output=data.choices?.[0]?.message?.content;
  if(!output)throw Error('Gateway bo‘sh javob qaytardi');
  return output;
 }
};
