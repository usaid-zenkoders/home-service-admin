"use client";

import { useEffect, useState } from "react";

export const useOtpCountdown = (initialTime: number = 60) => {
  const [remainingTime, setRemainingTime] = useState(initialTime);

  const canResend = remainingTime <= 0;
  useEffect(() => {
    if (canResend) return;

    const timer = setTimeout(() => {
      setRemainingTime((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [remainingTime, canResend]);

  const restart = (time: number) => {
    setRemainingTime(time);
  };

  return {
    remainingTime,
    canResend,
    restart,
  };
};
