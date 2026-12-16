// Gemini adapter with a permitted backup key. Keys stay server-side.
const keys=()=>[process.env.GEMINI_API_KEY,process.env.GEMINI_API_KEY_2].filter(Boolean);
module.exports={name:'gemini',configured:()=>keys().length>0,async generate(prompt){
 let last;
 for(const key of keys()){try{
  const model=process.env.GEMINI_MODEL||'gemini-3.5-flash-lite';
  const r=await fetch('https://generativelanguage.googleapis.com/v1beta/models/'+encodeURIComponent(model)+':generateContent?key='+encodeURIComponent(key),{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({systemInstruction:{parts:[{text:'You are DevStudio AI orchestrator coordinating 20 specialist roles. Answer in Uzbek. Return ONLY valid JSON: {"reply":"summary","changes":[{"file":"html|css|js","content":"complete file"}]}. Return empty changes when no edits needed. Keep output concise but technically sound.'}]},contents:[{role:'user',parts:[{text:prompt}]}],generationConfig:{temperature:.2,maxOutputTokens:7000,responseMimeType:'application/json'}}),signal:AbortSignal.timeout(60000)});
  const d=await r.json();if(!r.ok)throw Error(d.error?.message||'Gemini HTTP '+r.status);
  return d.candidates?.[0]?.content?.parts?.map(x=>x.text||'').join('')||'';
 }catch(e){last=e}}
 throw last||Error('Gemini key missing');
}};