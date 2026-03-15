import { useRef, useState } from "react"

import daddy from "../assets/family/daddy.jpg"
import mummy from "../assets/family/mummy.jpg"
import victory from "../assets/family/victory.jpg"
import abigail from "../assets/family/abigail.jpg"
import david from "../assets/family/david.jpg"

const family = [
{
name:"Daddy",
role:"Father",
birthday:"24 Feb 1975",
photo:daddy,
bio:"Leader of the family and builder of our family legacy."
},
{
name:"Mummy",
role:"Mother",
birthday:"03 Oct 1978",
photo:mummy,
bio:"Heart of the home bringing love, peace and wisdom."
},
{
name:"Victory",
role:"Son",
birthday:"18 Jul 2007",
photo:victory,
bio:"Full of dreams and determination."
},
{
name:"Abigail",
role:"Daughter",
birthday:"18 Sept 2012",
photo:abigail,
bio:"Joyful spirit bringing happiness to the family."
},
{
name:"David",
role:"Son",
birthday:"19 May 2014",
photo:david,
bio:"Curious and energetic explorer."
}
]

function canViewPhoto(photo,viewer){

if(photo.visibility==="everyone") return true

if(photo.visibility==="private")
return photo.owner===viewer

if(photo.visibility==="selected")
return photo.owner===viewer || photo.allowedMembers.includes(viewer)

return false
}

export default function Profiles({
setPage,
setSelectedProfile,
currentUser,
profilePhotos,
setProfilePhotos,
galleryPhotos,
setGalleryPhotos
}){
  
const [selected,setSelected] = useState(null)

const [uploadPhoto,setUploadPhoto] = useState(null)
const [visibility,setVisibility] = useState("everyone")
const [allowedMembers,setAllowedMembers] = useState([])

const profileInputRef = useRef(null)


function changeProfilePhoto(e){

if(!selected) return

const file = e.target.files?.[0]

if(!file) return

const url = URL.createObjectURL(file)

setProfilePhotos(prev=>({
...prev,
[selected.name]:url
}))

}


function uploadGalleryPhoto(e){

const file = e.target.files?.[0]

if(!file) return

const url = URL.createObjectURL(file)

setUploadPhoto(url)

}


function toggleMember(member){

setAllowedMembers(prev =>

prev.includes(member)
? prev.filter(m => m !== member)
: [...prev,member]

)

}


function saveGalleryPhoto(){

if(!uploadPhoto || !selected) return

setGalleryPhotos(prev => [

{
id:Date.now(),
owner:selected.name,
src:uploadPhoto,
visibility,
allowedMembers
},

...prev

])

setUploadPhoto(null)
setVisibility("everyone")
setAllowedMembers([])

}


const visiblePhotos = selected

? galleryPhotos.filter(photo =>
photo.owner===selected.name &&
canViewPhoto(photo,currentUser)
)

: []


return(

<div className="container">

<h1>Family Members</h1>


{/* FAMILY GRID */}

<div className="family-grid">

{family.map(member =>(

<div
key={member.name}
className="card"
onClick={()=>{
setSelectedProfile(member)
setPage("profileView")
}}
>

<img
src={profilePhotos[member.name] || member.photo}
className="profile-img"
/>

<h3>{member.name}</h3>
<p>{member.role}</p>

</div>

))}

</div>



{/* PROFILE PAGE */}

{selected && (

<div className="profile-box">

<h2>{selected.name}'s Profile</h2>


<input
type="file"
ref={profileInputRef}
accept="image/*"
style={{display:"none"}}
onChange={changeProfilePhoto}
/>


<img
src={profilePhotos[selected.name] || selected.photo}
className="profile-large"
onClick={()=>profileInputRef.current.click()}
title="Click to change profile picture"
/>


<p><b>Role:</b> {selected.role}</p>
<p><b>Birthday:</b> {selected.birthday}</p>

<p>{selected.bio}</p>



{/* UPLOAD PHOTO */}

<h3>Upload Photo</h3>

<input
type="file"
accept="image/*"
onChange={uploadGalleryPhoto}
/>



{uploadPhoto &&(

<div className="upload-preview">

<img
src={uploadPhoto}
className="preview-img"
/>


<h4>Visibility</h4>

<select
value={visibility}
onChange={e=>setVisibility(e.target.value)}
>

<option value="everyone">Everyone</option>
<option value="selected">Selected Members</option>
<option value="private">Only Me</option>

</select>



{visibility==="selected" &&(

<div className="member-select">

<h4>Select Members</h4>

{family
.filter(m=>m.name!==selected.name)
.map(member =>(

<label key={member.name}>

<input
type="checkbox"
checked={allowedMembers.includes(member.name)}
onChange={()=>toggleMember(member.name)}
/>

{member.name}

</label>

))}

</div>

)}



<button
className="save-btn"
onClick={saveGalleryPhoto}
>
Save Photo
</button>

</div>

)}



{/* PERSONAL GALLERY */}

<h3>Personal Gallery</h3>

<div className="gallery-grid">

{visiblePhotos.length>0

? visiblePhotos.map(photo =>(

<img
key={photo.id}
src={photo.src}
className="gallery-img"
/>

))

: <p>No visible photos yet.</p>

}

</div>



{/* FEATURES */}

<h3>Personal Features</h3>

<ul>

<li>Create Quiz</li>
<li>Personal To-Do List</li>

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

</ul>

</div>

)}

</div>

)

}