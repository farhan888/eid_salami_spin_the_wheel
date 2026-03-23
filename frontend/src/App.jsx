import React, { useEffect, useRef, useState } from "react";

import ParticipantForm from "./components/ParticipantForm";
import RewardReveal from "./components/RewardReveal";
import SpinWheel from "./components/SpinWheel";
import { getRetryMessage } from "./content/retryMessages";
import { ApiError, submitSpin } from "./lib/api";
import { normalizeMobileNumber } from "./lib/mobile";

const RETRY_STORAGE_PREFIX = "eid-salami-retry-count:";

function getRetryStorageKey(normalizedMobileNumber) {
  return `${RETRY_STORAGE_PREFIX}${normalizedMobileNumber}`;
}

function readRetryCount(normalizedMobileNumber) {
  const storedValue = window.localStorage.getItem(getRetryStorageKey(normalizedMobileNumber));
  const parsedValue = Number(storedValue);
  return Number.isFinite(parsedValue) ? parsedValue : 0;
}

function writeRetryCount(normalizedMobileNumber, count) {
  window.localStorage.setItem(getRetryStorageKey(normalizedMobileNumber), String(count));
}

export default function App() {
  const [phase, setPhase] = useState("entry");
  const [rewardData, setRewardData] = useState(null);
  const [message, setMessage] = useState(null);
  const [wheelMessage, setWheelMessage] = useState(null);
  const [lastSubmittedMobile, setLastSubmittedMobile] = useState("");
  const revealRequestedRef = useRef(false);

  useEffect(() => {
    document.title = "Eid Salami Spin The Wheel";
  }, []);

  async function handleSubmit(formData) {
    revealRequestedRef.current = false;
    setMessage(null);
    setWheelMessage(null);
    setPhase("submitting");

    let normalizedMobileNumber = "";

    try {
      normalizedMobileNumber = normalizeMobileNumber(formData.mobileNumber);
      setLastSubmittedMobile(normalizedMobileNumber);

      const response = await submitSpin(formData);
      setRewardData(response);
      setPhase("ready");
    } catch (error) {
      if (error instanceof ApiError && error.errorCode === "SPIN_ALREADY_USED") {
        const nextRetryCount = readRetryCount(normalizedMobileNumber) + 1;
        writeRetryCount(normalizedMobileNumber, nextRetryCount);
        setMessage({
          tone: "playful",
          text: getRetryMessage(nextRetryCount),
        });
        setPhase("entry");
        return;
      }

      setMessage({
        tone: "error",
        text: error instanceof Error ? error.message : "Something went wrong. Please try again.",
      });
      setPhase("entry");
    }
  }

  function bumpRetryMessage() {
    if (!lastSubmittedMobile) {
      return;
    }

    const nextRetryCount = readRetryCount(lastSubmittedMobile) + 1;
    writeRetryCount(lastSubmittedMobile, nextRetryCount);
    setWheelMessage({
      tone: "playful",
      text: getRetryMessage(nextRetryCount),
    });
  }

  function handleWheelTap() {
    if (phase === "ready") {
      setWheelMessage(null);
      setPhase("spinning");
      return;
    }

    if (phase === "revealed") {
      bumpRetryMessage();
    }
  }

  function handleSpinComplete() {
    if (revealRequestedRef.current) {
      return;
    }

    revealRequestedRef.current = true;
    setPhase("revealed");
  }

  function handleTryAnotherNumber() {
    setRewardData(null);
    setMessage(null);
    setWheelMessage(null);
    setLastSubmittedMobile("");
    revealRequestedRef.current = false;
    setPhase("entry");
  }

  return (
    <main className="app-shell">
      <div className="background-orb background-orb-left" />
      <div className="background-orb background-orb-right" />

      <section className="experience-panel">
        {(phase === "entry" || phase === "submitting") && (
          <ParticipantForm
            busy={phase === "submitting"}
            message={message}
            onSubmit={handleSubmit}
          />
        )}

        {(phase === "ready" || phase === "spinning" || phase === "revealed") && rewardData && (
          <>
            <SpinWheel
              key={`${rewardData.reward_key}:${lastSubmittedMobile}`}
              message={wheelMessage}
              phase={phase}
              onCenterTap={handleWheelTap}
              rewardKey={rewardData.reward_key}
              segments={rewardData.segments}
              onComplete={handleSpinComplete}
            />

            {phase === "revealed" && (
              <RewardReveal
                rewardLabel={rewardData.reward_label}
                onReset={handleTryAnotherNumber}
              />
            )}
          </>
        )}
      </section>
    </main>
  );
}
