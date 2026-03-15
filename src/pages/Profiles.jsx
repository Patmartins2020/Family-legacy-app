import { useRef, useState } from "react"

import daddy from "../assets/family/daddy.jpg"
import mummy from "../assets/family/mummy.jpg"
import victory from "../assets/family/victory.jpg"
import abigail from "../assets/family/abigail.jpg"
import david from "../assets/family/david.jpg"

const family = [
  {
    name: "Daddy",
    role: "Father",
    birthday: "24 Feb 1975",
    photo: daddy,
    bio: "Leader of the family and builder of our family legacy."
  },
  {
    name: "Mummy",
    role: "Mother",
    birthday: "03 Oct 1978",
    photo: mummy,
    bio: "Heart of the home bringing love, peace and wisdom."
  },
  {
    name: "Victory",
    role: "Son",
    birthday: "18 Jul 2007",
    photo: victory,
    bio: "Full of dreams and determination."
  },
  {
    name: "Abigail",
    role: "Daughter",
    birthday: "18 Sept 2012",
    photo: abigail,
    bio: "Joyful spirit bringing happiness to the family."
  },
  {
    name: "David",
    role: "Son",
    birthday: "19 May 2014",
    photo: david,
    bio: "Curious and energetic explorer."
  }
]

function canViewPhoto(photo, viewerName) {
  if (photo.visibility === "everyone") return true
  if (photo.visibility === "private") return photo.owner === viewerName
  if (photo.visibility === "selected") {
    return photo.owner === viewerName || photo.allowedMembers.includes(viewerName)
  }
  return false
}

