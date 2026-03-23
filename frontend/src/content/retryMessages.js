const retryMessages = [
  "Looks like this number already had its turn. One spin only.",
  "Nice try. The wheel may be festive, but it is not forgetful.",
  "Second encore denied. Even the fireworks are side-eyeing this attempt.",
  "The wheel is now pretending not to hear you. Respect the drama.",
  "At this point the wheel has hired a lawyer.",
  "You are negotiating with mathematics and losing beautifully.",
];


export function getRetryMessage(attemptCount) {
  if (attemptCount <= 1) {
    return retryMessages[0];
  }

  return retryMessages[Math.min(attemptCount - 1, retryMessages.length - 1)];
}
