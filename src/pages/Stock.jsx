import { useState } from "react"

export default function Stock({ setPage }) {

const [items, setItems] = useState([
  { name: "Milk", quantity: 1, expiry: "2026-03-20" },
  { name: "Rice", quantity: 5, expiry: "" },
  { name: "Bread", quantity: 1, expiry: "2026-03-18" }
])

const [newItem, setNewItem] = useState("")
const [expiry, setExpiry] = useState("")
const [scanMode, setScanMode] = useState(false)

function addItem(){

if(newItem.trim()==="") return

const existing = items.find(i => i.name === newItem)

if(existing){

const updated = items.map(i =>
i.name === newItem ? {...i, quantity:i.quantity+1} : i
)

setItems(updated)

}else{

setItems([
...items,
{ name:newItem, quantity:1, expiry:expiry }
])

}

setNewItem("")
setExpiry("")
}

function increase(index){

const updated=[...items]
updated[index].quantity++
setItems(updated)

}

function decrease(index){

const updated=[...items]

if(updated[index].quantity>0){
updated[index].quantity--
}

setItems(updated)

}

function deleteItem(index){

const updated = items.filter((_,i)=>i!==index)
setItems(updated)

}

return(

<div style={{padding:40,background:"#f4f6fb",minHeight:"100vh"}}>

<button onClick={()=>setPage("dashboard")}>
⬅ Back to Dashboard
</button>

<h1>Household Stock</h1>

<div style={{marginTop:20,display:"flex",gap:10,flexWrap:"wrap"}}>

<input
placeholder="Item name"
value={newItem}
onChange={(e)=>setNewItem(e.target.value)}
style={{padding:10}}
/>

<input
type="date"
value={expiry}
onChange={(e)=>setExpiry(e.target.value)}
style={{padding:10}}
/>

<button onClick={addItem}>
Add Item
</button>

</div>

<h3 style={{marginTop:30}}>Barcode Scanner</h3>

<button onClick={()=>setScanMode(!scanMode)}>
📷 Open Scanner
</button>

{scanMode && (

<div style={{
marginTop:20,
padding:20,
background:"#fff",
borderRadius:10,
boxShadow:"0 2px 6px rgba(0,0,0,0.1)"
}}>

Camera scanner will appear here later.

</div>

)}

<div style={{marginTop:30}}>

{items.map((item,index)=>{

const lowStock = item.quantity <= 1

return(

<div
key={index}
style={{
display:"flex",
justifyContent:"space-between",
alignItems:"center",
background:"#fff",
padding:15,
marginBottom:10,
borderRadius:10,
boxShadow:"0 2px 6px rgba(0,0,0,0.1)"
}}
>

<div>

<strong>{item.name}</strong>

<div>

Qty: {item.quantity}

{lowStock && (
<span style={{color:"red",marginLeft:10}}>
⚠ Low Stock
</span>
)}

</div>

{item.expiry && (

<div style={{fontSize:12,color:"#666"}}>
Expires: {item.expiry}
</div>

)}

</div>

<div style={{display:"flex",gap:10}}>

<button onClick={()=>decrease(index)}>-</button>
<button onClick={()=>increase(index)}>+</button>
<button onClick={()=>deleteItem(index)}>🗑</button>

</div>

</div>

)

})}

</div>

</div>

)

}