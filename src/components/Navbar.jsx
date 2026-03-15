export default function Navbar({ setPage }){

return(

<div className="navbar">

<h2 className="logo">Family Legacy</h2>

<div className="navlinks">

<button onClick={()=>setPage("dashboard")}>Dashboard</button>

<button onClick={()=>setPage("profiles")}>Profiles</button>

<button onClick={()=>setPage("chat")}>Chat</button>

<button onClick={()=>setPage("calendar")}>Calendar</button>

<button onClick={()=>setPage("billboard")}>Billboard</button>

<button onClick={()=>setPage("prayer")}>Prayer Wall</button>

<button onClick={()=>setPage("vault")}>Legacy Vault</button>

<button onClick={()=>setPage("planner")}>Planner</button>

<button onClick={()=>setPage("mealplanner")}>Meals</button>

</div>

</div>

)

}