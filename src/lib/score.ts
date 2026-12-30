import{getQ,mix}from'./questions'
import type{Paper}from'../data/exams'
export interface ASec{name:string;ids:string[];marks:number;neg:number;min:number}
export interface Attempt{id:string;title:string;kind:string;at:number;timing:'section'|'paper';optE:boolean;secs:ASec[];ans:Record<string,number>;mark:Record<string,boolean>;spent:Record<string,number>;cur:number;sec:number;ends:number;note?:string;done?:number}
export function start(p:Paper,seed:number,now=Date.now()):Attempt{
  const secs=p.secs.map((s,i)=>({name:s.name,marks:s.marks,neg:s.neg,min:s.min,ids:mix(s.mix,seed+i*7919)}))
  return{id:`${p.id}.${seed}`,title:p.name,kind:p.id,at:now,timing:p.timing,optE:!!p.optE,secs,ans:{},mark:{},spent:{},cur:0,sec:0,note:p.note,ends:now+60000*(p.timing==='section'?secs[0].min:secs.reduce((a,s)=>a+s.min,0))}
}
export interface Row{n:number;right:number;wrong:number;skip:number;blank:number;marks:number;max:number;time:number}
const zero=():Row=>({n:0,right:0,wrong:0,skip:0,blank:0,marks:0,max:0,time:0})
/** Option index 4 is RSSB's "E: not attempted". Where E exists, a question left fully blank costs the penalty. */
export function score(a:Attempt){
  const total=zero(),secs:[string,Row][]=[],topic=new Map<string,Row>(),subj=new Map<string,Row>()
  for(const s of a.secs){const sr=zero();secs.push([s.name,sr])
    for(const id of s.ids){const q=getQ(id);if(!q)continue
      const v=a.ans[id],k=`${q.s}|${q.ch}|${q.t}`
      if(!topic.has(k))topic.set(k,zero());if(!subj.has(q.s))subj.set(q.s,zero())
      for(const r of[total,sr,topic.get(k)!,subj.get(q.s)!]){r.n++;r.max+=s.marks;r.time+=a.spent[id]??0
        if(v===undefined){r.skip++;if(a.optE){r.blank++;r.marks-=s.neg}}
        else if(v===4)r.skip++
        else if(v===q.a){r.right++;r.marks+=s.marks}
        else{r.wrong++;r.marks-=s.neg}}}}
  return{total,secs,topic:[...topic],subj:[...subj],acc:total.right+total.wrong?total.right/(total.right+total.wrong)*100:0}
}
