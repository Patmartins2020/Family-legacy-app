import { useState } from "react"

export default function FamilyTimeline(){

const [events,setEvents] = useState([
{year:"2007",event:"Victory was born"},
{year:"2012",event:"Abigail was born"},
{year:"2014",event:"David was born"}
])

const [year,setYear] = useState("")
const [event,setEvent] = useState("")

function addEvent(){

 if(!year || !event) return

 setEvents([
 {year,event},
 ...events
 ])

 setYear("")
 setEvent("")

}

return(

<div style={{padding:30}}>

<h1>Family Timeline</h1>

<p>A record of our family's history and milestones.</p>

<div style={{marginBottom:30}}>

<input
placeholder="Year"
value={year}
onChange={(e)=>setYear(e.target.value)}
style={{padding:10,marginRight:10}}
/>

<input
placeholder="Event"
value={event}
onChange={(e)=>setEvent(e.target.value)}
style={{padding:10,marginRight:10,width:300}}
/>

<button onClick={addEvent} style={{padding:10}}>Add Event</button>

</div>

<div style={{display:"grid",gap:15}}>

{events.map((item,index)=> (

<div key={index}
style={{border:"1px solid #ddd",padding:20,borderRadius:10}}>

<h3>{item.year}</h3>

<p>{item.event}</p>

</div>

))}

</div>

</div>

)

}