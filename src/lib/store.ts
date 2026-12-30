import{useSyncExternalStore}from'react'
import{local,addDays}from'./plan'
import type{Attempt}from'./score'
export interface Rev{stage:number;due:string}
export interface State{v:1;profile:{name:string;exam:string;start:string;examDate:string;lang:'both'|'en'|'hi';theme:'auto'|'light'|'dark'}
  /** per question: right, wrong, skipped, last date, last result */
  log:Record<string,[number,number,number,string,0|1|2]>;days:Record<string,number>;rev:Record<string,Rev>;marks:string[];/** full 200 for each opened day after Day 1 */sets:Record<string,string[]>;sess:Record<string,Record<string,number>>;attempts:Attempt[];active?:Attempt}
const KEY='sarkari-prep-1'
export const fresh=():State=>({v:1,profile:{name:'',exam:'ia',start:local(),examDate:'',lang:'both',theme:'auto'},log:{},days:{},rev:{},marks:[],sets:{},sess:{},attempts:[]})
export const valid=(x:any):x is State=>!!x&&x.v===1&&x.profile&&typeof x.profile.start==='string'&&/^\d{4}-\d\d-\d\d$/.test(x.profile.start)&&['log','days','rev','sess'].every(k=>x[k]&&typeof x[k]==='object')&&Array.isArray(x.marks)&&Array.isArray(x.attempts)&&(x.sets===undefined||typeof x.sets==='object')
let mem=true
const load=():State=>{try{const x=JSON.parse(localStorage.getItem(KEY)||'null');if(valid(x))return{...fresh(),...x,profile:{...fresh().profile,...x.profile}}}catch{}return fresh()}
let st=load();const subs=new Set<()=>void>()
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(st));mem=true}catch{mem=false}}
save()
export const get=()=>st
export const canSave=()=>mem
export function set(f:(s:State)=>void){const n:State=structuredClone(st);f(n);st=n;save();subs.forEach(x=>x())}
export const replace=(x:State)=>{st={...fresh(),...x};save();subs.forEach(f=>f())}
export const useStore=()=>useSyncExternalStore(c=>{subs.add(c);return()=>subs.delete(c)},get)
if(typeof addEventListener!=='undefined')addEventListener('storage',e=>{if(e.key===KEY){st=load();subs.forEach(f=>f())}})
export const GAPS=[1,3,7,15,30]
/** 1 = right, 0 = wrong, 2 = skipped */
export function record(s:State,id:string,res:0|1|2,today=local()){
  const l=s.log[id]??[0,0,0,'',res];l[res===1?0:res===0?1:2]++;l[3]=today;l[4]=res;s.log[id]=l
  if(res!==2)s.days[today]=(s.days[today]??0)+1
  const r=s.rev[id]
  if(res!==1)s.rev[id]={stage:0,due:addDays(today,GAPS[0])}
  else if(r&&r.due<=today){const k=r.stage+1;if(k>=GAPS.length)delete s.rev[id];else s.rev[id]={stage:k,due:addDays(today,GAPS[k])}}
}
export const dueNow=(s:State,today=local())=>Object.entries(s.rev).filter(([,r])=>r.due<=today).sort((a,b)=>a[1].due.localeCompare(b[1].due)||a[1].stage-b[1].stage).map(x=>x[0])
export function toggleMark(id:string){set(s=>{const i=s.marks.indexOf(id);if(i>=0)s.marks.splice(i,1);else{s.marks.push(id);s.rev[id]??={stage:0,due:addDays(local(),1)}}})}
export function streak(s:State,today=local()){let n=0,d=s.days[today]?today:addDays(today,-1);while(s.days[d]){n++;d=addDays(d,-1)}return n}
