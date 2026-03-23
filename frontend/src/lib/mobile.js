export function normalizeMobileNumber(rawMobileNumber) {
  const digitsOnly = rawMobileNumber.replace(/\D/g, "");

  if (!digitsOnly) {
    throw new Error("Mobile number is required.");
  }

  if (digitsOnly.startsWith("880") && digitsOnly.length === 13) {
    return digitsOnly;
  }

  if (digitsOnly.startsWith("0") && digitsOnly.length === 11) {
    return `88${digitsOnly}`;
  }

  if (digitsOnly.startsWith("1") && digitsOnly.length === 10) {
    return `880${digitsOnly}`;
  }

  if (digitsOnly.length < 10) {
    throw new Error("Mobile number format looks wrong.");
  }

  return digitsOnly;
}
