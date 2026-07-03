export default function GalleryPage() {
  return (
    <div className="page-gallery">
      <section className="page-hero">
        <div className="container">
          <h1>Galerie</h1>
          <p className="lead">Photos et vidéos de nos activités</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid-3">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="card gallery-item">
                <div className="gallery-placeholder">
                  <div className="placeholder-icon">🖼️</div>
                  <p>Image {i}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}