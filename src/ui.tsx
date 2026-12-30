import{useEffect,useRef,useState,Component,type ReactNode}from'react'
import{getQ}from'./lib/questions'
import{useStore,set,record,toggleMark}from'./lib/store'
import{examsFor}from'./data/exams'
import{SUBJ}from'./data/syllabus'
import type{Question}from'./types'
export const L='ABCDE'
export const D=['','Easy','Moderate','Difficult']
export const go=(h:string)=>{location.hash=h}
export const pct=(a:number,b:number)=>b?Math.round(a/b*100):0
export const mmss=(s:number)=>{s=Math.max(0,Math.round(s));const h=Math.floor(s/3600);return`${h?h+':':''}${String(Math.floor(s%3600/60)).padStart(h?2:1,'0')}:${String(s%60).padStart(2,'0')}`}
export function Head({t,children}:{t:string;children?:ReactNode}){return<header className="mb-6"><h1>{t}</h1>{children&&<div className="mt-2 text-mute max-w-[70ch]">{children}</div>}</header>}
export function Bar({label,v,max=100,note,color='var(--pen)'}:{label:string;v:number;max?:number;note:string;color?:string}){return<div className="py-1.5"><div className="flex justify-between gap-3 text-[15px]"><span>{label}</span><b className="shrink-0 tabular-nums">{note}</b></div><div className="h-2.5 rounded-full bg-field mt-1"><div className="h-full rounded-full" style={{width:`${max?Math.max(0,Math.min(100,v/max*100)):0}%`,background:color}}/></div></div>}
export function Empty({t,children}:{t:string;children?:ReactNode}){return<div className="bg-field rounded-xl p-6"><h2>{t}</h2><div className="mt-2 text-mute">{children}</div></div>}
export function Opt({x,lang}:{x:string;lang:string}){if(x.startsWith('<svg'))return<span dangerouslySetInnerHTML={{__html:x}}/>;const[e,h]=x.split('|');return<span>{!h?e:lang==='en'?e:lang==='hi'?h:<>{e} <span className="text-mute" lang="hi">/ {h}</span></>}</span>}
export function QText({q}:{q:Question}){const{profile:{lang}}=useStore();const en=lang!=='hi'||!q.h;return<div>{en&&<p className="text-[18px] font-medium whitespace-pre-line leading-snug">{q.q}</p>}{q.h&&lang!=='en'&&<p lang="hi" className={`whitespace-pre-line ${en?'mt-2 text-mute':'text-[18px] font-medium'}`}>{q.h}</p>}{lang==='hi'&&q.h&&/[=:\n]/.test(q.q)&&<p className="mt-2 text-mute whitespace-pre-line">{q.q}</p>}{q.fig&&<div className="mt-3" dangerouslySetInnerHTML={{__html:q.fig}}/>}</div>}
const origin={pyq:'Previous-year question (verified)',original:'Original practice, answer computed by code',ai:'AI-written practice, not yet reviewed by a teacher'}
export function Star({id}:{id:string}){const on=useStore().marks.includes(id);return<button className="btn !px-4" aria-pressed={on} onClick={()=>toggleMark(id)}>{on?'Bookmarked':'Bookmark'}</button>}
export function Explain({q}:{q:Question}){
  const P=({t,x}:{t:string;x?:string})=>x?<div className="row"><h3 className="text-rose">{t}</h3><p className="whitespace-pre-line mt-1">{x}</p></div>:null
  return<div className="mt-4"><P t={q.s==='maths'?'Normal solution':'Explanation'} x={q.ex}/><P t={q.s==='maths'?'Fast trick':q.s==='reasoning'?'Shortcut':'Memory trick'} x={q.trick}/><P t="Formula" x={q.f}/><P t="Mental calculation" x={q.mental}/><P t="Baaki options kyun galat" x={q.w}/>
  <div className="row text-[14px] text-mute"><p>{SUBJ[q.s].en} · {q.ch} · {q.t} · {D[q.d]} · target {q.sec} sec</p><p>Useful for: {examsFor(q.s).join(', ')}</p><p>{origin[q.origin]} · ID {q.id}</p>{q.url&&<p>Source: <a href={q.url} target="_blank" rel="noreferrer">{q.src}</a>{q.date&&`, ${q.date}`}</p>}</div></div>}
