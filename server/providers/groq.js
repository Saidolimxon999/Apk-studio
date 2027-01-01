// Groq adapter with primary and permitted backup key.
const keys=(options={})=>options.test?[...(options.apiKeys||[])]:[...(options.apiKeys||[]),process.env.GROQ_API_KEY,process.env.GROQ_API_KEY_2].filter(Boolean);
module.exports={name:'groq',configured:()=>keys().length>0,async generate(prompt,options={}){
 const iconMode=options.format==='svg';
 const systemText=iconMode
  ? 'You are a professional vector icon designer. Return ONLY one complete valid SVG element, with no JSON, markdown fences, explanation, or text outside the SVG. Use viewBox="0 0 512 512" and self-contained vector shapes. No scripts, foreignObject, external resources, or embedded raster images.'
  : 'You are DevStudio AI orchestrator coordinating 30 specialist roles. Answer in Uzbek. Return ONLY valid JSON: {"reply":"summary","changes":[{"file":"html|css|js","content":"complete file"}]}. Return empty changes when no edits needed. Keep output concise but technically sound.';
 let last;
 for(const key of [...new Set(keys(options))]){try{
  const r=await fetch('https://api.groq.com/openai/v1/chat/completions',{method:'POST',headers:{Authorization:'Bearer '+key,'Content-Type':'application/json'},body:JSON.stringify({model:options.model||process.env.GROQ_MODEL||'llama-3.3-70b-versatile',messages:[{role:'system',content:systemText},{role:'user',content:prompt}],temperature:iconMode?.35:.2,max_tokens:iconMode?2048:7000,...(iconMode?{}:{response_format:{type:'json_object'}})}),signal:AbortSignal.timeout(60000)});
  const d=await r.json();if(!r.ok)throw Error(d.error?.message||'Groq HTTP '+r.status);
  const output=d.choices?.[0]?.message?.content||'';if(output)await options.onKeyUsed?.(key);return output;
 }catch(e){last=e;await options.onKeyError?.(key,e.message)}}
 throw last||Error('Groq key missing');
}};