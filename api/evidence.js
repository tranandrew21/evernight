const crypto=require('node:crypto');
module.exports=async(req,res)=>{
res.setHeader('Cache-Control','no-store');res.setHeader('X-Content-Type-Options','nosniff');
const p=process.env.DASHBOARD_PASSWORD,t=process.env.GITHUB_TOKEN;const hash=x=>crypto.createHash('sha256').update(String(x)).digest();
if(!p||!t)return res.status(503).json({error:'Missing configuration'});
if(!crypto.timingSafeEqual(hash(req.headers['x-dashboard-password']||''),hash(p)))return res.status(401).json({error:'Unauthorized'});
const headers={Authorization:'Bearer '+t,Accept:'application/vnd.github+json','Content-Type':'application/json'};const base='https://api.github.com/repos/tranandrew21/evernight/contents/evidence';
try{
if(req.method==='POST'){const b=typeof req.body==='string'?JSON.parse(req.body):req.body;const types={gif:'image/gif',mp4:'video/mp4',webm:'video/webm',png:'image/png',jpg:'image/jpeg',webp:'image/webp',txt:'text/plain',json:'application/json',log:'text/plain'};if(!b||!types[b.ext]||typeof b.content!=='string'||b.content.length>3600000||!/^[A-Za-z0-9+/]+={0,2}$/.test(b.content))return res.status(400).json({error:'Unsupported file or size; maximum 2.5 MB'});
const bytes=Buffer.from(b.content,'base64');if(bytes.length>2500000)return res.status(400).json({error:'File too large'});
if(b.ext==='gif'&&!['GIF87a','GIF89a'].includes(bytes.subarray(0,6).toString())||b.ext==='mp4'&&bytes.subarray(4,8).toString()!=='ftyp'||b.ext==='webm'&&bytes.subarray(0,4).toString('hex')!=='1a45dfa3'||b.ext==='png'&&!bytes.subarray(0,8).equals(Buffer.from('89504e470d0a1a0a','hex'))||b.ext==='jpg'&&bytes.subarray(0,3).toString('hex')!=='ffd8ff'||b.ext==='webp'&&(bytes.subarray(0,4).toString()!=='RIFF'||bytes.subarray(8,12).toString()!=='WEBP'))return res.status(400).json({error:'Invalid image'});
const name=Date.now()+'-'+crypto.randomBytes(5).toString('hex')+'-'+String(b.name||'file').replace(/[^a-zA-Z0-9_-]/g,'_').slice(0,65)+'.'+b.ext;
const r=await fetch(base+'/'+name,{method:'PUT',headers,body:JSON.stringify({message:'Upload QA evidence '+name,content:b.content})});if(!r.ok)return res.status(r.status).json({error:'Upload failed; verify Contents read and write permission ('+r.status+')'});return res.json({name,path:'evidence/'+name});}
if(req.method!=='GET')return res.status(405).end();
const name=req.query.name;if(name){if(typeof name!=='string'||!/^[a-zA-Z0-9_.-]+$/.test(name)||name.includes('..'))return res.status(400).end();const r=await fetch(base+'/'+name,{headers:{...headers,Accept:'application/vnd.github.raw+json'}});if(!r.ok)return res.status(r.status).end();const ext=name.split('.').pop();res.setHeader('Content-Type',({gif:'image/gif',mp4:'video/mp4',webm:'video/webm',png:'image/png',jpg:'image/jpeg',webp:'image/webp'})[ext]||'application/octet-stream');return res.send(Buffer.from(await r.arrayBuffer()));}
const r=await fetch(base,{headers});if(r.status===404)return res.json({files:[]});if(!r.ok)return res.status(r.status).json({error:'Evidence listing failed'});const files=await r.json();return res.json({files:files.filter(x=>x.type==='file').map(x=>({name:x.name,size:x.size,path:x.path}))});
}catch(e){return res.status(502).json({error:'Evidence request failed'});}
};