const crypto = require('node:crypto');
module.exports = async (req,res) => {
res.setHeader('Cache-Control','no-store');
if(!['GET','POST','PATCH'].includes(req.method)) return res.status(405).json({error:'Method not allowed'});
const password=process.env.DASHBOARD_PASSWORD, token=process.env.GITHUB_TOKEN;
if(!password||!token) return res.status(503).json({error:'Configure DASHBOARD_PASSWORD and GITHUB_TOKEN in Vercel.'});
const supplied=req.headers['x-dashboard-password']||'';
const hash=x=>crypto.createHash('sha256').update(String(x)).digest();
if(!crypto.timingSafeEqual(hash(supplied),hash(password))) return res.status(401).json({error:'Incorrect dashboard password.'});
try {
const headers={Authorization:'Bearer '+token,Accept:'application/vnd.github+json','X-GitHub-Api-Version':'2022-11-28'};
const base='https://api.github.com/repos/tranandrew21/evernight';
if(req.method!=='GET'){
if(!String(req.headers['content-type']||'').startsWith('application/json')) return res.status(415).json({error:'JSON required'});
const input=typeof req.body==='string'?JSON.parse(req.body):req.body;
if(!input||typeof input.title!=='string'||!input.title.trim()||input.title.length>200||typeof input.body!=='string'||input.body.length>30000||!['bug','task'].includes(input.kind)||!['critical','high','medium','low'].includes(input.priority)||!['1','1.1','1.2',...Array.from({length:11},(_,i)=>String(i+2))].includes(input.phase)||!['open','closed'].includes(input.state))return res.status(400).json({error:'Invalid issue fields'});
let labels=[];let endpoint=base+'/issues';
if(req.method==='PATCH'){if(!Number.isSafeInteger(input.number)||input.number<1)return res.status(400).json({error:'Invalid issue number'});endpoint+='/'+input.number;const old=await fetch(endpoint,{headers});if(!old.ok)return res.status(old.status).json({error:'Issue lookup failed'});const issue=await old.json();if(issue.pull_request)return res.status(400).json({error:'Cannot edit pull requests'});labels=issue.labels.map(l=>l.name).filter(l=>!['bug','task'].includes(l)&&!l.startsWith('priority:')&&!l.startsWith('phase:'));}
labels.push(input.kind,'priority:'+input.priority,'phase:'+input.phase);
const payload={title:input.title.trim(),body:input.body,labels};if(req.method==='PATCH')payload.state=input.state;
const result=await fetch(endpoint,{method:req.method,headers:{...headers,'Content-Type':'application/json'},body:JSON.stringify(payload)});
if(!result.ok)return res.status(result.status).json({error:result.status===403?'GitHub token needs Issues read and write permission.':'GitHub write failed ('+result.status+')'});
const saved=await result.json();
let feedbackSync=null;
if(req.method==='PATCH'&&input.state==='closed'){
try{
const ft=process.env.GITHUB_FEEDBACK_TOKEN;if(!ft)throw Error('Feedback token missing');
const fb=(path,opts={})=>fetch('https://api.github.com/repos/tranandrew21/evernight-feedback'+path,{...opts,headers:{Authorization:'Bearer '+ft,Accept:'application/vnd.github+json','Content-Type':'application/json'},signal:AbortSignal.timeout(8000)});
const repo=await fb('');if(!repo.ok||!(await repo.json()).private)throw Error('Private repository not verified');
const marker='development:'+saved.number;let resolved=0;
for(let page=1;page<=10;page++){const rr=await fb('/issues?state=all&labels='+encodeURIComponent(marker)+'&per_page=100&page='+page);if(!rr.ok)throw Error('Feedback lookup failed');const batch=await rr.json();for(const i of batch){const labels=i.labels.map(l=>l.name);if(i.pull_request||!labels.includes(marker)||!labels.includes('review:approved'))continue;const update=await fb('/issues/'+i.number,{method:'PATCH',body:JSON.stringify({state:'closed',labels:[...labels.filter(l=>!l.startsWith('review:')),'review:resolved']})});if(!update.ok)throw Error('Feedback resolution failed');resolved++;}if(batch.length<100)break;if(page===10)throw Error('Feedback lookup capacity exceeded');}
feedbackSync={ok:true,resolved};
}catch(e){feedbackSync={ok:false,error:'Development task saved; feedback synchronization failed. Save the completed task again to retry.'};}
}
return res.status(200).json({number:saved.number,feedbackSync});
}
const issues=[];
for(let page=1;page<=20;page++){const r=await fetch(base+'/issues?state=all&per_page=100&page='+page,{headers});if(!r.ok)throw Error('GitHub access failed ('+r.status+')');const batch=await r.json();issues.push(...batch.filter(i=>!i.pull_request).map(i=>({number:i.number,title:i.title,body:i.body,state:i.state,url:i.html_url,updated:i.updated_at,labels:i.labels.map(l=>l.name)})));if(batch.length<100)break;}
const r=await fetch(base+'/readme',{headers:{...headers,Accept:'application/vnd.github.raw+json'}});const readme=r.ok?await r.text():'Documentation unavailable.';
const roadmap=[["1","Foundation","Development complete","Playable foundation delivered; remaining independent verification transferred to Phase 1.2.",[]],["1.1","Prototype refinement","Development complete; verification transferred","Animations, effects, art direction and prototype QA.",[2,3,4,5,6,7,8,9,11]],["1.2","Stabilization & Security","Conditionally approved","Director sign-off on rc3; Audit 003 rejection retained. Deferred requirements #37–39.",[12,17,21,22,23,24,25,26,27,28]],["2","Combat, World & UI Overhaul","Next milestone","Nine staged deliverables with individual acceptance gates. No implementation until authorized.",[13]],["3","Character creation & progression","Six starting classes","Character creator, appearance, class selection, abilities, stats, character slots, saving and onboarding.",[14]],["4","Equipment & mastery","Loot economy","Inventory, equipment, rarity, weapon mastery and crafting.",[]],["5","Hunter ranks","Guild progression","Rank assessments, reputation and unlock requirements.",[]],["6","Dungeon gates","Instanced encounters","Dynamic gates, party matchmaking and boss rewards.",[]],["7","Classes & awakenings","Build identity","Advanced class specializations and awakening trials.",[]],["8","Advanced abilities","Specialization","Explore original summoning and advanced class mechanics.",[]],["9","World expansion","New floors","Unlockable regions, towns, floor bosses and exploration.",[]],["10","Hidden encounters","Secrets","Rare gates, hidden quests and secret dungeons.",[]],["11","Multiplayer & raids","Social endgame","Guilds, parties, cooperative raids and social systems.",[]],["12","Launch readiness","Release","Balance, security, accessibility, performance and release approval.",[]]];
const subphases=[["2.1","Design Standards & Asset Pipeline","Approve artistic direction, Blender import reference asset, naming, dimensions, materials, budgets, architecture and UI standards.",[]],["2.2","World & Environment Overhaul","Rebuild Lumen’s Rest and Whisperwood: architecture, home, props, terrain, lighting, ambience and collision.",[18,31]],["2.3","Character & Enemy Overhaul","NPC models, player presentation, Thornwolf and Mossling rigs, locomotion, attack and death animations.",[6]],["2.4","Combat & Weapon Framework","Reusable weapons, sword combos, defense, animation, Arcane Crescent VFX, audio, camera and balance.",[5,13,20]],["2.5","Unified UI Framework","Shared theme/components, HUD, prompts, dialogue, quests, shops, notifications and Arcane Ascension.",[30,35,36,37]],["2.6","Menus & Player Experience","Title, loading, Tab system menu, settings, death and transitions; coordinate shared #13.",[33]],["2.7","Tutorial & Onboarding","Story-integrated movement, NPCs, equipment, combat practice, quest and progression.",[34]],["2.8","Optimization & Security","Rendering, memory, streaming, movement security, isolated persistence, multiplayer and latency.",[8,38,39]],["2.9","Independent QA & Approval","Independent final audit, checkpoint and creative director sign-off.",[]]];
return res.status(200).json({issues,readme,roadmap,subphases,updated:new Date().toISOString()});
}catch(e){return res.status(502).json({error:e.message});}
};