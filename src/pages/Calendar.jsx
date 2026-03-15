import { useState } from "react"

export default function Calendar(){

const events = [
 {name:"David Birthday",date:"2026-05-19"},
 {name:"Victory Birthday",date:"2026-07-18"},
 {name:"Abigail Birthday",date:"2026-09-18"},
 {name:"Mummy Birthday",date:"2026-10-03"}
]

function daysUntil(dateString){

 const today = new Date()
 const event = new Date(dateString)
 const diff = event - today

 const days = Math.ceil(diff / (1000*60*60*24))

 if(days < 0) return "Passed"

 return days + " days"

}

return(

<div style={{padding:30}}>

<h1>Family Calendar</h1>

<p>Important family dates and celebrations.</p>

<div style={{display:"grid",gap:15,marginTop:20}}>

{events.map((event,index)=> (

<div key={index}
style={{border:"1px solid #ddd",padding:20,borderRadius:10}}>

<h3>{event.name}</h3>

<p>Date: {event.date}</p>

<p>Countdown: {daysUntil(event.date)}</p>

</div>

))}

</div>

</div>

)

}