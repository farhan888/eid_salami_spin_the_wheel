const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "http://localhost:8000/api";


export class ApiError extends Error {
  constructor(message, errorCode, status) {
    super(message);
    this.name = "ApiError";
    this.errorCode = errorCode;
    this.status = status;
  }
}


export async function submitSpin({ mobileNumber, name }) {
  const response = await fetch(`${API_BASE_URL}/spin`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      mobile_number: mobileNumber,
      name,
    }),
  });

  const payload = await response.json().catch(() => null);

  if (!response.ok) {
    const detail = payload?.detail;
    const message = detail?.detail ?? payload?.message ?? "Request failed.";
    const errorCode = detail?.error_code ?? payload?.error_code ?? "UNKNOWN_ERROR";
    throw new ApiError(message, errorCode, response.status);
  }

  return payload;
}
