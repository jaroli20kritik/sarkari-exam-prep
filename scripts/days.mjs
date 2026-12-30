// Turns content/days/day-NNN.txt into public/days/*.json. Runs before dev, check and build.
import{readdirSync,readFileSync,writeFileSync,mkdirSync,rmSync}from'node:fs'
import{createHash}from'node:crypto'
rmSync('public/days',{recursive:true,force:true});mkdirSync('public/days',{recursive:true})
const list=readdirSync('content/days').filter(f=>/^day-\d{3}\.txt$/.test(f)).sort().map(f=>{
  const day=Number(f.slice(4,7)),rows=readFileSync(`content/days/${f}`,'utf8').split('\n').filter(l=>l.trim()&&!l.startsWith('#')),body=JSON.stringify(rows)
  const file=`day-${f.slice(4,7)}-${createHash('sha1').update(body).digest('hex').slice(0,8)}.json`
  writeFileSync(`public/days/${file}`,body);return{day,file}})
writeFileSync('public/days/index.json',JSON.stringify(list));console.log(`${list.length} daily file(s) prepared`)
