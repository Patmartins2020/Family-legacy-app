import { useState } from "react"

export default function PrayerWall({ setPage }) {

const [prayers,setPrayers] = useState([
{
 request:"Pray for success in the children's studies.",
 author:"Mummy"
}
])

const [newPrayer,setNewPrayer] = useState("")

function addPrayer(){

 if(!newPrayer) return

 setPrayers([
 {request:newPrayer,author:"Family Member"},
 ...prayers
 ])

 setNewPrayer("")

}

return(

<div style={{padding:30}}>

<button onClick={()=>setPage("dashboard")}>
⬅ Back to Dashboard
</button>

<h1>Family Prayer Wall</h1>

<p>Share prayer requests and pray together as a family.</p>

<div style={{
marginTop:20,
border:"1px solid #ccc",
padding:20,
borderRadius:10
}}>

<h3>Add Prayer Request</h3>

<textarea
placeholder="Write your prayer request"
value={newPrayer}
onChange={(e)=>setNewPrayer(e.target.value)}
style={{width:"100%",padding:10,marginBottom:10}}
/>

<button onClick={addPrayer} style={{padding:10}}>
Add Prayer
</button>

</div>

<h2 style={{marginTop:40}}>Prayer Requests</h2>

<div style={{display:"grid",gap:15,marginTop:20}}>

{prayers.map((item,index)=>(

<div
key={index}
style={{
border:"1px solid #ddd",
padding:20,
borderRadius:10,
background:"#fff"
}}
>

<p>{item.request}</p>

<small>Requested by {item.author}</small>

</div>

))}

</div>

</div>

)

}