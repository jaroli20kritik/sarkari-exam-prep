// npm run plan        prints what the next daily file needs
import{readdirSync,readFileSync}from'node:fs'
import{BANK,addDay,WRITTEN,COVER}from'../src/lib/questions'
import{SYL,SUBJECTS}from'../src/data/syllabus'
import{planDay}from'../src/lib/plan'
const F=readdirSync('content/days').filter(f=>/^day-\d{3}\.txt$/.test(f)).sort();for(const f of F)addDay(Number(f.slice(4,7)),readFileSync('content/days/'+f,'utf8').split('\n').filter(l=>l.trim()&&!l.startsWith('#')))
const day=Math.max(1,...F.map(f=>+f.slice(4,7)))+1
if(day>150)console.log('All 150 days are published. Nothing to write.')
else{console.log(`NEXT FILE: content/days/day-${String(day).padStart(3,'0')}.txt\n`)
for(const s of SUBJECTS){const P=planDay(day).filter(x=>x.s===s),empty=SYL.filter(x=>x.s===s&&!COVER.has(`${s}|${x.ch}|${x.t}`)).slice(0,8)
console.log(`${s}: write ${WRITTEN[s]}\n  planned: ${P.map(x=>`${x.ch} > ${x.t}`).join(' ; ')}\n  still empty: ${empty.map(x=>`${x.ch} > ${x.t}`).join(' ; ')||'none'}`)}
console.log('\nEXISTING WRITTEN QUESTIONS (do not repeat these facts):');for(const s of SUBJECTS)console.log(`[${s}] `+BANK.filter(q=>q.s===s).map(q=>`${q.q.replace(/\n/g,' ').slice(0,90)} => ${q.o[q.a].split('|')[0]}`).join(' | '))}
