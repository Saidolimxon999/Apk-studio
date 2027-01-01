// Gemini adapter: supports up to 20 server-side keys with legacy env compatibility.
// Keys must be configured as GEMINI_API_KEY_1 ... GEMINI_API_KEY_20 in Render.
const keys=(options={})=>{
 const list=[...(options.apiKeys||[])];if(options.test)return list.slice(0,20);
 for(let i=1;i<=20;i++){const value=process.env['GEMINI_API_KEY_'+i];if(value&&value.trim())list.push(value.trim())}
 // Backward compatibility for the original unnumbered and _2 variables.
 for(const value of [process.env.GEMINI_API_KEY,process.env.GEMINI_API_KEY_2])if(value&&value.trim()&&!list.includes(value.trim()))list.push(value.trim());
 return list.slice(0,20);
};
module.exports={name:'gemini',configured:()=>keys().length>0,async generate(prompt,options={}){
 const iconMode=options.format==='svg';
 const systemText=iconMode
  ? 'You are a professional vector icon designer. Return ONLY one complete, valid SVG element. No JSON, markdown fences, explanations, or text outside the SVG. Use a 512 by 512 viewBox, self-contained vector shapes, accessible contrast, and a polished app-icon composition. Do not use scripts, foreignObject, external resources, or embedded raster images.'
  : 'You are DevStudio AI orchestrator coordinating 30 specialist roles. Answer in Uzbek. Return ONLY valid JSON: {"reply":"summary","changes":[{"file":"html|css|js","content":"complete file"}]}. Return empty changes when no edits needed. Keep output concise but technically sound.';
 let last;
 for(const key of keys(options)){try{
  const model=options.model||process.env.GEMINI_MODEL||'gemini-2.5-flash';
  const r=await fetch('https://generativelanguage.googleapis.com/v1beta/models/'+encodeURIComponent(model)+':generateContent?key='+encodeURIComponent(key),{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({systemInstruction:{parts:[{text:systemText}]},contents:[{role:'user',parts:[{text:prompt},...(Array.isArray(options.inlineParts)?options.inlineParts:[])]}],generationConfig:{temperature:iconMode?.35:.2,maxOutputTokens:iconMode?2048:7000,...(iconMode?{}:{responseMimeType:'application/json'})}}),signal:AbortSignal.timeout(60000)});
  const d=await r.json();if(!r.ok)throw Error(d.error?.message||'Gemini HTTP '+r.status);
  const output=d.candidates?.[0]?.content?.parts?.map(x=>x.text||'').join('')||'';if(output)await options.onKeyUsed?.(key);return output;
 }catch(e){last=e;await options.onKeyError?.(key,e.message)}}
 throw last||Error('Gemini key missing');
}};