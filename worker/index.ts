export interface Env {
  DB?: D1Database
  ASSETS?: Fetcher
  AI?: { run: (model: string, input: Record<string, unknown>) => Promise<any> }
}
const json=(data:unknown,status=200)=>new Response(JSON.stringify(data),{status,headers:{'content-type':'application/json; charset=utf-8','cache-control':'no-store'}})
const cors=(response:Response)=>response
export default {
 async fetch(request:Request,env:Env):Promise<Response>{
  const url=new URL(request.url)
  if(request.method==='OPTIONS')return new Response(null,{headers:{'access-control-allow-origin':'*','access-control-allow-methods':'POST, GET, OPTIONS','access-control-allow-headers':'content-type'}})
  if(url.pathname==='/api/health')return json({ok:true,service:'pixelforge-api',ai:!!env.AI})
  if(url.pathname==='/api/auth/status'&&request.method==='GET')return json({ok:true,enabled:false,authenticated:false,user:null,message:'Authentication is not configured yet.'})
  if(url.pathname==='/api/ai/generate'&&request.method==='POST'){
   if(!env.AI)return json({error:'Workers AI is not bound. Add an AI binding to the Cloudflare Worker and redeploy.'},503)
   try{
    const body=await request.json() as {prompt?:string;html?:string;css?:string}
    const prompt=String(body.prompt||'').trim()
    if(!prompt)return json({error:'Please describe the website change.'},400)
    if(prompt.length>1800)return json({error:'Prompt is too long (maximum 1800 characters).'},400)
    const input=`You are PixelForge, an expert web designer and front-end developer. Modify the supplied website according to the user request. Return ONLY valid JSON with exactly two string properties: html and css. No markdown fences. Keep semantic, accessible responsive HTML. Do not add scripts, forms that submit data, external tracking, or remote assets. Keep the design polished and mobile responsive. User request: ${prompt}\nCurrent HTML:\n${String(body.html||'').slice(0,9000)}\nCurrent CSS:\n${String(body.css||'').slice(0,9000)}`
    const result=await env.AI.run('@cf/zai-org/glm-4.7-flash',{messages:[{role:'system',content:'Return valid JSON only. Never include markdown.'},{role:'user',content:input}],max_tokens:3500,temperature:0.35})
    const raw=String(result?.response||result?.result||result?.choices?.[0]?.message?.content||'').trim().replace(/^```(?:json)?/i,'').replace(/```$/,'').trim()
    const parsed=JSON.parse(raw)
    if(typeof parsed.html!=='string'||typeof parsed.css!=='string')throw new Error('AI returned an invalid website document.')
    return json({html:parsed.html,css:parsed.css,message:'AI design applied successfully.'})
   }catch(error){console.error('PixelForge AI generation failed:',error);return json({error:error instanceof Error?error.message:'AI generation failed. Please try again.'},502)}
  }
  if(url.pathname.startsWith('/api/'))return json({error:'API route not found'},404)
  if(env.ASSETS)return env.ASSETS.fetch(request)
  return json({error:'Static assets binding is not configured'},503)
 }
}


