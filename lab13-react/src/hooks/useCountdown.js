import { useCallback, useState } from 'react';
import { useInterval } from './useInterval';

// Counts down from "seconds" to 0. Returns { remaining, isFinished, reset }.
export function useCountdown(seconds) {
  const [remaining, setRemaining] = useState(seconds);

  // The interval is paused (delay = null) when the countdown is finished
  useInterval(() => setRemaining((current) => Math.max(0, current - 1)), remaining > 0 ? 1000 : null);

  const reset = useCallback(() => setRemaining(seconds), [seconds]);

  return { remaining, isFinished: remaining <= 0, reset };
}
