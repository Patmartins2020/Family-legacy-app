import { useState } from "react"

export default function Planner({ setPage }) {

const [events,setEvents] = useState([
{
 title:"Family Prayer Time",
 date:"2026-03-10",
 person:"Everyone"
}
])

const [title,setTitle] = useState("")
const [date,setDate] = useState("")
const [person,setPerson] = useState("")

function addEvent(){

if(!title || !date) return

setEvents([
{title,date,person},
...events
])

setTitle("")
setDate("")
setPerson("")
}

return(

<div style={{padding:40}}>

<button onClick={()=>setPage("dashboard")}>
⬅ Back to Dashboard
</button>

<h1>Family Planner</h1>

<p>Plan family events, chores, school activities and appointments.</p>

<div style={{
marginTop:20,
border:"1px solid #ccc",
padding:20,
borderRadius:10
}}>

<h3>Add Event</h3>

<input
placeholder="Event title"
value={title}
onChange={(e)=>setTitle(e.target.value)}
style={{width:"100%",padding:10,marginBottom:10}}
/>

<input
type="date"
value={date}
onChange={(e)=>setDate(e.target.value)}
style={{width:"100%",padding:10,marginBottom:10}}
/>

<input
placeholder="Assigned to (optional)"
value={person}
onChange={(e)=>setPerson(e.target.value)}
style={{width:"100%",padding:10,marginBottom:10}}
/>

<button onClick={addEvent} style={{padding:10}}>
Add Event
</button>

</div>

<h2 style={{marginTop:40}}>Upcoming Events</h2>

<div style={{display:"grid",gap:15,marginTop:20}}>

{events.map((event,index)=>(

<div
key={index}
style={{
border:"1px solid #ddd",
padding:20,
borderRadius:10,
background:"#fff"
}}
>

<h3>{event.title}</h3>

<p>Date: {event.date}</p>

{event.person && (
<p>Assigned to: {event.person}</p>
)}

</div>

))}

</div>

</div>

)

}