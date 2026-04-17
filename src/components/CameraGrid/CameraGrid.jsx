import { useState } from "react";
import "./CameraGrid.css";
import { cameras } from "../../data/mockData";

const CameraGrid = () => {
  const [activeCamera, setActiveCamera] = useState(null);
  const closeModal = () => setActiveCamera(null);

  return (
    <section className="camera-grid-container glass-panel">
      <h2>Camera Grid</h2>

      <div className="camera-grid">
        {cameras.map((cam) => (
          <div
            key={cam.id}
            className="camera-card"
            onClick={() => setActiveCamera(cam)}
            role="button"
            tabIndex={0}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                setActiveCamera(cam);
              }
            }}
          >
            <img src={cam.image} alt={cam.name} />
            <div className="scanline" aria-hidden="true"></div>
            <div className="overlay">
              <span className="rec">REC</span>
              <span className="cam-name">{cam.name}</span>
            </div>
          </div>
        ))}
      </div>

      {activeCamera && (
        <div className="modal" onClick={closeModal}>
          <div className="modal-content" onClick={(event) => event.stopPropagation()}>
            <button
              className="close-modal"
              onClick={closeModal}
              aria-label="Close fullscreen feed"
            >
              x
            </button>
            <img src={activeCamera.image} alt={activeCamera.name} />
            <p>{activeCamera.name}</p>
          </div>
        </div>
      )}
    </section>
  );
};

export default CameraGrid;