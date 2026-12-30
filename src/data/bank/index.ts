import type{Question,Subject}from'../../types'
import{rng,hash}from'../../lib/rng'
import computer from'./computer';import english from'./english';import hindi from'./hindi';import rajgk from'./rajgk';import indgk from'./indgk';import science from'./science';import current from'./current';import teaching from'./teaching'
/** Append new rows at the end of a file: ids are "subject.rowNumber" and saved progress depends on them. */
const parse=(s:Subject,raw:string)=>raw.trim().split('\n').map((l,i):Question=>{
  const[ch,t,d,q,h,o,ex,w,trick,src,url,date]=l.split('~').map(x=>x.replace(/\\n/g,'\n').trim())
  const id=`${s}.${i+1}`,opts=o.split(';').map(x=>x.trim()),m=rng(hash(id)).s(opts)
  return{id,s,ch,t,d:Number(d)as 1|2|3,q,h:h||undefined,o:m,a:m.indexOf(opts[0]),ex,w,trick,sec:Number(d)*12+(s==='computer'?13:8),src,url,date,origin:'ai'}
})
export const BANK:Question[]=[...parse('computer',computer),...parse('english',english),...parse('hindi',hindi),...parse('rajgk',rajgk),...parse('indgk',indgk),...parse('science',science),...parse('current',current),...parse('teaching',teaching)]
/** Daily file row: subject~chapter~topic~difficulty~question~Hindi~options~explanation~why others are wrong~trick~formula~calc~source~url~date */
export const parseDay=(day:number,rows:string[]):Question[]=>rows.map((l,i)=>{
  const c=l.split('~').map(x=>x.replace(/\\n/g,'\n').trim()),[s,ch,t,d,q,h,o,ex,w,trick,f,calc,src,url,date]=c
  if(c.length!==15)throw new Error(`day ${day} question ${i+1}: ${c.length} fields, expected 15`)
  const id=`d${day}.${i+1}`,opts=o.split(';').map(x=>x.trim()),m=rng(hash(id)).s(opts)
  return{id,s:s as Subject,ch,t,d:Number(d)as 1|2|3,q,h:h||undefined,o:m,a:m.indexOf(opts[0]),ex,w,trick,f:f||undefined,calc:calc||undefined,sec:s==='maths'||s==='reasoning'?Number(d)*20+10:Number(d)*12+(s==='computer'?13:8),src:src||undefined,url:url||undefined,date:date||undefined,origin:'ai'}
})
