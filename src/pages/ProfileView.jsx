export default function ProfileView({ selectedProfile,setPage }){

if(!selectedProfile){
return <p>No profile selected</p>
}

return(

<div className="container">

<button
onClick={()=>setPage("profiles")}
className="blue-btn"
>
⬅ Back
</button>

<h1>{selectedProfile.name}'s Profile</h1>

<img
src={selectedProfile.photo}
className="profile-large"
/>

<p><strong>Role:</strong> {selectedProfile.role}</p>

<p><strong>Birthday:</strong> {selectedProfile.birthday}</p>

<p>{selectedProfile.bio}</p>

</div>

)

}