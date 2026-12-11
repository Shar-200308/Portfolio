import { useEffect, useRef, useState } from "react";
import { ArrowRight, Unlock } from "lucide-react";
import Tilt3DCard from "./Tilt3DCard";
import "./WelcomePortal.css";

function WelcomePortal({ onStartUnlock, onEnter }) {
  const [isUnlocking, setIsUnlocking] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  function handleUnlock() {
    if (isUnlocking) return;
    setIsUnlocking(true);
    onStartUnlock?.();
    timerRef.current = window.setTimeout(() => {
      onEnter();
    }, 550);
  }

  return (
    <div className={`welcome-portal ${isUnlocking ? "unlocking" : ""}`}>
      <div className="welcome-card-shell">
        <Tilt3DCard className="welcome-card" maxTilt={9} lift={12}>
          <div className="welcome-card-top-bar" aria-hidden="true" />

          <div className="welcome-badge depth-sm">
            <span className="welcome-badge-dot" />
            <span>3D PORTFOLIO ACCESS</span>
          </div>

          {/* Clickable 3D Gyroscopic Profile Photo */}
          <button
            type="button"
            className="welcome-avatar-btn depth-lg"
            onClick={handleUnlock}
            aria-label="Click to unlock portfolio"
            title="Click my photo to enter portfolio"
          >
            <span className="welcome-gyro-ring ring-outer" aria-hidden="true" />
            <span className="welcome-gyro-ring ring-inner" aria-hidden="true" />
            <div className="welcome-avatar-ring">
              <img
                src="/Sharan M.jpeg"
                alt="Sharan M"
                className="welcome-avatar-img"
              />
              <div className="welcome-avatar-overlay">
                <Unlock size={26} />
              </div>
            </div>
          </button>

          <h1 className="welcome-name depth-md">Sharan M</h1>
          <p className="welcome-role depth-sm">
            Full Stack Developer & Software Engineer
          </p>

          {/* Tactile 3D Extruded Enter Button */}
          <button
            type="button"
            className="welcome-enter-btn depth-md"
            onClick={handleUnlock}
          >
            <span>Enter Portfolio</span>
            <ArrowRight size={18} />
          </button>

          <p className="welcome-hint depth-sm">
            Click photo or button to unlock • Drag backdrop to orbit
          </p>
        </Tilt3DCard>
      </div>
    </div>
  );
}

export default WelcomePortal;
