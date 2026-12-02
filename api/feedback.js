const {syncTracker}=require('../lib/discord-tracker');
const crypto=require('node:crypto');
const base='https://api.github.com/repos/tranandrew21/evernight-feedback';
const hash=x=>crypto.createHash('sha256').update(String(x)).digest();
module.exports=async(req,res)=>{
res.setHeader('Cache-Control','no-store');
const token=process.env.GITHUB_FEEDBACK_TOKEN,password=process.env.DASHBOARD_PASSWORD;
if(!token||!password)return res.status(503).json({error:'Feedback integration not configured'});
if(!crypto.timingSafeEqual(hash(req.headers['x-dashboard-password']||''),hash(password)))return res.status(401).json({error:'Unauthorized'});
if(!['GET','PATCH','POST'].includes(req.method))return res.status(405).json({error:'Method not allowed'});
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
if(req.method==='POST'){
if(!b||!Number.isSafeInteger(b.number)||b.number<1||typeof b.title!=='string'||!b.title.trim()||b.title.length>200||typeof b.body!=='string'||!b.body.trim()||b.body.length>20000||!['critical','high','medium','low'].includes(b.priority)||!['1','1.1','1.2',...Array.from({length:11},(_,i)=>String(i+2))].includes(b.phase))return res.status(400).json({error:'Invalid development task'});
const old=await call('/issues/'+b.number);if(!old.ok)return res.status(404).json({error:'Report not found'});const issue=await old.json();const labels=issue.labels.map(l=>l.name);if(issue.pull_request||!labels.includes('review:approved'))return res.status(409).json({error:'Only approved feedback can be promoted'});
const publicToken=process.env.GITHUB_TOKEN;if(!publicToken)return res.status(503).json({error:'Development integration not configured'});
const pub=(path,opts={})=>fetch('https://api.github.com/repos/tranandrew21/evernight'+path,{...opts,headers:{Authorization:'Bearer '+publicToken,Accept:'application/vnd.github+json','Content-Type':'application/json'},signal:AbortSignal.timeout(8000)});
const marker='<!-- evernight-feedback:'+crypto.createHmac('sha256',password).update(String(b.number)).digest('hex')+' -->';
let number;for(let page=1;page<=20;page++){const rr=await pub('/issues?state=all&per_page=100&page='+page);if(!rr.ok)return res.status(502).json({error:'Development duplicate check failed'});const batch=await rr.json();const match=batch.find(i=>!i.pull_request&&(i.body||'').includes(marker));if(match){number=match.number;break;}if(batch.length<100)break;if(page===20)return res.status(503).json({error:'Development lookup capacity exceeded'});}
if(!number){const rr=await pub('/issues',{method:'POST',body:JSON.stringify({title:b.title.trim(),body:b.body.trim()+'\n\n'+marker,labels:[labels.includes('feedback:bug')?'bug':'task','priority:'+b.priority,'phase:'+b.phase]})});if(!rr.ok)return res.status(502).json({error:'Development task creation failed'});number=(await rr.json()).number;}
const linked=await call('/issues/'+b.number,{method:'PATCH',headers:{'Content-Type':'application/json'},body:JSON.stringify({labels:[...labels.filter(l=>!l.startsWith('development:')),'development:'+number]})});
return res.status(200).json({number,linked:linked.ok});
}
if(!b||!Number.isSafeInteger(b.number)||b.number<1||!['pending','approved','rejected','resolved'].includes(b.status))return res.status(400).json({error:'Invalid review'});
const path='/issues/'+b.number,old=await call(path);if(!old.ok)return res.status(404).json({error:'Report not found'});const issue=await old.json();if(issue.pull_request)return res.status(400).json({error:'Invalid report'});
const labels=issue.labels.map(l=>l.name).filter(l=>!l.startsWith('review:'));labels.push('review:'+b.status);
const saved=await call(path,{method:'PATCH',headers:{'Content-Type':'application/json'},body:JSON.stringify({labels,state:['rejected','resolved'].includes(b.status)?'closed':'open'})});
if(!saved.ok)return res.status(502).json({error:'Review save failed'});const trackerSync=await syncTracker(b.number);return res.status(200).json({number:b.number,status:b.status,trackerSync});
}catch{return res.status(502).json({error:'Feedback service unavailable'})}
};