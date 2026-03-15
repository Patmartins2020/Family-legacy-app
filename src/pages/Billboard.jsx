import { useState } from "react"

export default function Billboard(){

const [posts,setPosts] = useState([
{
 title:"Family Prayer Night",
 message:"Prayer together this Sunday 7PM",
 author:"Daddy"
},
{
 title:"Victory Achievement",
 message:"Victory passed mathematics exam. Congratulations!",
 author:"Mummy"
}
])

const [title,setTitle] = useState("")
const [message,setMessage] = useState("")

function addPost(){

if(!title || !message) return

setPosts([
{title,message,author:"Family Member"},
...posts
])

setTitle("")
setMessage("")

}

return(

<div style={{padding:30}}>

<h1>Family Billboard</h1>

<div style={{marginBottom:30,border:"1px solid #ccc",padding:20,borderRadius:10}}>

<h3>Create Announcement</h3>

<input
placeholder="Title"
value={title}
onChange={(e)=>setTitle(e.target.value)}
style={{width:"100%",padding:10,marginBottom:10}}
/>

<textarea
placeholder="Write announcement"
value={message}
onChange={(e)=>setMessage(e.target.value)}
style={{width:"100%",padding:10,marginBottom:10}}
/>

<button onClick={addPost} style={{padding:10}}>Post Announcement</button>

</div>

<h2>Announcements</h2>

<div style={{display:"grid",gap:15}}>

{posts.map((post,index)=> (

<div key={index} style={{border:"1px solid #ddd",padding:15,borderRadius:10}}>

<h3>{post.title}</h3>

<p>{post.message}</p>

<small>Posted by {post.author}</small>

</div>

))}

</div>

</div>

)

}