import { useState } from "react"

const users = [
 {name:"Daddy",password:"family123"},
 {name:"Mummy",password:"family123"},
 {name:"Victory",password:"family123"},
 {name:"Abigail",password:"family123"},
 {name:"David",password:"family123"}
]

export default function Login({onLogin}){

const [name,setName] = useState("")
const [password,setPassword] = useState("")
const [error,setError] = useState("")

function handleLogin(){

if(name === ""){
alert("Please select a family member")
return
}

onLogin(name)

}

return(

<div style={{padding:40,maxWidth:400,margin:"auto"}}>

<h1>Family Login</h1>

<select value={name} onChange={(e)=>setName(e.target.value)} style={{width:"100%",padding:10,marginBottom:10}}>
<option value="">Select member</option>
<option>Daddy</option>
<option>Mummy</option>
<option>Victory</option>
<option>Abigail</option>
<option>David</option>
</select>

<input
placeholder="Password"
type="password"
value={password}
onChange={(e)=>setPassword(e.target.value)}
style={{width:"100%",padding:10,marginBottom:10}}
/>

<button onClick={handleLogin} style={{padding:10,width:"100%"}}>Login</button>

{error && <p style={{color:"red"}}>{error}</p>}

</div>

)

}