import { useEffect, useState } from 'react';

function formatTime(date) {
  return date.toLocaleTimeString('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });
}

function ClockWidget() {
  const [time, setTime] = useState(() => formatTime(new Date()));

  useEffect(() => {
    const timerId = setInterval(() => {
      setTime(formatTime(new Date()));
    }, 1000);

    return () => {
      clearInterval(timerId);
      console.log('Clock stopped');
    };
  }, []);

  return (
    <span className="clock-widget" aria-label="Current time">
      {time}
    </span>
  );
}

export default ClockWidget;
