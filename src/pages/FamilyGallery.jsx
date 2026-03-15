function canViewPhoto(photo, viewerName) {
  if (photo.visibility === "everyone") return true
  if (photo.visibility === "private") return photo.owner === viewerName
  if (photo.visibility === "selected") {
    return photo.owner === viewerName || photo.allowedMembers.includes(viewerName)
  }
  return false
}

export default function FamilyGallery({ setPage, currentUser, galleryPhotos }) {
  const visiblePhotos = galleryPhotos.filter((photo) =>
    canViewPhoto(photo, currentUser)
  )

  return (
    <div style={{ padding: 30 }}>
      <button onClick={() => setPage("dashboard")}>
        ⬅ Back to Dashboard
      </button>

      <h1>Family Gallery</h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))",
          gap: 20,
          marginTop: 20
        }}
      >
        {visiblePhotos.length > 0 ? (
          visiblePhotos.map((photo) => (
            <div
              key={photo.id}
              style={{
                background: "#fff",
                padding: 10,
                borderRadius: 12,
                border: "1px solid #ddd"
              }}
            >
              <img
                src={photo.src}
                style={{
                  width: "100%",
                  height: 180,
                  objectFit: "cover",
                  borderRadius: 10
                }}
              />
              <p><strong>{photo.owner}</strong></p>
              <p style={{ fontSize: 12, color: "#666" }}>
                Visibility: {photo.visibility}
              </p>
            </div>
          ))
        ) : (
          <p>No visible photos yet.</p>
        )}
      </div>
    </div>
  )
}