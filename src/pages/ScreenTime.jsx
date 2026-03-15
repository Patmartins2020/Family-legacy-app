import { useState } from "react"

export default function ScreenTime({ setPage }) {

const [dailyLimit,setDailyLimit] = useState(120) // minutes
const [usedTime,setUsedTime] = useState(0)

function startSession(){

if(usedTime >= dailyLimit){
alert("Daily screen limit reached")
return
}

setUsedTime(usedTime + 30) // simulate 30 minutes use
}

return(

<div style={{padding:40}}>

<button onClick={()=>setPage("profiles")}>
⬅ Back to Profile
</button>

<h1>Screen Time Guide</h1>

<div style={{marginTop:20}}>

<h3>Daily Limit</h3>

<input
type="number"
value={dailyLimit}
onChange={(e)=>setDailyLimit(e.target.value)}
style={{padding:10,width:100}}
/>

<span> minutes</span>

</div>

<div style={{marginTop:30}}>

<h3>Usage Today</h3>

<p>{usedTime} / {dailyLimit} minutes</p>

<button onClick={startSession}>
Start Screen Session
</button>

</div>

{usedTime >= dailyLimit && (

<p style={{color:"red",marginTop:20}}>
Daily screen time finished
</p>

)}

</div>

)

}