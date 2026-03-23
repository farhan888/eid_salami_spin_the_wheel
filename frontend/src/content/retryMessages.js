const retryMessages = [
  "শখের তো কমতি নেই।",
  "ভালো চেষ্টা। চাকা উৎসবমুখর, কিন্তু কিছুই ভুলে না।",
  "আতশবাজিগুলোও এখন আপনাকে সন্দেহের চোখে দেখছে।",
  "এখন চাকা আপনাকে না শোনার ভান করছে।",
  "এ অবস্থায় চাকা আইনজীবী পর্যন্ত নিয়োগ করেছে।",
  "আপনি গণিতের সাথে দর কষাকষি করছেন, আর সুন্দরভাবে হারছেন।",
];


export function getRetryMessage(attemptCount) {
  if (attemptCount <= 1) {
    return retryMessages[0];
  }

  return retryMessages[Math.min(attemptCount - 1, retryMessages.length - 1)];
}
