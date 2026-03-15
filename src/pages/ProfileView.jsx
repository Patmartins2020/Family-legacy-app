export default function ProfileView({
selectedProfile,
setPage,
profilePhotos,
galleryPhotos,
currentUser
}){

if(!selectedProfile){
return <p>No profile selected</p>
}

const photos = galleryPhotos.filter(
(photo)=>photo.owner === selectedProfile.name
)

return(

<div className="container">

<button
className="blue-btn"
onClick={()=>setPage("profiles")}
>
⬅ Back to Profiles
</button>

<h1>{selectedProfile.name}'s Profile</h1>

<img
src={profilePhotos[selectedProfile.name] || selectedProfile.photo}
className="profile-large"
/>

<p><strong>Role:</strong> {selectedProfile.role}</p>
<p><strong>Birthday:</strong> {selectedProfile.birthday}</p>

<p>{selectedProfile.bio}</p>


{/* PERSONAL FEATURES */}

<h3>Personal Features</h3>

<ul>

<li>
<button
className="green-btn"
onClick={()=>setPage("screentime")}
>
Screen Time Guide
</button>
</li>

<li>
<button
className="blue-btn"
onClick={()=>setPage("personalHealth")}
>
Personal Health (Private)
</button>
</li>

<li>Create Quiz</li>

<li>Personal To-Do List</li>

</ul>


{/* PERSONAL GALLERY */}

<h3>Personal Gallery</h3>

<div className="gallery-grid">

{photos.length > 0 ?

photos.map(photo =>(

<img
key={photo.id}
src={photo.src}
className="gallery-img"
/>

))

:

<p>No photos yet.</p>

}

</div>

</div>

)

}