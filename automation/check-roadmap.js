const assert=require('node:assert/strict');
const r=require('../docs/shared-context/ROADMAP_STATUS.json');
const statuses=new Set(['accepted','conditional','review','active','blocked','deferred','design','planned']);
const ids=new Set();
for(const x of r.items){assert(x.id&&!ids.has(x.id),'Duplicate/missing ID');ids.add(x.id);assert(statuses.has(x.status),x.id+' invalid status');for(const k of ['team','title','detail','evidence'])assert(typeof x[k]==='string'&&x[k].trim(),x.id+' missing '+k);}
for(const k of ['assignmentId','nextId'])assert(ids.has(r.currentMilestone[k]),'Unknown current milestone '+k);
for(const m of r.releaseSchedule.milestones){assert(/^\d{4}-\d{2}-\d{2}$/.test(m.due)&&m.start<=m.due,'Invalid dates');for(const id of m.ids){assert(ids.has(id),'Unknown schedule ID '+id);assert.equal(r.items.find(x=>x.id===id).targetDue,m.due,'Deadline mismatch '+id);}}
console.log('Roadmap validation passed: '+ids.size+' milestones');
