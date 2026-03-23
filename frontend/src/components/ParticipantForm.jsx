import React, { useState } from "react";

import { normalizeMobileNumber } from "../lib/mobile";


const initialFormState = {
  name: "",
  mobileNumber: "",
};

export default function ParticipantForm({ busy, message, onSubmit }) {
  const [formValues, setFormValues] = useState(initialFormState);
  const [validationError, setValidationError] = useState("");
  const [inlineMobileError, setInlineMobileError] = useState("");

  function validateMobileNumber(value) {
    const trimmedValue = value.trim();
    const digitsOnly = trimmedValue.replace(/\D/g, "");

    if (!trimmedValue || digitsOnly.length < 10) {
      setInlineMobileError("");
      return;
    }

    try {
      normalizeMobileNumber(trimmedValue);
      setInlineMobileError("");
    } catch {
      setInlineMobileError("Enter a valid Bangladesh mobile number.");
    }
  }

  function handleChange(event) {
    const { name, value } = event.target;

    setFormValues((currentValues) => ({
      ...currentValues,
      [name]: value,
    }));

    if (name === "mobileNumber") {
      validateMobileNumber(value);
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const trimmedName = formValues.name.trim();
    const trimmedMobileNumber = formValues.mobileNumber.trim();

    if (!trimmedName) {
      setValidationError("Add your name so the salami knows who to find.");
      return;
    }

    if (!trimmedMobileNumber) {
      setValidationError("Add your mobile number before the wheel gets impatient.");
      return;
    }

    try {
      normalizeMobileNumber(trimmedMobileNumber);
    } catch (error) {
      const nextError = error instanceof Error ? error.message : "Enter a valid Bangladesh mobile number.";
      setValidationError(nextError);
      setInlineMobileError(nextError);
      return;
    }

    setValidationError("");
    await onSubmit({
      name: trimmedName,
      mobileNumber: trimmedMobileNumber,
    });
  }

  return (
    <div className="card-stack">
      <div className="card intro-card">
        <p className="card-kicker">Your one shot to win your Eidi 🎉</p>
        <h2>Enter your details and wake the wheel.</h2>
      </div>

      <form className="card form-card" onSubmit={handleSubmit}>
        <label className="field-group" htmlFor="name">
          <span>Name</span>
          <input
            autoComplete="name"
            disabled={busy}
            id="name"
            inputMode="text"
            name="name"
            onChange={handleChange}
            placeholder="Your name"
            value={formValues.name}
          />
        </label>

        <label className="field-group" htmlFor="mobileNumber">
          <span>Bkash number</span>
          <input
            autoComplete="tel"
            aria-invalid={inlineMobileError ? "true" : "false"}
            disabled={busy}
            id="mobileNumber"
            inputMode="numeric"
            name="mobileNumber"
            onChange={handleChange}
            placeholder="01XXXXXXXXX"
            type="tel"
            value={formValues.mobileNumber}
          />

          {inlineMobileError && <p className="field-error">{inlineMobileError}</p>}
        </label>

        {(validationError || message) && (
          <div className={`message-banner ${message?.tone ?? "warning"}`}>
            {validationError || message?.text}
          </div>
        )}

        <button className="primary-button" disabled={busy} type="submit">
          {busy ? "Summoning your spin..." : "Spin the wheel"}
        </button>
      </form>
    </div>
  );
}
