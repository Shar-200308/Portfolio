import { useEffect, useRef } from "react";
import "./Tilt3DCard.css";

function Tilt3DCard({
  as: Tag = "div",
  className = "",
  maxTilt = 10,
  lift = 10,
  disabled = false,
  children,
  ...rest
}) {
  const cardRef = useRef(null);
  const frameRef = useRef(0);
  const canTiltRef = useRef(false);

  useEffect(() => {
    const hasFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    canTiltRef.current = !disabled && hasFinePointer && !reducedMotion;

    return () => {
      if (frameRef.current) {
        window.cancelAnimationFrame(frameRef.current);
      }
    };
  }, [disabled]);

  function handlePointerMove(event) {
    if (!canTiltRef.current) return;
    const node = cardRef.current;
    if (!node) return;

    const rect = node.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const px = Math.min(Math.max((event.clientX - rect.left) / rect.width, 0), 1);
    const py = Math.min(Math.max((event.clientY - rect.top) / rect.height, 0), 1);

    const rotY = (px - 0.5) * 2 * maxTilt;
    const rotX = -(py - 0.5) * 2 * maxTilt;

    if (frameRef.current) {
      window.cancelAnimationFrame(frameRef.current);
    }

    frameRef.current = window.requestAnimationFrame(() => {
      node.classList.add("is-tilting");
      node.style.setProperty("--rx", `${rotX.toFixed(2)}deg`);
      node.style.setProperty("--ry", `${rotY.toFixed(2)}deg`);
      node.style.setProperty("--gx", `${(px * 100).toFixed(1)}%`);
      node.style.setProperty("--gy", `${(py * 100).toFixed(1)}%`);
      node.style.setProperty("--glare-opacity", "1");
      node.style.setProperty("--tz", `${lift}px`);
    });
  }

  function handlePointerLeave() {
    const node = cardRef.current;
    if (!node) return;
    if (frameRef.current) {
      window.cancelAnimationFrame(frameRef.current);
    }
    node.classList.remove("is-tilting");
    node.style.setProperty("--rx", "0deg");
    node.style.setProperty("--ry", "0deg");
    node.style.setProperty("--glare-opacity", "0");
    node.style.setProperty("--tz", "0px");
  }

  return (
    <Tag
      ref={cardRef}
      className={`tilt3d-card ${className}`.trim()}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      {...rest}
    >
      <span className="tilt3d-sheen" aria-hidden="true" />
      {children}
    </Tag>
  );
}

export default Tilt3DCard;
