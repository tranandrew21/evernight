const crypto=require('node:crypto');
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
return reply('This feature is not migrated yet. Contact staff.');
}catch{return res.status(400).end();}
};
module.exports.config={api:{bodyParser:false}};
