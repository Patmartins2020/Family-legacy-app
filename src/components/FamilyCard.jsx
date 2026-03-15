import { useNavigate } from "react-router-dom"

function FamilyCard({name,image,route}){

const navigate = useNavigate()

return(

<div
onClick={()=>navigate(route)}
style={{
width:"200px",
cursor:"pointer",
borderRadius:"15px",
overflow:"hidden",
boxShadow:"0 4px 12px rgba(0,0,0,0.2)",
textAlign:"center",
background:"white"
}}
><img
src={image}
alt={name}
style={{
width:"100%",
height:"200px",
objectFit:"cover"
}}
/>

<h3>{name}</h3></div>)

}

export default FamilyCard