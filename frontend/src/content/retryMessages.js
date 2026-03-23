const retryMessages = [
  "Desire level: unlimited. Luck level: still buffering.",
  "Nice try. The wheel remembers everything… especially your losses.",
  "Even the confetti paused to judge that spin.",
  "The wheel has muted you for dramatic effect.",
  "We’re reaching ‘consult a lawyer’ levels of persistence.",
  "You’re arguing with probability and it’s winning with style.",
];


export function getRetryMessage(attemptCount) {
  if (attemptCount <= 1) {
    return retryMessages[0];
  }

  return retryMessages[Math.min(attemptCount - 1, retryMessages.length - 1)];
}
