import { useState } from "react"

export default function PersonalHealth({ setPage }){

const [recordDate,setRecordDate] = useState("")
const [notes,setNotes] = useState("")

return(

<div style={{padding:40}}>

<button onClick={()=>setPage("profiles")}>
⬅ Back to Profile
</button>

<h1>Personal Health (Private)</h1>

<p style={{color:"#777"}}>
This section is private to the profile owner.
</p>

<div style={{marginTop:20}}>

<label>Health Record Date</label>

<br/>

<input
type="date"
value={recordDate}
onChange={(e)=>setRecordDate(e.target.value)}
style={{padding:10}}
/>

</div>

<div style={{marginTop:20}}>

<label>Personal Notes</label>

<br/>

<textarea
rows="5"
value={notes}
onChange={(e)=>setNotes(e.target.value)}
style={{width:"100%",padding:10}}
/>

</div>

<button style={{marginTop:20}}>
Save Record
</button>

</div>

)

}