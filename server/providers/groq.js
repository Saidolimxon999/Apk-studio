// Groq adapter with primary and permitted backup key.
const keys=()=>[process.env.GROQ_API_KEY,process.env.GROQ_API_KEY_2].filter(Boolean);
module.exports={name:'groq',configured:()=>keys().length>0,async generate(prompt){
 let last;
 for(const key of keys()){try{
  const r=await fetch('https://api.groq.com/openai/v1/chat/completions',{method:'POST',headers:{Authorization:'Bearer '+key,'Content-Type':'application/json'},body:JSON.stringify({model:process.env.GROQ_MODEL||'llama-3.3-70b-versatile',messages:[{role:'system',content:'You are DevStudio AI orchestrator coordinating 20 specialist roles. Answer in Uzbek. Return ONLY valid JSON: {"reply":"summary","changes":[{"file":"html|css|js","content":"complete file"}]}. Return empty changes when no edits needed. Keep output concise but technically sound.'},{role:'user',content:prompt}],temperature:.2,max_tokens:7000,response_format:{type:'json_object'}}),signal:AbortSignal.timeout(60000)});
  const d=await r.json();if(!r.ok)throw Error(d.error?.message||'Groq HTTP '+r.status);
  return d.choices?.[0]?.message?.content||'';
 }catch(e){last=e}}
 throw last||Error('Groq key missing');
}};