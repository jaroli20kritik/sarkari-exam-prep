// Run with: npm run check
import assert from'node:assert/strict'
import{readdirSync,readFileSync}from'node:fs'
import{BANK,tpls,getQ,COVER,dayset,READY_DAYS,pick,addDay,fill,weave,WRITTEN,COMPUTED}from'../src/lib/questions'
import{SYL,SUBJ,SUBJECTS}from'../src/data/syllabus'
import{EXAMS}from'../src/data/exams'
import{start,score,type Attempt}from'../src/lib/score'
import{record,fresh,GAPS,valid}from'../src/lib/store'
import{planDay,dayInfo,addDays}from'../src/lib/plan'
const ok=(n:string)=>console.log('ok  '+n)
for(const f of readdirSync('content/days').filter(f=>/^day-\d{3}\.txt$/.test(f)).sort())addDay(Number(f.slice(4,7)),readFileSync('content/days/'+f,'utf8').split('\n').filter(l=>l.trim()&&!l.startsWith('#')))
READY_DAYS.forEach((d,i)=>assert.equal(d,i+1,'daily files must run in order without gaps'))
let g=0;for(const t of tpls.values())for(let i=0;i<400;i++){const q=getQ(`g.${t.id}.${i}`)!;g++;const m=`${q.id}: ${q.q}`
  assert.equal(new Set(q.o).size,4,m);assert.ok(q.a>=0&&q.a<4,m);if(q.chk!==undefined)assert.equal(q.chk,q.o[q.a],m);assert.ok(!/undefined|NaN|Infinity|BAD/.test(JSON.stringify(q)),m);for(const k of[q.ex,q.w,q.trick,q.h])assert.ok(k,m);if(q.s==='maths')assert.ok(q.f,m)}
