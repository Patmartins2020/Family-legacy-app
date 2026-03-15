export default function Dashboard({ setPage }) {

const cardStyle = {
padding:20,
borderRadius:12,
background:"#ffffff",
boxShadow:"0 4px 10px rgba(0,0,0,0.1)",
cursor:"pointer",
textAlign:"center",
fontSize:18,
fontWeight:"500"
}

const sectionStyle = {
display:"grid",
gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))",
gap:20,
marginTop:15,
marginBottom:30
}

return (

<div style={{padding:40,background:"#f5f7fb",minHeight:"100vh"}}>

<h1 style={{marginBottom:10}}>Family Dashboard</h1>

<p style={{color:"#666"}}>Your family's digital home</p>


<h2>Family</h2>

<div style={sectionStyle}>

<div style={cardStyle} onClick={()=>setPage("profiles")}>👨‍👩‍👧 Profiles</div>

<div style={cardStyle} onClick={()=>setPage("tree")}>🧬 Family Tree</div>

<div style={cardStyle} onClick={()=>setPage("gallery")}>📷 Gallery</div>

<div style={cardStyle} onClick={()=>setPage("timeline")}>📜 Timeline</div>

<div style={cardStyle} onClick={()=>setPage("birthdays")}>🎂 Birthdays</div>

<div style={cardStyle} onClick={()=>setPage("calendar")}>📅 Calendar</div>

<div style={cardStyle} onClick={()=>setPage("chat")}>💬 Chat</div>

<div style={cardStyle} onClick={()=>setPage("prayer")}>🙏 Prayer Wall</div>

<div style={cardStyle} onClick={()=>setPage("vault")}>🔒 Legacy Vault</div>

<div style={cardStyle} onClick={()=>setPage("quiz")}>🧠 Quiz</div>

<div style={cardStyle} onClick={()=>setPage("billboard")}>📢 Billboard</div>

</div>


<h2>Home Management</h2>

<div style={sectionStyle}>

<div style={cardStyle} onClick={()=>setPage("stock")}>📦 Household Stock</div>

<div style={cardStyle} onClick={()=>setPage("shopping")}>🛒 Shopping List</div>

<div style={cardStyle} onClick={()=>setPage("planner")}>📝 Daily Planner</div>

<div style={cardStyle} onClick={()=>setPage("mealplanner")}>🍽 Meal Planner</div>

</div>


<h2>Today's Alerts</h2>

<div style={{
background:"#fff",
padding:20,
borderRadius:12,
boxShadow:"0 4px 10px rgba(0,0,0,0.1)"
}}>

<ul>

<li>🎂 David's birthday in 10 days</li>

<li>📦 Milk stock is low</li>

<li>⏳ Bread expires tomorrow</li>

<li>🍽 Dinner plan not set</li>

</ul>

</div>

</div>

)

}