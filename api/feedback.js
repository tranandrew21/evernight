const crypto=require('node:crypto');
const base='https://api.github.com/repos/tranandrew21/evernight-feedback';
const hash=x=>crypto.createHash('sha256').update(String(x)).digest();
module.exports=async(req,res)=>{
res.setHeader('Cache-Control','no-store');
const token=process.env.GITHUB_FEEDBACK_TOKEN,password=process.env.DASHBOARD_PASSWORD;
if(!token||!password)return res.status(503).json({error:'Feedback integration not configured'});
if(!crypto.timingSafeEqual(hash(req.headers['x-dashboard-password']||''),hash(password)))return res.status(401).json({error:'Unauthorized'});
if(!['GET','PATCH'].includes(req.method))return res.status(405).json({error:'Method not allowed'});
const headers={Authorization:'Bearer '+token,Accept:'application/vnd.github+json','X-GitHub-Api-Version':'2022-11-28'};
const call=(path,options={})=>fetch(base+path,{...options,headers:{...headers,...options.headers},signal:AbortSignal.timeout(8000)});
try{
const repo=await call('');
if(!repo.ok||!(await repo.json()).private)return res.status(503).json({error:'Private feedback repository access not verified'});
if(req.method==='GET'){
const items=[];
for(let page=1;page<=10;page++){const r=await call('/issues?state=all&per_page=100&page='+page);if(!r.ok)return res.status(502).json({error:'Feedback lookup failed'});const batch=await r.json();items.push(...batch.filter(i=>!i.pull_request).map(i=>({number:i.number,title:i.title,body:i.body,state:i.state,labels:i.labels.map(l=>l.name)})));if(batch.length<100)break;}
return res.status(200).json({items});
}
if(!String(req.headers['content-type']||'').startsWith('application/json'))return res.status(415).json({error:'JSON required'});
const b=typeof req.body==='string'?JSON.parse(req.body):req.body;
if(!b||!Number.isSafeInteger(b.number)||b.number<1||!['pending','approved','rejected','resolved'].includes(b.status))return res.status(400).json({error:'Invalid review'});
const path='/issues/'+b.number,old=await call(path);if(!old.ok)return res.status(404).json({error:'Report not found'});const issue=await old.json();if(issue.pull_request)return res.status(400).json({error:'Invalid report'});
const labels=issue.labels.map(l=>l.name).filter(l=>!l.startsWith('review:'));labels.push('review:'+b.status);
const saved=await call(path,{method:'PATCH',headers:{'Content-Type':'application/json'},body:JSON.stringify({labels,state:['rejected','resolved'].includes(b.status)?'closed':'open'})});
if(!saved.ok)return res.status(502).json({error:'Review save failed'});return res.status(200).json({number:b.number,status:b.status});
}catch{return res.status(502).json({error:'Feedback service unavailable'})}
};