ok(`${g} generated questions: answers match a second calculation`)
const seen=new Set<string>();for(const q of BANK){const k=(q.q+q.o.join()).toLowerCase().replace(/[^\p{L}\p{M}\p{N}+*%#'.²]/gu,'')+(q.h??'');assert.ok(!seen.has(k),q.id);seen.add(k);assert.equal(new Set(q.o).size,4,q.id);assert.ok(q.ex&&q.w&&q.trick&&[1,2,3].includes(q.d),q.id);if(!['english','hindi'].includes(q.s))assert.ok(q.h,q.id);if(q.s==='current')assert.ok(q.url&&/^2026-/.test(q.date!),q.id)}
ok(`${BANK.length} written questions: complete, no duplicates`)
const val=(x:string)=>Number(x.split('|')[0].replace(/[₹,\s]/g,'').match(/^-?\d+(\.\d+)?/)?.[0])
for(const q of BANK.filter(q=>/^d\d/.test(q.id))){const m=`${q.id}: ${q.q}`
  assert.ok(!/~|undefined/.test(JSON.stringify(q)),m)
  if(q.s==='maths'){assert.ok(q.f,m+' needs a formula');assert.ok(q.calc,m+' needs a calc expression')}
  if(q.calc){assert.match(q.calc,/^[\d\s+\-*/().,%a-zA-Z]+$/,m);const words=q.calc.match(/[a-zA-Z][\w.]*/g)??[];assert.ok(words.every(w=>/^Math\.(sqrt|cbrt|pow|abs|floor|ceil|round|PI|hypot|log2)$/.test(w)),m)
    const v=Function(`return (${q.calc})`)();assert.ok(Math.abs(v-val(q.o[q.a]))<0.011,`${m} calc ${v}, correct option ${q.o[q.a]}`);q.o.forEach((x,i)=>i!==q.a&&assert.ok(Math.abs(v-val(x))>=0.011||Number.isNaN(val(x))||x.includes('/')||x.includes(':'),`${m} another option equals the answer`))}}
const tok=(q:any)=>new Set((q.q+' '+q.o.join(' ')).toLowerCase().split(/[^\p{L}\p{M}\p{N}]+/u).filter(Boolean))
const T=BANK.map(q=>[q,tok(q)]as const);for(let i=0;i<T.length;i++)for(let j=0;j<i;j++){const[a,x]=T[i],[b,y]=T[j];if(a.s!==b.s||a.s==='maths'||a.s==='reasoning')continue;let k=0;for(const w of x)if(y.has(w))k++;assert.ok(k/(x.size+y.size-k)<.8,`${a.id} is too close to ${b.id}: ${a.q}`)}
ok('daily questions: calculations agree and no near-copies')
const S=new Set(SYL.map(x=>`${x.s}|${x.ch}|${x.t}`));for(const c of COVER)assert.ok(S.has(c),c);ok('every question maps to a syllabus topic')
for(const d of READY_DAYS){const x=dayset(d)!;assert.equal(new Set(x).size,x.length);assert.equal(new Set(x.map(i=>{const q=getQ(i)!;return q.q+q.o.join()})).size,x.length);for(const s of SUBJECTS)assert.equal(x.filter(i=>getQ(i)!.s===s).length,d===1?SUBJ[s].quota:WRITTEN[s]+(COMPUTED[s]??0),`day ${d} ${s}`)
  const all=d===1?x:weave(x,fill(d,[],{}));assert.equal(all.length,200);assert.equal(new Set(all).size,200)}ok(`${READY_DAYS.length} published day(s): exactly 200 different questions each, correct quotas`)
for(const e of EXAMS)for(const p of e.papers){const a=start(p,3);p.secs.forEach((s,i)=>assert.equal(a.secs[i].ids.length,Object.values(s.mix).reduce((x,y)=>x+y!,0),p.id))}ok('all exam papers fill completely')
// hand-worked scoring
const mk=(marks:number,neg:number,optE:boolean,r:number,w:number,e:number,b:number):Attempt=>{const ids=pick({s:'maths',n:r+w+e+b,seed:1}),ans:Record<string,number>={};ids.forEach((id,i)=>{const a=getQ(id)!.a;if(i<r)ans[id]=a;else if(i<r+w)ans[id]=(a+1)%4;else if(i<r+w+e)ans[id]=4});return{id:'t',title:'',kind:'',at:0,timing:'paper',optE,secs:[{name:'',ids,marks,neg,min:1}],ans,mark:{},spent:{},cur:0,sec:0,ends:0}}
const near=(a:number,b:number)=>assert.ok(Math.abs(a-b)<1e-9,`${a} vs ${b}`)
near(score(mk(2,.5,false,15,6,0,4)).total.marks,27) // CGL section: 15×2 − 6×0.5
near(score(mk(3,1,false,18,5,0,2)).total.marks,49) // MTS session II
near(score(mk(3,0,false,18,5,0,2)).total.marks,54) // MTS session I
near(score(mk(2,.25,false,12,4,0,4)).total.marks,23) // GD
near(score(mk(1,1/3,true,18,3,2,3)).total.marks,16) // RSSB: 18 − 3/3 − 3 blanks/3, E is free
near(score(mk(1,.25,false,20,4,0,1)).acc,20/24*100);ok('scoring matches hand-worked examples')
{const s=fresh();let d='2027-01-01';record(s,'q',0,d);for(const[i,gap]of GAPS.entries()){d=addDays(d,gap);assert.equal(s.rev.q.due,d);assert.equal(s.rev.q.stage,i);record(s,'q',1,d)}assert.equal(s.rev.q,undefined);record(s,'z',0,'2027-01-01');record(s,'z',1,'2027-01-01');assert.equal(s.rev.z.due,'2027-01-02');assert.ok(valid(JSON.parse(JSON.stringify(s))));assert.ok(!valid({v:1}))}ok('revision returns after 1, 3, 7, 15 and 30 days')
{const t=new Set<string>();for(let d=1;d<=90;d++){const p=planDay(d);for(const s of SUBJECTS)assert.ok(p.some(x=>x.s===s),`${d} ${s}`);p.forEach(x=>t.add(x.s+x.ch+x.t))}assert.equal(t.size,SYL.length);const c=dayInfo('2027-01-01','2027-03-02','2027-01-01');assert.equal(c.total,60);const u=new Set<string>();for(let k=1;k<=60;k++)c.planFor(k).forEach(x=>u.add(x.s+x.ch+x.t));assert.equal(u.size,SYL.length);assert.equal(dayInfo('2027-01-01',undefined,'2027-05-30').n,150)}ok('planner covers all topics, every subject daily, and compresses to an exam date')
