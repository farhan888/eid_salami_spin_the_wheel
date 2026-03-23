import React, { useEffect, useMemo, useState } from "react";


function buildGradient(segments) {
  const angleSize = 360 / segments.length;
  const colorStops = segments.map((segment, index) => {
    const start = index * angleSize;
    const end = start + angleSize;
    return `${segment.color} ${start}deg ${end}deg`;
  });

  return `conic-gradient(${colorStops.join(", ")})`;
}

function getTargetRotation(segments, rewardKey) {
  const rewardIndex = segments.findIndex((segment) => segment.key === rewardKey);
  const angleSize = 360 / segments.length;
  const rewardCenter = rewardIndex * angleSize + angleSize / 2;
  return 360 * 6 + (360 - rewardCenter);
}

export default function SpinWheel({ onComplete, rewardKey, segments }) {
  const [rotation, setRotation] = useState(0);
  const gradient = useMemo(() => buildGradient(segments), [segments]);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setRotation(getTargetRotation(segments, rewardKey));
    }, 160);

    const completeId = window.setTimeout(() => {
      onComplete();
    }, 4800);

    return () => {
      window.clearTimeout(timeoutId);
      window.clearTimeout(completeId);
    };
  }, [onComplete, rewardKey, segments]);

  return (
    <div className="card wheel-card">
      <div className="wheel-header">
        <p className="card-kicker">The wheel is deciding</p>
        <h2>Whatever happens now is officially not your fault.</h2>
      </div>

      <div className="wheel-stage">
        <div className="wheel-pointer" aria-hidden="true" />

        <div
          className="wheel-surface"
          style={{
            backgroundImage: gradient,
            transform: `rotate(${rotation}deg)`,
          }}
        >
          {segments.map((segment, index) => {
            const angleSize = 360 / segments.length;
            const rotate = index * angleSize;

            return (
              <div
                className="wheel-label"
                key={segment.key}
                style={{ transform: `translateX(-50%) rotate(${rotate}deg)` }}
              >
                <span style={{ transform: `rotate(${angleSize / 2}deg)` }}>{segment.label}</span>
              </div>
            );
          })}

          <div className="wheel-center-cap">Eid</div>
        </div>
      </div>

      <p className="wheel-footnote">Backend-chosen destiny. Frontend-approved theatrics.</p>
    </div>
  );
}
