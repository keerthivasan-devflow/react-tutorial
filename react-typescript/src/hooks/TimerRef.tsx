import React, { useEffect, useRef, useState } from "react";

const TimerRef = () => {
  const inputRef = useRef<HTMLInputElement>(null!);

  const [timer, setTimer] = useState(0);
  const intervalRef = useRef<number | null>(null);

  useEffect(() => {
    inputRef.current?.focus();
  });

  const stopTimer = () => {
    if (intervalRef.current) window.clearInterval(intervalRef.current);
  };

  useEffect(() => {
    intervalRef.current = window.setInterval(() => {
      setTimer((timer) => timer + 1);
    }, 1000);
    return () => {
      stopTimer();
    };
  }, []);

  return (
    <div>
      <form>
        <input type={"text"} ref={inputRef} />

        <p>Timer - {timer}</p>
        <button onClick={() => stopTimer}>Stop Timer</button>
      </form>
    </div>
  );
};

export default TimerRef;
