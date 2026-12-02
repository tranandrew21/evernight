const guild='1577180967141904494';
async function syncTracker(number){
try{
const token=process.env.DISCORD_TOKEN,ft=process.env.GITHUB_FEEDBACK_TOKEN;if(!token||!ft)throw Error('Configuration missing');
const request=async(url,headers,opts={})=>{const r=await fetch(url,{...opts,headers,signal:AbortSignal.timeout(7000)});if(!r.ok)throw Error('HTTP '+r.status);return r.json();};
const gh=p=>request('https://api.github.com/repos/tranandrew21/evernight-feedback'+p,{Authorization:'Bearer '+ft,Accept:'application/vnd.github+json'});
const d=(p,opts={})=>request('https://discord.com/api/v10'+p,{Authorization:'Bot '+token,'Content-Type':'application/json'},opts);
if(!(await gh('')).private)throw Error('Private repository not verified');
const issue=await gh('/issues/'+number),labels=issue.labels.map(l=>l.name);
const kind=labels.includes('feedback:bug')?'bug':labels.includes('feedback:suggestion')?'suggestion':null;if(!kind||issue.pull_request)throw Error('Invalid report');
const me=await d('/users/@me'),channels=await d('/guilds/'+guild+'/channels'),matches=channels.filter(c=>c.type===0&&c.name===(kind==='bug'?'bug-reports':'suggestions'));if(matches.length!==1)throw Error('Tracker channel missing or ambiguous');
const path='/channels/'+matches[0].id+'/messages',footer='EVERNIGHT | Tracker '+kind+':'+number;
let old,before,complete=false;
for(let page=0;page<20;page++){const batch=await d(path+'?limit=100'+(before?'&before='+before:''));old=batch.find(m=>m.author.id===me.id&&m.embeds[0]?.footer?.text===footer);if(old||batch.length<100){complete=true;break;}before=batch.at(-1).id;}
if(!complete)throw Error('Tracker history limit reached');
const styles={pending:[0xe6a23c,'Pending review'],approved:[0x5795e8,'Approved'],resolved:[0x48b879,'Resolved'],rejected:[0xd85b65,'Rejected']};
const latest=await gh('/issues/'+number),status=latest.labels.map(l=>l.name).find(l=>l.startsWith('review:'))?.slice(7)||'pending', [color,label]=styles[status]||styles.pending;
const details=kind==='bug'?{description:('**Bug title**\n'+String(latest.title||'Untitled').slice(0,150)+'\n\n**Bug details**\n'+String(latest.body||'No details provided').slice(0,1800))}:{};
const payload={embeds:[{...details,title:(kind==='bug'?'BUG REPORT':'SUGGESTION')+' #'+String(number).padStart(3,'0'),color,fields:[{name:'Status',value:label,inline:true},{name:'Source',value:'Community submission',inline:true}],footer:{text:footer}}],allowed_mentions:{parse:[]}};
if(old){if(old.embeds[0]?.fields?.[0]?.value!==label||(kind==='bug'&&old.embeds[0]?.description!==details.description))await d(path+'/'+old.id,{method:'PATCH',body:JSON.stringify(payload)});}else await d(path,{method:'POST',body:JSON.stringify({...payload,nonce:'tracker-'+number,enforce_nonce:true})});
return true;
}catch(e){console.error('Tracker synchronization failed:',e.message);return false;}
}
module.exports={syncTracker};
