import{SYL,SUBJECTS,SUBJ,type Topic}from'../data/syllabus'
export const PHASES=[['Foundation','Basics, fundamentals aur Rajasthan history/geography'],['Core syllabus','Arithmetic, geometry, programming, DBMS, OS, Constitution'],['Advanced','Networks, security, statistics, DI, economy, culture'],['Exam practice','Sectional tests, mocks, weak topics'],['Final revision','Daily mocks, formulas, error analysis']]as const
export const phase=(d:number)=>Math.min(4,Math.floor((d-1)/30))
/** Days 1–90 cover every topic once; days 91–120 and 121–150 each sweep the whole syllabus again. */
export function planDay(day:number):Topic[]{
  const[a,len]=day<=90?[day-1,90]:[(day-91)%30,30]
  return SUBJECTS.flatMap(s=>{const L=SYL.filter(x=>x.s===s),i=Math.floor(a*L.length/len),j=Math.max(i+1,Math.floor((a+1)*L.length/len));return L.slice(i,j)})
}
export const quota=SUBJ
export const local=(d=new Date())=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`
const utc=(s:string)=>{const[y,m,d]=s.split('-').map(Number);return Date.UTC(y,m-1,d)/864e5}
export const diff=(a:string,b:string)=>utc(b)-utc(a)
export const addDays=(s:string,n:number)=>new Date((utc(s)+n)*864e5).toISOString().slice(0,10)
/** With an exam date inside 150 days, the 150-day plan is squeezed into the days available. */
export function dayInfo(start:string,exam?:string,today=local()){
  const total=exam?Math.max(1,Math.min(150,diff(start,exam))):150
  const n=Math.max(1,Math.min(total,diff(start,today)+1))
  return{n,total,left:Math.max(0,total-n),planFor:(k:number)=>{const f=(x:number)=>Math.round(x*150/total);const out=new Map<string,Topic>();for(let d=f(k-1)+1;d<=Math.max(f(k-1)+1,f(k))&&d<=150;d++)planDay(d).forEach(t=>out.set(t.s+t.ch+t.t,t));return[...out.values()]},phaseOf:(k:number)=>phase(Math.ceil(k*150/total))}
}
