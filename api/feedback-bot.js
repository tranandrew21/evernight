const {syncTracker}=require('../lib/discord-tracker');
const crypto=require('node:crypto');
const hash=x=>crypto.createHash('sha256').update(String(x)).digest();
module.exports=async(req,res)=>{
res.setHeader('Cache-Control','no-store');
const secret=process.env.FEEDBACK_BOT_SECRET,token=process.env.GITHUB_FEEDBACK_TOKEN;
if(!secret||!token)return res.status(503).json({error:'Not configured'});
if(!crypto.timingSafeEqual(hash(req.headers['x-feedback-secret']||''),hash(secret)))return res.status(401).json({error:'Unauthorized'});
if(req.method!=='POST')return res.status(405).json({error:'Method not allowed'});
try{
const b=typeof req.body==='string'?JSON.parse(req.body):req.body;
if(!b|| (b.kind!=='tracker' && !/^\d{17,20}$/.test(b.user))||!['bug','suggestion','status','tracker'].includes(b.kind))return res.status(400).json({error:'Invalid request'});
const base='https://api.github.com/repos/tranandrew21/evernight-feedback',headers={Authorization:'Bearer '+token,Accept:'application/vnd.github+json','Content-Type':'application/json'};
const call=(p,o={})=>fetch(base+p,{...o,headers,signal:AbortSignal.timeout(7000)});
const repo=await call('');if(!repo.ok||!(await repo.json()).private)return res.status(503).json({error:'Private storage unavailable'});
if(b.kind==='tracker'){
const items=[];for(let page=1;page<=10;page++){const r=await call('/issues?state=all&per_page=100&page='+page);if(!r.ok)return res.status(502).json({error:'Tracker lookup failed'});const batch=await r.json();for(const i of batch){if(i.pull_request)continue;const labels=i.labels.map(l=>l.name),kind=labels.includes('feedback:bug')?'bug':labels.includes('feedback:suggestion')?'suggestion':null;if(!kind)continue;const status=labels.find(l=>l.startsWith('review:'))?.slice(7)||'pending';items.push({number:i.number,kind,status});}if(batch.length<100)break;if(page===10)return res.status(503).json({error:'Tracker capacity exceeded'});}
return res.status(200).json({items});}
const marker='discord-owner:'+b.user;
if(b.kind==='status'){
if(!Number.isSafeInteger(b.number)||b.number<1)return res.status(400).json({error:'Invalid number'});
const r=await call('/issues/'+b.number);if(!r.ok)return res.status(404).json({error:'Report not found'});
const i=await r.json();if(i.pull_request||!i.labels.some(l=>l.name===marker))return res.status(404).json({error:'Report not found'});
return res.status(200).json({number:i.number,status:i.labels.find(l=>l.name.startsWith('review:'))?.name.slice(7)||'pending'});
}
if(typeof b.title!=='string'||!b.title.trim()||b.title.length>150||typeof b.details!=='string'||!b.details.trim()||b.details.length>1800)return res.status(400).json({error:'Invalid fields'});
const recent=await call('/issues?state=all&labels='+encodeURIComponent(marker)+'&per_page=1&sort=created&direction=desc');if(!recent.ok)return res.status(502).json({error:'Cooldown check unavailable'});
const items=await recent.json();if(items.some(i=>Date.now()-Date.parse(i.created_at)<60000))return res.status(429).json({error:'Wait one minute between submissions'});
const saved=await call('/issues',{method:'POST',body:JSON.stringify({title:b.title.trim(),body:b.details.trim(),labels:[marker,'review:pending','feedback:'+b.kind]})});
if(!saved.ok)return res.status(502).json({error:'Submission not confirmed; contact staff before retrying'});
const i=await saved.json();const trackerSync=await syncTracker(i.number);return res.status(200).json({number:i.number,status:'pending',trackerSync});
}catch{return res.status(502).json({error:'Feedback service unavailable'})}
};