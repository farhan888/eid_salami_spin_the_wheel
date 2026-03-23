import React, { useEffect } from "react";

import confetti from "canvas-confetti";


export default function RewardReveal({ onReset, rewardLabel }) {
  useEffect(() => {
    const originY = window.innerWidth < 768 ? 0.72 : 0.65;

    confetti({
      particleCount: 90,
      spread: 80,
      origin: { x: 0.5, y: originY },
      colors: ["#ff6b35", "#ffd166", "#06d6a0", "#118ab2", "#ef476f"],
    });
  }, []);

  return (
    <div className="card reveal-card">
      <p className="card-kicker">The wheel has spoken</p>
      <h2>{rewardLabel}</h2>
      <p className="card-copy">
        May this Eid reward arrive with style, sparkle, and at least one dramatic retelling.
      </p>

      <button className="secondary-button" onClick={onReset} type="button">
        Try another number
      </button>
    </div>
  );
}
