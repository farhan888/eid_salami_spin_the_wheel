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

export default function SpinWheel({ message, onCenterTap, onComplete, phase, rewardKey, segments }) {
  const [rotation, setRotation] = useState(0);
  const gradient = useMemo(() => buildGradient(segments), [segments]);

  useEffect(() => {
    if (phase !== "spinning") {
      return undefined;
    }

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
  }, [onComplete, phase, rewardKey, segments]);

  const heading =
    phase === "ready"
      ? "Tap the Eid button in the middle when you are ready to spin."
      : "Whatever happens now is officially not your fault.";

  const footnote =
    phase === "ready"
      ? "Your reward is locked in by the backend already. This tap just starts the theatre."
      : phase === "revealed"
        ? "Tempted to tap again? The wheel has opinions."
        : "মুনাজাত ধর ভাই, এখন আর কিছু করার নাই।";

  return (
    <div className="card wheel-card">
      <div className="wheel-header">
        <p className="card-kicker">{phase === "ready" ? "Ready when you are" : "The wheel is deciding"}</p>
        <h2>{heading}</h2>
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
            const rotate = index * angleSize + angleSize / 2;

            return (
              <div
                className="wheel-label"
                key={segment.key}
                style={{ transform: `rotate(${rotate}deg)` }}
              >
                <span style={{ transform: `translateX(-50%) rotate(${-rotate}deg)` }}>
                  {segment.label}
                </span>
              </div>
            );
          })}

          <button
            className={`wheel-center-cap ${phase === "ready" ? "ready" : ""}`}
            onClick={onCenterTap}
            type="button"
          >
            {phase === "ready" ? "Tap to spin" : "Eid"}
          </button>
        </div>
      </div>

      {message && <div className={`message-banner ${message.tone}`}>{message.text}</div>}

      <p className="wheel-footnote">{footnote}</p>
    </div>
  );
}