/** Practice with the answer shown after each question. Progress is kept under `sid`. */
export function Practice({ids,sid,onExit}:{ids:string[];sid:string;onExit:()=>void}){
  const st=useStore(),done=st.sess[sid]??{};const[i,setI]=useState(()=>Math.max(0,ids.findIndex(x=>done[x]===undefined)));const t=useRef(Date.now());const box=useRef<HTMLDivElement>(null)
  useEffect(()=>{t.current=Date.now();box.current?.scrollIntoView({block:'start'})},[i])
  const q=getQ(ids[i]);if(!q)return<Empty t="Yeh question load nahi hua"><button className="btn mt-3" onClick={onExit}>Back</button></Empty>
  const v=done[q.id];const ans=(k:number)=>v===undefined&&set(s=>{(s.sess[sid]??={})[q.id]=k;record(s,q.id,k===-1?2:k===q.a?1:0)})
  const n=ids.filter(x=>done[x]!==undefined).length,r=ids.filter(x=>done[x]!==undefined&&done[x]===getQ(x)?.a).length
  return<div ref={box} className="scroll-mt-20"><div className="flex flex-wrap items-center justify-between gap-3 mb-4"><button className="btn" onClick={onExit}>Back</button><span className="text-mute tabular-nums">Question {i+1} of {ids.length} · {r} right of {n}</span></div>
  <div className="h-1.5 bg-field rounded-full mb-6"><div className="h-full bg-pen rounded-full" style={{width:`${n/ids.length*100}%`}}/></div>
  <QText q={q}/><div className="grid gap-2.5 mt-5">{q.o.map((x,k)=>{const good=v!==undefined&&k===q.a,bad=v===k&&k!==q.a;return<button key={k} disabled={v!==undefined} onClick={()=>ans(k)} className={`!opacity-100 flex items-center gap-3 text-left p-3 rounded-xl border-[1.5px] ${good?'border-ok bg-field':bad?'border-bad bg-field':'border-line bg-card'}`}><span className={`bub ${v===k?'fill':''}`}>{L[k]}</span><span className="flex-1"><Opt x={x} lang={st.profile.lang}/></span>{good&&<b className="text-ok">Sahi</b>}{bad&&<b className="text-bad">Galat</b>}</button>})}</div>
  <div aria-live="polite">{v!==undefined&&<p className="mt-4 font-semibold">{v===q.a?'Sahi jawab!':v===-1?`Skip kiya. Sahi answer ${L[q.a]} hai. Kal revision mein aayega.`:`Sahi answer ${L[q.a]} hai. Yeh question kal revision mein aayega.`}</p>}</div>
  {v!==undefined&&i<ids.length-1&&<button className="btn pri mt-3" onClick={()=>setI(i+1)}>Next question</button>}
  {v!==undefined&&<Explain q={q}/>}
  <div className="flex flex-wrap gap-2.5 mt-5"><button className="btn" disabled={i===0} onClick={()=>setI(i-1)}>Previous</button>{v===undefined&&<button className="btn" onClick={()=>ans(-1)}>Skip, show answer</button>}<Star id={q.id}/>{i<ids.length-1?<button className="btn pri" onClick={()=>setI(i+1)}>Next</button>:<button className="btn pri" onClick={onExit}>Finish</button>}</div></div>}
/** Read-only question with its answer, for notebooks and results */
export function QCard({id,given,extra}:{id:string;given?:number;extra?:ReactNode}){const q=getQ(id),{profile:{lang}}=useStore();if(!q)return null
  return<details className="row"><summary className="cursor-pointer"><span className="font-medium whitespace-pre-line">{lang==='hi'&&q.h?q.h:q.q}</span><span className="block text-[14px] text-mute mt-1">{SUBJ[q.s].en} · {q.t}{extra&&<> · {extra}</>}</span></summary><div className="pt-3">{q.fig&&<div dangerouslySetInnerHTML={{__html:q.fig}}/>}<ul className="grid gap-1.5 mt-2">{q.o.map((x,k)=><li key={k} className={`flex items-center gap-2 ${k===q.a?'text-ok font-semibold':k===given?'text-bad':''}`}><span className="bub !w-7 !h-7 text-[13px]">{L[k]}</span><Opt x={x} lang={lang}/>{k===given&&k!==q.a&&<span>(aapka answer)</span>}</li>)}</ul><Explain q={q}/><Star id={id}/></div></details>}
export class Guard extends Component<{children:ReactNode;k:string},{e?:Error}>{state:{e?:Error}={};static getDerivedStateFromError(e:Error){return{e}}componentDidUpdate(p:{k:string}){if(p.k!==this.props.k&&this.state.e)this.setState({e:undefined})}render(){return this.state.e?<Empty t="Is page mein dikkat aa gayi"><p>Aapki progress safe hai. Doosra page kholo ya reload karo.</p><p className="text-[14px]">{this.state.e.message}</p></Empty>:this.props.children}}
/** Stable ref: brings a newly opened confirm box into view, clear of the bottom bar */
export const show=(e:HTMLElement|null)=>{e?.scrollIntoView({block:'center'})}