export default function Profiles({
  setPage,
  currentUser,
  profilePhotos,
  setProfilePhotos,
  galleryPhotos,
  setGalleryPhotos
}) {
  const [selected, setSelected] = useState(null)

  const [uploadPhoto, setUploadPhoto] = useState(null)
  const [visibility, setVisibility] = useState("everyone")
  const [allowedMembers, setAllowedMembers] = useState([])

  const profileInputRef = useRef(null)

  function handleProfilePhotoChange(e) {
    if (!selected) return
    const file = e.target.files?.[0]
    if (!file) return

    const imageUrl = URL.createObjectURL(file)

    setProfilePhotos((prev) => ({
      ...prev,
      [selected.name]: imageUrl
    }))
  }

  function handleGalleryPhotoChange(e) {
    const file = e.target.files?.[0]
    if (!file) return

    const imageUrl = URL.createObjectURL(file)
    setUploadPhoto(imageUrl)
  }

  function toggleMember(memberName) {
    setAllowedMembers((prev) =>
      prev.includes(memberName)
        ? prev.filter((m) => m !== memberName)
        : [...prev, memberName]
    )
  }

  function saveGalleryPhoto() {
    if (!selected || !uploadPhoto) return

    setGalleryPhotos((prev) => [
      {
        id: Date.now(),
        owner: selected.name,
        src: uploadPhoto,
        visibility,
        allowedMembers
      },
      ...prev
    ])

    setUploadPhoto(null)
    setVisibility("everyone")
    setAllowedMembers([])
  }

  const visibleProfilePhotos = selected
    ? galleryPhotos.filter(
        (photo) => photo.owner === selected.name && canViewPhoto(photo, currentUser)
      )
    : []

  return (
    <div style={{ padding: 30 }}>
      <h1>Family Members</h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))",
          gap: 20
        }}
      >
        {family.map((person, index) => (
          <div
            key={index}
            style={{
              border: "1px solid #ddd",
              padding: 10,
              borderRadius: 10,
              cursor: "pointer",
              background: "#fff"
            }}
            onClick={() => setSelected(person)}
          >
            <img
              src={profilePhotos[person.name] || person.photo}
              style={{
                width: "100%",
                height: "220px",
                objectFit: "cover",
                borderRadius: 10
              }}
            />

            <h3>{person.name}</h3>
            <p>{person.role}</p>
          </div>
        ))}
      </div>

      {selected && (
        <div
          style={{
            marginTop: 40,
            padding: 20,
            border: "2px solid #333",
            borderRadius: 15,
            background: "#f9f9f9"
          }}
        >
          <h2>{selected.name}'s Profile</h2>

          <input
            ref={profileInputRef}
            type="file"
            accept="image/*"
            onChange={handleProfilePhotoChange}
            style={{ display: "none" }}
          />

          <img
            src={profilePhotos[selected.name] || selected.photo}
            onClick={() => profileInputRef.current?.click()}
            title="Click to change profile picture"
            style={{
              width: 200,
              height: 200,
              objectFit: "cover",
              borderRadius: 15,
              marginBottom: 10,
              cursor: "pointer",
              border: "3px solid #ddd"
            }}
          />

          <p><strong>Role:</strong> {selected.role}</p>
          <p><strong>Birthday:</strong> {selected.birthday}</p>
          <p>{selected.bio}</p>

          <h3>Upload Photos</h3>

          <input type="file" accept="image/*" onChange={handleGalleryPhotoChange} />

          {uploadPhoto && (
            <div style={{ marginTop: 15 }}>
              <img
                src={uploadPhoto}
                style={{
                  width: 200,
                  height: 200,
                  objectFit: "cover",
                  borderRadius: 12
                }}
              />

              <div style={{ marginTop: 15 }}>
                <h4>Photo Visibility</h4>

                <select
                  value={visibility}
                  onChange={(e) => setVisibility(e.target.value)}
                >
                  <option value="everyone">Everyone</option>
                  <option value="selected">Selected Members</option>
                  <option value="private">Only Me</option>
                </select>
              </div>

              {visibility === "selected" && (
                <div style={{ marginTop: 15 }}>
                  <h4>Select Members</h4>

                  {family
                    .filter((member) => member.name !== selected.name)
                    .map((member, index) => (
                      <label key={index} style={{ display: "block" }}>
                        <input
                          type="checkbox"
                          checked={allowedMembers.includes(member.name)}
                          onChange={() => toggleMember(member.name)}
                        />
                        {member.name}
                      </label>
                    ))}
                </div>
              )}

              <button
                onClick={saveGalleryPhoto}
                style={{
                  marginTop: 15,
                  padding: "8px 14px",
                  borderRadius: 6,
                  border: "none",
                  background: "#2563eb",
                  color: "#fff",
                  cursor: "pointer"
                }}
              >
                Save Photo
              </button>
            </div>
          )}

          <h3 style={{ marginTop: 25 }}>Personal Gallery</h3>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(150px,1fr))",
              gap: 15
            }}
          >
            {visibleProfilePhotos.length > 0 ? (
              visibleProfilePhotos.map((photo) => (
                <img
                  key={photo.id}
                  src={photo.src}
                  style={{
                    width: "100%",
                    height: 150,
                    objectFit: "cover",
                    borderRadius: 10
                  }}
                />
              ))
            ) : (
              <p>No visible photos yet.</p>
            )}
          </div>

          <h3 style={{ marginTop: 20 }}>Personal Features</h3>

          <ul>
            <li>Create Quiz</li>
            <li>Personal To-Do List</li>
            <li>Personal Gallery</li>

            <li>
              <button
                onClick={() => setPage("screentime")}
                style={{
                  padding: "8px 14px",
                  borderRadius: "6px",
                  border: "none",
                  background: "#10b981",
                  color: "#fff",
                  cursor: "pointer"
                }}
              >
                Screen Time Guide
              </button>
            </li>

            <li>
              <button
                onClick={() => setPage("personalHealth")}
                style={{
                  padding: "8px 14px",
                  marginTop: "8px",
                  borderRadius: "6px",
                  border: "none",
                  background: "#3b82f6",
                  color: "#fff",
                  cursor: "pointer"
                }}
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