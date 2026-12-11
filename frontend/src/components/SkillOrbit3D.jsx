import { useEffect, useMemo, useRef, useState } from "react";
import "./SkillOrbit3D.css";

function buildSpherePoints(count) {
  const points = [];
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i += 1) {
    const y = 1 - (i / Math.max(count - 1, 1)) * 2;
    const radiusAtY = Math.sqrt(Math.max(1 - y * y, 0));
    const theta = goldenAngle * i;
    points.push({
      x: Math.cos(theta) * radiusAtY,
      y,
      z: Math.sin(theta) * radiusAtY,
    });
  }
  return points;
}

function SkillOrbit3D({ skills }) {
  const [activeSkillName, setActiveSkillName] = useState("");
  const [angles, setAngles] = useState({ rx: 0.25, ry: 0.4 });
  const [stageRadius, setStageRadius] = useState(156);
  const stageRef = useRef(null);
  const pausedRef = useRef(false);
  const dragRef = useRef({
    active: false,
    lastX: 0,
    lastY: 0,
    velX: 0,
    velY: 0.35,
  });

  const basePoints = useMemo(() => buildSpherePoints(skills.length), [skills.length]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return undefined;

    const updateRadius = () => {
      const rect = stage.getBoundingClientRect();
      const nextRadius = Math.max(
        78,
        Math.min(162, Math.min(rect.width - 130, rect.height - 150) * 0.48)
      );
      setStageRadius(Math.round(nextRadius));
    };

    updateRadius();
    const observer = new ResizeObserver(updateRadius);
    observer.observe(stage);
    window.addEventListener("resize", updateRadius);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateRadius);
    };
  }, []);

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionQuery.matches) return undefined;

    let rafId = 0;
    let prevTime = performance.now();

    const step = (now) => {
      const dt = Math.max(0, Math.min((now - prevTime) / 1000, 0.05));
      prevTime = now;

      if (!dragRef.current.active && !pausedRef.current) {
        setAngles((prev) => ({
          rx: Math.max(-1.1, Math.min(1.1, prev.rx + dragRef.current.velX * dt)),
          ry: prev.ry + dragRef.current.velY * dt,
        }));
        dragRef.current.velX *= 0.92;
        dragRef.current.velY = dragRef.current.velY * 0.94 + 0.32 * 0.06;
      }
      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  const handlePointerDown = (event) => {
    if (event.target instanceof Element && event.target.closest("button")) {
      return;
    }
    dragRef.current.active = true;
    dragRef.current.lastX = event.clientX;
    dragRef.current.lastY = event.clientY;
    event.currentTarget.setPointerCapture?.(event.pointerId);
  };

  const handlePointerMove = (event) => {
    if (!dragRef.current.active) return;
    const dx = event.clientX - dragRef.current.lastX;
    const dy = event.clientY - dragRef.current.lastY;
    dragRef.current.lastX = event.clientX;
    dragRef.current.lastY = event.clientY;
    dragRef.current.velY = dx * 0.24;
    dragRef.current.velX = -dy * 0.2;

    setAngles((prev) => ({
      rx: Math.max(-1.1, Math.min(1.1, prev.rx - dy * 0.006)),
      ry: prev.ry + dx * 0.008,
    }));
  };

  const handlePointerUp = () => {
    dragRef.current.active = false;
  };

  const cosY = Math.cos(angles.ry);
  const sinY = Math.sin(angles.ry);
  const cosX = Math.cos(angles.rx);
  const sinX = Math.sin(angles.rx);
  const compactFactor = stageRadius < 110 ? 0.84 : 1;

  const projected = skills.map((skill, idx) => {
    const pt = basePoints[idx] || { x: 0, y: 0, z: 1 };
    const x1 = pt.x * cosY - pt.z * sinY;
    const z1 = pt.z * cosY + pt.x * sinY;
    const y2 = pt.y * cosX - z1 * sinX;
    const z2 = z1 * cosX + pt.y * sinX;

    const perspective = 420 / (420 - z2 * stageRadius);
    const screenX = x1 * stageRadius * perspective;
    const screenY = y2 * stageRadius * perspective - 18;
    const scale = (0.7 + ((z2 + 1) / 2) * 0.46) * compactFactor;
    const opacity = 0.42 + ((z2 + 1) / 2) * 0.58;

    return {
      skill,
      screenX,
      screenY,
      scale,
      opacity,
      zIndex: Math.round((z2 + 2) * 100),
    };
  });

  return (
    <div className="skill-orbit-wrapper">
      <div
        ref={stageRef}
        className="skill-orbit-stage"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onPointerEnter={(event) => {
          if (event.pointerType === "mouse") {
            pausedRef.current = true;
          }
        }}
        onPointerLeave={(event) => {
          if (event.pointerType === "mouse") {
            pausedRef.current = false;
          }
          dragRef.current.active = false;
        }}
        role="region"
        aria-label="Interactive 3D skill sphere"
      >
        <div className="skill-orbit-ring ring-a" aria-hidden="true" />
        <div className="skill-orbit-ring ring-b" aria-hidden="true" />

        {projected.map(({ skill, screenX, screenY, scale, opacity, zIndex }) => (
          <button
            key={skill.name}
            type="button"
            className={`skill-orbit-node ${
              activeSkillName === skill.name ? "selected" : ""
            }`}
            style={{
              transform: `translate(-50%, -50%) translate3d(${screenX.toFixed(1)}px, ${screenY.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`,
              opacity: opacity.toFixed(2),
              zIndex,
            }}
            onClick={() =>
              setActiveSkillName((prev) => (prev === skill.name ? "" : skill.name))
            }
          >
            <i className={skill.icon} aria-hidden="true" />
            <span>{skill.name}</span>
          </button>
        ))}

        <div className="skill-orbit-hint">Drag sphere to rotate 360°</div>
      </div>
    </div>
  );
}

export default SkillOrbit3D;
