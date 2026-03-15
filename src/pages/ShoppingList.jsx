import { useState } from "react"

export default function ShoppingList({ setPage }) {

const [items,setItems] = useState([
{ name:"Milk", bought:false },
{ name:"Bread", bought:false }
])

const [newItem,setNewItem] = useState("")

function addItem(){

if(newItem.trim()==="") return

setItems([
...items,
{ name:newItem, bought:false }
])

setNewItem("")
}

function toggleBought(index){

const updated=[...items]
updated[index].bought=!updated[index].bought
setItems(updated)

}

function deleteItem(index){

const updated = items.filter((_,i)=>i!==index)
setItems(updated)

}

return(

<div style={{padding:40}}>

<button onClick={()=>setPage("dashboard")}>
⬅ Back to Dashboard
</button>

<h1>Shopping List</h1>

<div style={{marginTop:20}}>

<input
placeholder="Add item"
value={newItem}
onChange={(e)=>setNewItem(e.target.value)}
style={{padding:10}}
/>

<button onClick={addItem}>
Add
</button>

</div>

<div style={{marginTop:30}}>

{items.map((item,index)=>(

<div
key={index}
style={{
display:"flex",
justifyContent:"space-between",
background:"#fff",
padding:15,
marginBottom:10,
borderRadius:10
}}
>

<span
style={{
textDecoration:item.bought ? "line-through":"none"
}}
>

{item.name}

</span>

<div>

<button onClick={()=>toggleBought(index)}>
{item.bought ? "Undo":"Bought"}
</button>

<button onClick={()=>deleteItem(index)}>
🗑
</button>

</div>

</div>

))}

</div>

</div>

)

}