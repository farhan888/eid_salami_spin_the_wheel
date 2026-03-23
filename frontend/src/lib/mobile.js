export function normalizeMobileNumber(rawMobileNumber) {
  const digitsOnly = rawMobileNumber.replace(/\D/g, "");
  const bangladeshMobilePattern = /^01[3-9]\d{8}$/;
  const bangladeshMobilePatternIntl = /^8801[3-9]\d{8}$/;
  const bangladeshMobilePatternShortIntl = /^1[3-9]\d{8}$/;

  if (!digitsOnly) {
    throw new Error("Mobile number is required.");
  }

  if (bangladeshMobilePatternIntl.test(digitsOnly)) {
    return digitsOnly;
  }

  if (bangladeshMobilePattern.test(digitsOnly)) {
    return `88${digitsOnly}`;
  }

  if (bangladeshMobilePatternShortIntl.test(digitsOnly)) {
    return `880${digitsOnly}`;
  }

  throw new Error("Enter a valid Bangladesh mobile number.");
}
