const crypto=require('node:crypto');
const {waitUntil}=require('@vercel/functions');
module.exports=async(req,res)=>{
if(req.method!=='POST')return res.status(405).end();
const key=process.env.DISCORD_PUBLIC_KEY;
if(!/^[a-f0-9]{64}$/i.test(key||''))return res.status(503).end();
try{
const chunks=[];for await(const chunk of req)chunks.push(Buffer.from(chunk));const raw=Buffer.concat(chunks);
const sig=req.headers['x-signature-ed25519'],ts=req.headers['x-signature-timestamp'];
if(!/^[a-f0-9]{128}$/i.test(sig||'')||!/^\d+$/.test(ts||'')||Math.abs(Date.now()/1000-Number(ts))>300)return res.status(401).end();
const pub=crypto.createPublicKey({key:Buffer.concat([Buffer.from('302a300506032b6570032100','hex'),Buffer.from(key,'hex')]),format:'der',type:'spki'});
if(!crypto.verify(null,Buffer.concat([Buffer.from(ts),raw]),pub,Buffer.from(sig,'hex')))return res.status(401).end();
const i=JSON.parse(raw.toString('utf8'));
if(i.type===1)return res.status(200).json({type:1});
const reply=content=>res.status(200).json({type:4,data:{content,flags:64,allowed_mentions:{parse:[]}}});
if(i.guild_id!=='1577180967141904494')return reply('This interaction is not available here.');
if(i.type===2&&i.data?.name==='serverless-test')return reply('Evernight serverless connection successful.');
const titles={status:'Game status',roadmap:'Development roadmap',lore:'World lore',progress:'Development progress',patchnotes:'Patch notes'};
if(i.type===2&&Object.hasOwn(titles,i.data?.name)){
let payload;
try{const rr=await fetch('https://evernight-zeta.vercel.app/api/public-game',{signal:AbortSignal.timeout(1800),redirect:'error'});if(!rr.ok)throw Error();const data=await rr.json(),value=data[i.data.name];if(typeof value!=='string'||!value.trim()||value.length>4000)throw Error();payload={embeds:[{title:'✦ '+titles[i.data.name],description:value,color:0x9b59f5,footer:{text:'EVERNIGHT • Official Roblox MMORPG'}}],allowed_mentions:{parse:[]}};}catch{payload={content:'Live public information is temporarily unavailable.',allowed_mentions:{parse:[]}};}
return res.status(200).json({type:4,data:{...payload,flags:64}});
}
if(i.type===2&&['help','bugreport','suggest','reportstatus'].includes(i.data?.name)){
if(!process.env.DISCORD_TOKEN)return reply('Serverless configuration incomplete.');
const work=async()=>{
const discord=async path=>{const r=await fetch('https://discord.com/api/v10'+path,{headers:{Authorization:'Bot '+process.env.DISCORD_TOKEN},signal:AbortSignal.timeout(5000)});if(!r.ok)throw Error('Discord lookup failed');return r.json();};
if(i.data.name==='help'){const channels=await discord('/guilds/'+i.guild_id+'/channels');const ch=channels.find(c=>c.name==='support-info'&&c.type===0);return ch?'Visit <#'+ch.id+'>.':'Channel unavailable.';}
const roles=await discord('/guilds/'+i.guild_id+'/roles');const perms=BigInt(i.member?.permissions||'0');if(!(perms&40n)&&!roles.some(r=>i.member?.roles?.includes(r.id)&&['Adventurer','Founder','Moderator','Game Master'].includes(r.name)))return 'Awaken first to use feedback commands.';
const kind={bugreport:'bug',suggest:'suggestion',reportstatus:'status'}[i.data.name],opts=Object.fromEntries((i.data.options||[]).map(o=>[o.name,o.value]));
const payload={kind,user:i.member.user.id,...(kind==='status'?{number:opts.number}:{title:opts.title,details:opts.details})};
const rr=await fetch('https://evernight-zeta.vercel.app/api/feedback-bot',{method:'POST',redirect:'error',headers:{'Content-Type':'application/json','x-feedback-secret':process.env.FEEDBACK_BOT_SECRET||''},body:JSON.stringify(payload),signal:AbortSignal.timeout(25000)});const j=await rr.json();
if(!rr.ok)return rr.status===404?'Report not found.':rr.status===429?'Wait one minute between submissions.':'Feedback request failed. Contact staff before retrying.';
return 'Report #'+j.number+' — '+j.status+'.'+(kind==='status'?'':' Use /reportstatus to check your report.'+(j.trackerSync===false?' Report saved; public tracker update failed. Contact staff.':''));
};
waitUntil((async()=>{let content;try{content=await work();}catch{content='Request could not be confirmed. Contact staff before retrying.';}const rr=await fetch('https://discord.com/api/v10/webhooks/'+i.application_id+'/'+i.token+'/messages/@original',{method:'PATCH',headers:{'Content-Type':'application/json'},body:JSON.stringify({content,allowed_mentions:{parse:[]}}),signal:AbortSignal.timeout(8000)});if(!rr.ok)console.error('Interaction completion failed',rr.status);})().catch(()=>console.error('Interaction completion unavailable')));
return res.status(200).json({type:5,data:{flags:64}});
}
return reply('This feature is not migrated yet. Contact staff.');
}catch{return res.status(400).end();}
};
module.exports.config={api:{bodyParser:false}};
