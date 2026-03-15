import { useState } from "react"

import Navbar from "./components/Navbar"

import Login from "./pages/Login"
import Dashboard from "./pages/Dashboard"
import Profiles from "./pages/Profiles"
import ProfileView from "./pages/ProfileView"

import Stock from "./pages/Stock"
import ShoppingList from "./pages/ShoppingList"

import FamilyTree from "./pages/FamilyTree"
import FamilyGallery from "./pages/FamilyGallery"
import FamilyTimeline from "./pages/FamilyTimeline"

import Calendar from "./pages/Calendar"
import Chat from "./pages/Chat"

import PrayerWall from "./pages/PrayerWall"
import LegacyVault from "./pages/LegacyVault"

import Quiz from "./pages/Quiz"
import Billboard from "./pages/Billboard"

import Planner from "./pages/Planner"
import MealPlanner from "./pages/MealPlanner"

import PersonalHealth from "./pages/PersonalHealth"
import ScreenTime from "./pages/ScreenTime"

export default function App(){

const [user,setUser] = useState(null)
const [page,setPage] = useState("dashboard")

// profile photos
const [profilePhotos,setProfilePhotos] = useState({})

// gallery photos
const [galleryPhotos,setGalleryPhotos] = useState([])

// selected profile
const [selectedProfile,setSelectedProfile] = useState(null)

if(!user){
return <Login onLogin={setUser}/>
}

return(

<div>

<Navbar setPage={setPage}/>

<div className="container">

<h2>Welcome {user}</h2>

{/* DASHBOARD */}

{page === "dashboard" && (
<Dashboard setPage={setPage}/>
)}

{/* PROFILES */}

{page === "profiles" && (
<Profiles
setPage={setPage}
setSelectedProfile={setSelectedProfile}
currentUser={user}
profilePhotos={profilePhotos}
setProfilePhotos={setProfilePhotos}
galleryPhotos={galleryPhotos}
setGalleryPhotos={setGalleryPhotos}
/>
)}

{/* SINGLE PROFILE PAGE */}

{page === "profileView" && (
<ProfileView
setPage={setPage}
selectedProfile={selectedProfile}
profilePhotos={profilePhotos}
galleryPhotos={galleryPhotos}
currentUser={user}
/>
)}

{/* GALLERY */}

{page === "gallery" && (
<FamilyGallery
setPage={setPage}
currentUser={user}
galleryPhotos={galleryPhotos}
/>
)}

{/* OTHER PAGES */}

{page === "personalHealth" && <PersonalHealth setPage={setPage}/>}

{page === "tree" && <FamilyTree setPage={setPage}/>}

{page === "timeline" && <FamilyTimeline setPage={setPage}/>}

{page === "calendar" && <Calendar setPage={setPage}/>}

{page === "chat" && <Chat setPage={setPage}/>}

{page === "prayer" && <PrayerWall setPage={setPage}/>}

{page === "vault" && <LegacyVault setPage={setPage}/>}

{page === "quiz" && <Quiz setPage={setPage}/>}

{page === "billboard" && <Billboard setPage={setPage}/>}

{page === "stock" && <Stock setPage={setPage}/>}

{page === "shopping" && <ShoppingList setPage={setPage}/>}

{page === "planner" && <Planner setPage={setPage}/>}

{page === "mealplanner" && <MealPlanner setPage={setPage}/>}

{page === "screentime" && <ScreenTime setPage={setPage}/>}

</div>

</div>

)

}