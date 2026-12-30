import{BANK,parseDay}from'../data/bank'
import{tpls,build}from'../gen'
import{rng,hash}from'./rng'
import{SUBJ,SUBJECTS}from'../data/syllabus'
import type{Question,Subject}from'../types'
const map=new Map(BANK.map(q=>[q.id,q]))
export const getQ=(id:string):Question|undefined=>{let q=map.get(id);if(!q&&id.startsWith('g.')){q=build(id);if(q)map.set(id,q)}return q}
export{BANK,tpls}
export const GEN:Subject[]=['maths','reasoning','computer']
/** Topics that have at least one question source */
export const COVER=new Set([...BANK.map(q=>`${q.s}|${q.ch}|${q.t}`),...[...tpls.values()].map(t=>`${t.s}|${t.ch}|${t.t}`)])
export interface Pick{s?:Subject;ch?:string;t?:string;d?:number;n:number;seed:number}
/** Every template once before any repeats, mixed with bank questions; no question text twice. */
export function pick({s,ch,t,d,n,seed}:Pick):string[]{
  const r=rng(seed),ok=(x:{s:Subject;ch:string;t:string;d:number})=>(!s||x.s===s)&&(!ch||x.ch===ch)&&(!t||x.t===t)&&(!d||x.d===d)
  const b=BANK.filter(ok).map(q=>q.id),T=[...tpls.values()].filter(ok),out=r.s(b),seen=new Set(out.map(i=>getQ(i)!.q))
  let first=r.s([...out,...T.map(x=>`g.${x.id}.${r.i(1,99999)}`)].filter(i=>{if(!i.startsWith('g.'))return true;const q=getQ(i)!.q;if(seen.has(q))return false;seen.add(q);return true}))
  for(let k=0;T.length&&first.length<n&&k<n*20;k++){const id=`g.${r.p(T).id}.${r.i(1,99999)}`,q=getQ(id)!.q;if(!seen.has(q)){seen.add(q);first.push(id)}}
  return first.slice(0,n)
}
export const mix=(m:Partial<Record<Subject,number>>,seed:number)=>(Object.keys(m)as Subject[]).flatMap(s=>pick({s,n:m[s]!,seed:seed+hash(s)%1000}))
/** Written questions a daily file must contain, and generated ones added to them: 140 new a day. */
export const WRITTEN:Record<Subject,number>={maths:10,reasoning:10,english:11,hindi:7,rajgk:17,indgk:10,science:11,computer:28,current:7,teaching:3}
export const COMPUTED:Partial<Record<Subject,number>>={maths:11,reasoning:11,computer:4}
export const NEW_PER_DAY=140
export const READY_DAYS=[1]
const written=new Map<number,Question[]>()
export function addDay(day:number,rows:string[]){
  if(written.has(day))return
  const qs=parseDay(day,rows);written.set(day,qs)
  for(const q of qs){BANK.push(q);map.set(q.id,q);COVER.add(`${q.s}|${q.ch}|${q.t}`)}
  READY_DAYS.push(day);READY_DAYS.sort((a,b)=>a-b)
}
/** Loads every published day. A day that fails to load is skipped, and its number is returned. */
export async function loadDays(tick:(n:number,of:number)=>void):Promise<number[]>{
  const bad:number[]=[];let list:{day:number;file:string}[]
  try{const r=await fetch('./days/index.json',{cache:'no-cache'});if(!r.ok)throw 0;list=await r.json()}catch{return[0]}
  let n=0;await Promise.all(list.map(async x=>{try{const r=await fetch(`./days/${x.file}`);if(!r.ok)throw 0;addDay(x.day,await r.json())}catch{bad.push(x.day)}tick(++n,list.length)}))
  return bad
}
const M1=['succ','moreless','frac','hcflcm','bells','unit','rem','div9','bod','ind','ratio','avg','markup','disc2','si','cisi','part','allig','ages','men','tw','pipe','kmph','train','boat','avgsp','xinv','lin','pyth','median']
const spread=(by:Partial<Record<Subject,string[]>>)=>SUBJECTS.flatMap(s=>(by[s]??[]).map((id,i)=>({id,k:(i+.5)/by[s]!.length+hash(id)%100/1e5}))).sort((a,b)=>a.k-b.k).map(x=>x.id)
const cache=new Map<number,string[]>()
/** Day 1: 200 new questions. Later days: 140 new; `fill` adds 60 for revision. */
export function dayset(day:number):string[]|undefined{
  if(!READY_DAYS.includes(day))return
  if(!cache.has(day)){
    const g=(id:string)=>`g.${id}.${day}`,ids=(s:Subject)=>[...tpls.values()].filter(t=>t.s===s).map(t=>t.id),by:Partial<Record<Subject,string[]>>={}
    if(day===1){
      const base=(s:Subject)=>BANK.filter(q=>q.s===s&&q.id.startsWith(s+'.')).map(q=>q.id)
      by.maths=M1.map(g);by.reasoning=ids('reasoning').filter(x=>!['date','water','suff','rev'].includes(x)).map(g);by.computer=[...base('computer').slice(0,36),...ids('computer').slice(0,9).map(g)]
      for(const s of SUBJECTS)by[s]=(by[s]??base(s)).slice(0,SUBJ[s].quota)
    }else for(const s of SUBJECTS){const L=ids(s),n=COMPUTED[s]??0;by[s]=[...written.get(day)!.filter(q=>q.s===s).map(q=>q.id),...Array.from({length:n},(_,i)=>g(L[((day-2)*n+i)%L.length]))]}
    cache.set(day,spread(by))
  }
  return cache.get(day)
}
/** 60 older questions for a day: due for revision first, then past mistakes, then unseen, then the rest. */
export function fill(day:number,due:string[],log:Record<string,[number,number,number,string,number]>):string[]{
  const fresh=new Set(dayset(day)),old=READY_DAYS.filter(d=>d<day).flatMap(d=>dayset(d)!).concat(BANK.filter(q=>!/^d\d+\./.test(q.id)).map(q=>q.id))
  const r=rng(day*7919),mist=old.filter(i=>log[i]?.[1]>0),un=r.s(old.filter(i=>!log[i]))
  return[...new Set([...due,...mist,...un,...r.s(old)])].filter(i=>!fresh.has(i)&&getQ(i)).slice(0,200-NEW_PER_DAY)
}
/** Seven new and three older questions in every ten */
export const weave=(a:string[],b:string[])=>{const out:string[]=[];for(let i=0,j=0;i<a.length||j<b.length;){out.push(...a.slice(i,i+7),...b.slice(j,j+3));i+=7;j+=3}return out}
