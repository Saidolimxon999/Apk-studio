// OpenAI-compatible provider adapters. Secrets are read only from server environment.
const definitions={
 openai:{base:'https://api.openai.com/v1',model:'gpt-4.1-mini'},
 deepseek:{base:'https://api.deepseek.com/v1',model:'deepseek-chat'},
 mistral:{base:'https://api.mistral.ai/v1',model:'mistral-small-latest'},
 xai:{base:'https://api.x.ai/v1',model:'grok-3-mini'},
 together:{base:'https://api.together.xyz/v1',model:'meta-llama/Llama-3.3-70B-Instruct-Turbo'},
 fireworks:{base:'https://api.fireworks.ai/inference/v1',model:'accounts/fireworks/models/llama-v3p3-70b-instruct'},
 cerebras:{base:'https://api.cerebras.ai/v1',model:'llama-3.3-70b'},
 sambanova:{base:'https://api.sambanova.ai/v1',model:'Meta-Llama-3.3-70B-Instruct'},
 perplexity:{base:'https://api.perplexity.ai',model:'sonar'},
 huggingface:{base:'https://router.huggingface.co/v1',model:'meta-llama/Llama-3.3-70B-Instruct'},
 siliconflow:{base:'https://api.siliconflow.com/v1',model:'deepseek-ai/DeepSeek-V3'},
 nvidia:{base:'https://integrate.api.nvidia.com/v1',model:'meta/llama-3.1-70b-instruct'}
};
const keys=(name,options={})=>options.test?[...(options.apiKeys||[])]:[...(options.apiKeys||[]),process.env[name.toUpperCase()+'_API_KEY'],process.env[name.toUpperCase()+'_API_KEY_2']].filter((v,i,a)=>v&&a.indexOf(v)===i);
const system=icon=>'You are a precise DevStudio AI assistant. Answer in Uzbek. '+(icon?'Return only one complete self-contained SVG element with viewBox 0 0 512 512.':'Return only valid JSON: {"reply":"...","changes":[{"file":"html|css|js","content":"complete file"}]}. Return changes=[] when no file edits are requested.');
function make(name,config){return {name,configured:()=>keys(name).length>0,async listModels(apiKey){const response=await fetch(config.base+'/models',{headers:{Authorization:'Bearer '+apiKey},signal:AbortSignal.timeout(20000)});const data=await response.json().catch(()=>({}));if(!response.ok)throw Error(data.error?.message||name+' model ro‘yxati HTTP '+response.status);return (data.data||data.models||[]).map(x=>typeof x==='string'?x:x.id||x.name).filter(x=>typeof x==='string').slice(0,100)},async generate(prompt,options={}){let last;for(const key of keys(name,options)){try{const icon=options.format==='svg';const r=await fetch(config.base+'/chat/completions',{method:'POST',headers:{Authorization:'Bearer '+key,'Content-Type':'application/json'},body:JSON.stringify({model:options.model||process.env[name.toUpperCase()+'_MODEL']||config.model,messages:[{role:'system',content:system(icon)},{role:'user',content:prompt}],temperature:icon?.35:.2,max_tokens:icon?2048:7000}),signal:AbortSignal.timeout(60000)});const d=await r.json();if(!r.ok)throw Error(d.error?.message||name+' HTTP '+r.status);const out=d.choices?.[0]?.message?.content;if(!out)throw Error(name+' returned empty response');await options.onKeyUsed?.(key);return out;}catch(e){last=e;await options.onKeyError?.(key,e.message);}}throw last||Error(name+' API key missing');}}}
module.exports=Object.entries(definitions).map(([name,config])=>make(name,config));
