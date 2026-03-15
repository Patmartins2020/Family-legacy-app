import { useState } from "react"

export default function ExtendedBirthdays(){

const [people,setPeople] = useState([
{name:"Grandma",date:"1948-04-12"},
{name:"Uncle John",date:"1970-11-03"},
{name:"Cousin Mary",date:"2005-02-22"}
])

const [name,setName] = useState("")
const [date,setDate] = useState("")

function daysLeft(d){

const today = new Date()
const next = new Date(d)

const diff = next - today

return Math.ceil(diff/(1000*60*60*24))

}

function addPerson(){

if(!name || !date) return

setPeople([
{name,date},
...people
])

setName("")
setDate("")

}

return(

<div style={{padding:30}}>

<h1>Extended Family Birthdays</h1>

<div style={{marginBottom:30}}>

<input
placeholder="Name"
value={name}
onChange={(e)=>setName(e.target.value)}
style={{padding:10,marginRight:10}}
/>

<input
 type="date"
 value={date}
 onChange={(e)=>setDate(e.target.value)}
 style={{padding:10,marginRight:10}}
/>

<button onClick={addPerson} style={{padding:10}}>Add</button>

</div>

{people.map((p,i)=> (

<div key={i} style={{border:"1px solid #ddd",padding:15,marginBottom:10,borderRadius:10}}>

<h3>{p.name}</h3>
<p>Birthday: {p.date}</p>
<p>Reminder: {daysLeft(p.date)} days</p>

</div>

))}

</div>

)

}