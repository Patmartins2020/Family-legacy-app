import { useState } from "react"

export default function MealPlanner({ setPage }) {

const [meals,setMeals] = useState([])

const [day,setDay] = useState("")
const [mealType,setMealType] = useState("")
const [mealName,setMealName] = useState("")

function addMeal(){

if(!day || !mealType || !mealName) return

setMeals([
{day,mealType,mealName},
...meals
])

setDay("")
setMealType("")
setMealName("")

}

return(

<div style={{padding:40}}>

<button onClick={()=>setPage("dashboard")}>
⬅ Back to Dashboard
</button>

<h1>Family Meal Planner</h1>

<p>Plan meals for the family during the week.</p>

<div style={{
marginTop:20,
border:"1px solid #ccc",
padding:20,
borderRadius:10
}}>

<h3>Add Meal Plan</h3>

<select
value={day}
onChange={(e)=>setDay(e.target.value)}
style={{width:"100%",padding:10,marginBottom:10}}
>

<option value="">Select Day</option>
<option>Monday</option>
<option>Tuesday</option>
<option>Wednesday</option>
<option>Thursday</option>
<option>Friday</option>
<option>Saturday</option>
<option>Sunday</option>

</select>

<select
value={mealType}
onChange={(e)=>setMealType(e.target.value)}
style={{width:"100%",padding:10,marginBottom:10}}
>

<option value="">Meal Type</option>
<option>Breakfast</option>
<option>Lunch</option>
<option>Dinner</option>

</select>

<input
placeholder="Meal name"
value={mealName}
onChange={(e)=>setMealName(e.target.value)}
style={{width:"100%",padding:10,marginBottom:10}}
/>

<button onClick={addMeal} style={{padding:10}}>
Add Meal
</button>

</div>

<h2 style={{marginTop:40}}>Weekly Meals</h2>

<div style={{display:"grid",gap:15,marginTop:20}}>

{meals.map((meal,index)=>(

<div
key={index}
style={{
border:"1px solid #ddd",
padding:20,
borderRadius:10,
background:"#fff"
}}
>

<h3>{meal.day}</h3>

<p>{meal.mealType}: {meal.mealName}</p>

</div>

))}

</div>

</div>

)

}