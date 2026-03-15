import { useState } from "react"

export default function LegacyVault({ setPage }) {

const [vault,setVault] = useState([
{
 title:"Message for the future",
 message:"Always love one another and stay united as a family.",
 author:"Daddy"
}
])

const [title,setTitle] = useState("")
const [message,setMessage] = useState("")

function saveMemory(){

 if(!title || !message) return

 setVault([
 {title,message,author:"Family Member"},
 ...vault
 ])

 setTitle("")
 setMessage("")
}

return(

<div style={{padding:30}}>

<button onClick={()=>setPage("dashboard")}>
⬅ Back to Dashboard
</button>

<h1>Family Legacy Vault</h1>

<p>Store messages, memories and blessings for the future.</p>

<div style={{marginTop:20,border:"1px solid #ccc",padding:20,borderRadius:10}}>

<h3>Add Memory</h3>

<input
placeholder="Memory title"
value={title}
onChange={(e)=>setTitle(e.target.value)}
style={{width:"100%",padding:10,marginBottom:10}}
/>

<textarea
placeholder="Write the memory or message"
value={message}
onChange={(e)=>setMessage(e.target.value)}
style={{width:"100%",padding:10,marginBottom:10}}
/>

<button onClick={saveMemory} style={{padding:10}}>
Save to Vault
</button>

</div>

<h2 style={{marginTop:40}}>Stored Memories</h2>

<div style={{display:"grid",gap:15,marginTop:20}}>

{vault.map((item,index)=> (

<div key={index}
style={{border:"1px solid #ddd",padding:20,borderRadius:10}}>

<h3>{item.title}</h3>

<p>{item.message}</p>

<small>Saved by {item.author}</small>

</div>

))}

</div>

</div>

)

}