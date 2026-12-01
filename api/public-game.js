const data=require('../public-game.json');
module.exports=(req,res)=>{
res.setHeader('Cache-Control','public, max-age=0, s-maxage=60');
if(req.method!=='GET')return res.status(405).json({error:'Method not allowed'});
return res.status(200).json(data);
};