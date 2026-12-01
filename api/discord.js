const crypto=require('node:crypto');
module.exports=async(req,res)=>{
res.setHeader('Cache-Control','no-store');
if(req.method!=='POST')return res.status(405).json({error:'Method not allowed'});
const password=process.env.DASHBOARD_PASSWORD;
if(!password)return res.status(503).json({error:'Dashboard not configured'});
const hash=x=>crypto.createHash('sha256').update(String(x)).digest();
if(!crypto.timingSafeEqual(hash(req.headers['x-dashboard-password']||''),hash(password)))return res.status(401).json({error:'Unauthorized'});
if(!String(req.headers['content-type']||'').startsWith('application/json'))return res.status(415).json({error:'JSON required'});
try{
const b=typeof req.body==='string'?JSON.parse(req.body):req.body;
const channels={announcements:'DISCORD_WEBHOOK_ANNOUNCEMENTS',patch:'DISCORD_WEBHOOK_PATCH_NOTES',development:'DISCORD_WEBHOOK_DEV_LOGS',status:'DISCORD_WEBHOOK_GAME_STATUS'};
if(!b||!Object.hasOwn(channels,b.channel)||typeof b.title!=='string'||!b.title.trim()||b.title.length>256||typeof b.message!=='string'||!b.message.trim()||b.message.length>4000)return res.status(400).json({error:'Invalid announcement fields'});
const url=process.env[channels[b.channel]];
if(!url)return res.status(503).json({error:'Webhook not configured for this channel'});
if(!/^https:\/\/discord\.com\/api\/webhooks\/\d+\/[A-Za-z0-9_-]+$/.test(url))return res.status(503).json({error:'Invalid webhook configuration'});
const response=await fetch(url+'?wait=true',{method:'POST',redirect:'error',headers:{'Content-Type':'application/json'},body:JSON.stringify({allowed_mentions:{parse:[]},embeds:[{title:b.title.trim(),description:b.message.trim(),color:0x9868ef,footer:{text:'EVERNIGHT | Command Center'},timestamp:new Date().toISOString()}]}),signal:AbortSignal.timeout(10000)});
if(!response.ok)return res.status(response.status===429?429:502).json({error:'Discord rejected the message ('+response.status+')'});
const sent=await response.json();return res.status(200).json({id:sent.id});
}catch(e){return res.status(502).json({error:'Delivery could not be confirmed. Check Discord before retrying.'});}
};