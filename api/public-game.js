const crypto=require('node:crypto');
const keys=['status','roadmap','lore','progress','patchnotes'];
const endpoint='https://api.github.com/repos/tranandrew21/evernight/contents/public-game.json';
const hash=x=>crypto.createHash('sha256').update(String(x)).digest();
module.exports=async(req,res)=>{
res.setHeader('Cache-Control','no-store');
if(!['GET','PUT'].includes(req.method))return res.status(405).json({error:'Method not allowed'});
const token=process.env.GITHUB_TOKEN,password=process.env.DASHBOARD_PASSWORD;
if(req.method==='PUT'&&(!password||!crypto.timingSafeEqual(hash(req.headers['x-dashboard-password']||''),hash(password))))return res.status(401).json({error:'Unauthorized'});
if(!token)return res.status(503).json({error:'GitHub connection not configured'});
const headers={Authorization:'Bearer '+token,Accept:'application/vnd.github+json','X-GitHub-Api-Version':'2022-11-28'};
try{
const response=await fetch(endpoint+'?ref=main',{headers,cache:'no-store',signal:AbortSignal.timeout(8000)});
if(!response.ok)return res.status(502).json({error:'Public information lookup failed'});
const file=await response.json();
const raw=JSON.parse(Buffer.from(file.content,'base64').toString('utf8'));
if(req.method==='GET'){
const data=Object.fromEntries(keys.map(k=>[k,typeof raw[k]==='string'?raw[k]:'']));
if(password&&crypto.timingSafeEqual(hash(req.headers['x-dashboard-password']||''),hash(password)))data.revision=file.sha;
return res.status(200).json(data);
}
if(!String(req.headers['content-type']||'').startsWith('application/json'))return res.status(415).json({error:'JSON required'});
let input;try{input=typeof req.body==='string'?JSON.parse(req.body):req.body}catch{return res.status(400).json({error:'Invalid JSON'})}
if(!input||keys.some(k=>typeof input[k]!=='string'||!input[k].trim()||input[k].length>3500))return res.status(400).json({error:'Each field must contain 1–3500 characters'});
if(input.revision!==file.sha)return res.status(409).json({error:'Content changed. Reload before saving.'});
const data=Object.fromEntries(keys.map(k=>[k,input[k].trim()]));
const saved=await fetch(endpoint,{method:'PUT',headers:{...headers,'Content-Type':'application/json'},body:JSON.stringify({message:'Update approved public Discord information',branch:'main',sha:file.sha,content:Buffer.from(JSON.stringify(data,null,2)+'\n').toString('base64')}),signal:AbortSignal.timeout(8000)});
if(!saved.ok)return res.status(saved.status===409?409:502).json({error:saved.status===403?'GitHub token needs Contents read and write permission.':'Save failed ('+saved.status+'). Reload before retrying.'});
const result=await saved.json();return res.status(200).json({...data,revision:result.content.sha});
}catch{return res.status(502).json({error:'Public information service unavailable. Reload before retrying.'})}
};