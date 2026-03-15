import { useState } from "react"

export default function Chat(){

const [messages,setMessages] = useState([
{user:"Daddy",text:"Good morning everyone ❤️"},
{user:"Mummy",text:"Breakfast is ready"},
{user:"Victory",text:"I will upload my school photos later."}
])

const [input,setInput] = useState("")

function sendMessage(){

if(!input) return

setMessages([
...messages,
{user:"Family Member",text:input}
])

setInput("")

}

return(

<div style={{padding:30}}>

<h1>Family Chat</h1>

<div
style={{
height:400,
overflowY:"scroll",
border:"1px solid #ccc",
padding:20,
borderRadius:10,
marginBottom:20
}}
>

{messages.map((msg,index)=> (

<div key={index} style={{marginBottom:15}}>

<strong>{msg.user}</strong>

<div
style={{
background:"#f1f1f1",
padding:10,
borderRadius:10,
marginTop:5,
maxWidth:300
}}
>

{msg.text}

</div>

</div>

))}

</div>

<div style={{display:"flex",gap:10}}>

<input
value={input}
onChange={(e)=>setInput(e.target.value)}
placeholder="Type message"
style={{flex:1,padding:10}}
/>

<button onClick={sendMessage} style={{padding:10}}>
Send
</button>

</div>

</div>

)

}