import { useEffect, useState } from "react";
import "./CameraGrid.css";

const cameraFeeds = [
  {
    id: 1,
    name: "Front Door",
    type: "youtube",
    embedUrl:
      "https://www.youtube.com/embed/eHS1GrJeXEE?autoplay=1&mute=1&controls=0&loop=1&playlist=eHS1GrJeXEE&modestbranding=1&rel=0&playsinline=1",
  },
  {
    id: 2,
    name: "Living Room",
    type: "youtube",
    embedUrl:
      "https://www.youtube.com/embed/whlymAuRtzU?autoplay=1&mute=1&controls=0&loop=1&playlist=whlymAuRtzU&start=32&modestbranding=1&rel=0&playsinline=1",
  },
  {
    id: 3,
    name: "Backyard",
    type: "youtube",
    embedUrl:
      "https://www.youtube.com/embed/V3QMrftx3cQ?autoplay=1&mute=1&controls=0&loop=1&playlist=V3QMrftx3cQ&modestbranding=1&rel=0&playsinline=1",
  },
  {
    id: 4,
    name: "Garage",
    type: "youtube",
    embedUrl: "https://www.youtube.com/embed/u4SzzYX5HoI?autoplay=1&mute=1&controls=0&loop=1&playlist=u4SzzYX5HoI&modestbranding=1&rel=0&playsinline=1",
  },
];

const getTimestamp = () => {
  const now = new Date();
  const date = now.toLocaleDateString("en-GB");
  const time = now.toLocaleTimeString("en-GB", { hour12: false });
  return `${date} ${time}`;
};

const renderFeedMedia = (cam, isModal = false) => {
  if (cam.type === "youtube") {
    return (
      <iframe
        className={`camera-media ${isModal ? "modal-media" : ""}`}
        src={cam.embedUrl}
        title={`${cam.name} security camera feed`}
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
        tabIndex={-1}
      ></iframe>
    );
  }

  return (
    <video
      className={`camera-media ${isModal ? "modal-media" : ""}`}
      src={cam.videoUrl}
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      aria-label={`${cam.name} live feed`}
    />
  );
};

const CameraGrid = () => {
  const [activeCamera, setActiveCamera] = useState(null);
  const [timestamp, setTimestamp] = useState(getTimestamp());

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTimestamp(getTimestamp());
    }, 1000);

    return () => window.clearInterval(timer);
  }, []);

  const closeModal = () => setActiveCamera(null);

  return (
    <section className="camera-grid-container glass-panel">
      <h2>Camera Grid</h2>

      <div className="camera-grid">
        {cameraFeeds.map((cam) => (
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
            {renderFeedMedia(cam)}
            <div className="cctv-overlay" aria-hidden="true"></div>
            <div className="scanline" aria-hidden="true"></div>
            <div className="flicker" aria-hidden="true"></div>
            <div className="overlay">
              <span className="rec">REC</span>
              <span className="camera-time">{timestamp}</span>
              <span className="cam-name">{cam.name}</span>
            </div>
          </div>
        ))}
      </div>

      {activeCamera && (
        <div className="modal" onClick={closeModal}>
          <div className="modal-content" onClick={(event) => event.stopPropagation()}>
            <button className="back-modal" onClick={closeModal}>
              Back
            </button>
            <button
              className="close-modal"
              onClick={closeModal}
              aria-label="Close fullscreen feed"
            >
              x
            </button>
            {renderFeedMedia(activeCamera, true)}
            <p>{activeCamera.name}</p>
          </div>
        </div>
      )}
    </section>
  );
};

export default CameraGrid;