const crypto = require('node:crypto');
module.exports = async (req,res) => {
res.setHeader('Cache-Control','no-store');
if(req.method!=='GET') return res.status(405).json({error:'Method not allowed'});
const password=process.env.DASHBOARD_PASSWORD, token=process.env.GITHUB_TOKEN;
if(!password||!token) return res.status(503).json({error:'Configure DASHBOARD_PASSWORD and GITHUB_TOKEN in Vercel.'});
const supplied=req.headers['x-dashboard-password']||'';
const hash=x=>crypto.createHash('sha256').update(String(x)).digest();
if(!crypto.timingSafeEqual(hash(supplied),hash(password))) return res.status(401).json({error:'Incorrect dashboard password.'});
try {
const headers={Authorization:'Bearer '+token,Accept:'application/vnd.github+json','X-GitHub-Api-Version':'2022-11-28'};
const base='https://api.github.com/repos/tranandrew21/evernight';
const issues=[];
for(let page=1;page<=20;page++){const r=await fetch(base+'/issues?state=all&per_page=100&page='+page,{headers});if(!r.ok)throw Error('GitHub access failed ('+r.status+')');const batch=await r.json();issues.push(...batch.filter(i=>!i.pull_request).map(i=>({number:i.number,title:i.title,body:i.body,state:i.state,url:i.html_url,updated:i.updated_at,labels:i.labels.map(l=>l.name)})));if(batch.length<100)break;}
const r=await fetch(base+'/readme',{headers:{...headers,Accept:'application/vnd.github.raw+json'}});const readme=r.ok?await r.text():'Documentation unavailable.';
return res.status(200).json({issues,readme,updated:new Date().toISOString()});
}catch(e){return res.status(502).json({error:e.message});}
};