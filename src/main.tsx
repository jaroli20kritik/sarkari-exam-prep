import{createRoot}from'react-dom/client'
import'./index.css'
import App from'./App'
import{loadDays}from'./lib/questions'
const el=document.getElementById('root')!
loadDays((n,of)=>{el.innerHTML=`<p style="padding:24px">Questions load ho rahe hain: ${n} of ${of} din</p>`}).then(bad=>createRoot(el).render(<App bad={bad}/>))
