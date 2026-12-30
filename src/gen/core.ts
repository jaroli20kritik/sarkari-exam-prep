import type{Question,Subject}from'../types'
import{rng,hash,type R}from'../lib/rng'
export interface Out{q:string;h?:string;fig?:string;ans:string|number;wrong:(string|number)[];ex:string;w:string;trick:string;f?:string;mental?:string;alt?:string;c?:string|number}
export interface Tpl{id:string;s:Subject;ch:string;t:string;d:1|2|3;sec:number;fn:(r:R)=>Out;u?:string}
export const tpls=new Map<string,Tpl>()
export const T=(s:Subject)=>(id:string,ch:string,t:string,d:1|2|3,sec:number,fn:(r:R)=>Out,u='')=>{tpls.set(id,{id,s,ch,t,d,sec,fn,u})}
export const n2=(x:number)=>String(Math.round(x*100)/100)
export const gcd=(a:number,b:number):number=>b?gcd(b,a%b):a
export const lcm=(a:number,b:number)=>a/gcd(a,b)*b
/** Rebuild a generated question from its id, e.g. "g.succ.17" */
export function build(id:string):Question|undefined{
  const[,tid,seed]=id.split('.');const t=tpls.get(tid);if(!t)return
  const r=rng(hash(id));const o=t.fn(r)
  const f=(x:string|number)=>{const v=typeof x==='number'?n2(x):x;return v.startsWith('<svg')||!t.u?v:t.u.startsWith('₹')?'₹'+v:v+t.u}
  const ans=f(o.ans);const opts=[ans]
  for(const x of o.wrong){const v=f(x);if(!opts.includes(v)&&opts.length<4&&!(typeof x==='number'&&(!isFinite(x)||(x<0&&Number(o.ans)>=0))))opts.push(v)}
  if(typeof o.ans==='number'){const st=Number.isInteger(o.ans)?Math.max(1,Math.round(Math.abs(o.ans)*0.1)):0.5
    for(let k=1;opts.length<4&&k<40;k++){const v=f(o.ans+(k%2?1:-1)*Math.ceil(k/2)*st);if(!opts.includes(v)&&(o.ans<0||!v.replace('₹','').startsWith('-')))opts.push(v)}}
  const m=r.s(opts)
  return{id,s:t.s,ch:t.ch,t:t.t,d:t.d,q:o.q,h:o.h,fig:o.fig,o:m,a:m.indexOf(ans),ex:o.ex,w:o.w,trick:o.trick,f:o.f,mental:o.mental,alt:o.alt,sec:t.sec,origin:'original',chk:o.c===undefined?undefined:f(o.c)}
}
