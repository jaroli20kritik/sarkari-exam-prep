import{useEffect,useState,type ComponentType}from'react'
import{Home,Daily,Subjects,Chapters,Syllabus,Planner,Revision,Mistakes,Bookmarks,Analytics,Current}from'./pages/study'
import{DailyTest,Weekly,Monthly,Simulator,Exams,Test,Result}from'./pages/tests'
import{MathsTricks,ReasonTricks,CS,Raj,Ind,Formulas,PYQ,Profile}from'./pages/library'
import{Guard}from'./ui'
import{useStore}from'./lib/store'
const NAV:[string,[string,string,ComponentType][]][]=[
['Study',[['home','Dashboard',Home],['daily',"Today's 200 questions",Daily],['planner','150-day planner',Planner],['syllabus','Syllabus',Syllabus],['subjects','Subject practice',Subjects],['chapters','Chapter practice',Chapters],['revision','Revision centre',Revision]]],
['Tests',[['daily-test','Daily test',DailyTest],['weekly-mock','Weekly mock',Weekly],['monthly-mock','Monthly mock',Monthly],['simulator','Exam simulator',Simulator],['exams','Exam-wise preparation',Exams],['pyq','Previous year questions',PYQ]]],
['Notes',[['maths-tricks','Maths shortcuts',MathsTricks],['reasoning-tricks','Reasoning tricks',ReasonTricks],['formulas','Formula notebook',Formulas],['cs-notes','Computer Science',CS],['raj-notes','Rajasthan GK',Raj],['india-notes','Indian GK',Ind],['current-affairs','Current affairs',Current]]],
['My record',[['mistakes','Mistake notebook',Mistakes],['bookmarks','Bookmarks',Bookmarks],['analytics','Analytics',Analytics],['result','Test results',Result],['profile','Profile and settings',Profile]]]]
const ALL=new Map(NAV.flatMap(g=>g[1]).map(x=>[x[0],x[2]]));ALL.set('test',Test)
const read=()=>location.hash.slice(1)||'home'
export default function App({bad}:{bad:number[]}){const[h,setH]=useState(read);const st=useStore();const theme=st.profile.theme
  useEffect(()=>{const f=()=>{setH(read());scrollTo(0,0)};addEventListener('hashchange',f);return()=>removeEventListener('hashchange',f)},[])
  useEffect(()=>{if(theme!=='auto'){document.documentElement.dataset.theme=theme;return()=>{delete document.documentElement.dataset.theme}}},[theme])
  const P=ALL.get(h),Menu=()=><>{NAV.map(([g,l])=><div key={g} className="mb-5"><h3 className="text-rose mb-1">{g}</h3>{l.map(([k,t])=><a key={k} href={'#'+k} aria-current={h===k?'page':undefined} className={`block no-underline rounded-lg px-3 py-2 min-h-[42px] ${h===k?'bg-pen text-onpen':'text-ink'}`}>{t}</a>)}</div>)}</>
  return<div className="lg:grid lg:grid-cols-[256px_minmax(0,1fr)]">{h!=='test'&&<nav aria-label="Main" className="hidden lg:block border-r border-line h-dvh sticky top-0 overflow-y-auto p-5"><a href="#home" className="font-head font-bold text-[26px] leading-none no-underline text-ink block mb-6">Sarkari exam prep</a><Menu/></nav>}
  <main className={`px-4 md:px-8 pt-6 pb-32 lg:pb-16 max-w-[1100px] w-full ${h==='test'?'lg:col-span-2 mx-auto':''}`}>{bad.length>0&&<p role="status" className="bg-field rounded-xl p-4 mb-5">{bad[0]===0?'Naye din ke questions load nahi hue.':`Day ${bad.join(', ')} load nahi hua.`} Internet check karke <button className="underline text-pen" onClick={()=>location.reload()}>reload karo</button>. Baaki site chal rahi hai.</p>}<Guard k={h}>{h==='menu'?<Menu/>:P?<P key={h}/>:<><h1>Page nahi mila</h1><a className="btn pri mt-4" href="#home">Dashboard</a></>}</Guard></main>
  {h!=='test'&&<nav aria-label="Quick" className="lg:hidden fixed bottom-0 inset-x-0 z-20 bg-bg border-t border-line grid grid-cols-5">{[['home','Home'],['daily','Today'],['simulator','Tests'],['revision','Revision'],['menu','More']].map(([k,t])=><a key={k} href={'#'+k} aria-current={h===k?'page':undefined} className={`flex flex-col items-center gap-1 pt-2.5 pb-3 text-[14px] no-underline ${h===k?'text-pen font-bold':'text-mute'}`}><span aria-hidden className={`w-4 h-4 rounded-full border-2 ${h===k?'bg-pen border-pen':'border-rose'}`}/>{t}</a>)}</nav>}</div>}
