// OpenRouter adapter with primary and permitted backup key.
const keys=()=>[process.env.OPENROUTER_API_KEY,process.env.OPENROUTER_API_KEY_2].filter(Boolean);
module.exports={name:'openrouter',configured:()=>keys().length>0,async generate(prompt){
 let last;
 for(const key of keys()){try{
  const r=await fetch('https://openrouter.ai/api/v1/chat/completions',{method:'POST',headers:{Authorization:'Bearer '+key,'Content-Type':'application/json','HTTP-Referer':process.env.APP_PUBLIC_URL||'https://saidolimxon999.github.io/Apk-studio/','X-Title':'DevStudio AI'},body:JSON.stringify({model:process.env.OPENROUTER_MODEL||'openrouter/free',messages:[{role:'system',content:'You are DevStudio AI orchestrator coordinating 20 specialist roles. Answer in Uzbek. Return ONLY valid JSON: {"reply":"summary","changes":[{"file":"html|css|js","content":"complete file"}]}. Return empty changes when no edits needed. Keep output concise but technically sound.'},{role:'user',content:prompt}],temperature:.2,max_tokens:7000}),signal:AbortSignal.timeout(60000)});
  const d=await r.json();if(!r.ok)throw Error(d.error?.message||'OpenRouter HTTP '+r.status);
  return d.choices?.[0]?.message?.content||'';
 }catch(e){last=e}}
 throw last||Error('OpenRouter key missing');
}};