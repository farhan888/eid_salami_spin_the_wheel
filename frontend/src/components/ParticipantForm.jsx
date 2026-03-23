import React, { useState } from "react";


const initialFormState = {
  name: "",
  mobileNumber: "",
};

export default function ParticipantForm({ busy, message, onSubmit }) {
  const [formValues, setFormValues] = useState(initialFormState);
  const [validationError, setValidationError] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;
    setFormValues((currentValues) => ({
      ...currentValues,
      [name]: value,
    }));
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

    setValidationError("");
    await onSubmit({
      name: trimmedName,
      mobileNumber: trimmedMobileNumber,
    });
  }

  return (
    <div className="card-stack">
      <div className="card intro-card">
        <p className="card-kicker">Your one glorious chance</p>
        <h2>Enter your details and wake the wheel.</h2>
        <p className="card-copy">
          This is built for phones, fast thumbs, and dramatic results. One number gets one spin.
        </p>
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
          <span>Mobile number</span>
          <input
            autoComplete="tel"
            disabled={busy}
            id="mobileNumber"
            inputMode="numeric"
            name="mobileNumber"
            onChange={handleChange}
            placeholder="01XXXXXXXXX"
            type="tel"
            value={formValues.mobileNumber}
          />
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
