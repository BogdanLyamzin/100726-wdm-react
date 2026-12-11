import { useEffect, useState, useRef } from 'react';
import './TimerDemo.css';

export default function TimerDemo() {
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const intervalIdRef = useRef(null);
  // const [intvervalId, setIntervalId] = useState(null);
  const isRunning = intervalIdRef.current !== null;

  useEffect(() => {

      return () => {
        clearInterval(intervalIdRef.current);
      }

  }, []);

  function startTimer() {
    if (isRunning) return;
      intervalIdRef.current = setInterval(() => {
      console.log(elapsedSeconds);
      setElapsedSeconds((seconds) => seconds + 1);
    }, 1000);

    // const id = setInterval(() => {
    //   console.log(elapsedSeconds);
    //   setElapsedSeconds((seconds) => seconds + 1);
    // }, 1000);
    // setIntervarId(id)
  }

  function pauseTimer() {
    if (intervalId === null) return;

    clearInterval(intervalIdRef.current);
    setIntervalId(null);
  }

  function resetTimer() {
    pauseTimer();
    setElapsedSeconds(0);
  }

  const hours = Math.floor(elapsedSeconds / 3600);
  const minutes = Math.floor(elapsedSeconds / 60) % 60;
  const seconds = elapsedSeconds % 60;
  const time = [hours, minutes, seconds]
    .map((value) => String(value).padStart(2, '0'))
    .join(':');

  return (
    <section className="demo-card" aria-labelledby="timer-title">
      <h2 id="timer-title">Stopwatch</h2>

      <div className="timer-display">
        <p className="timer-value" role="timer" aria-label="Elapsed time">{time}</p>
        <p className="timer-status" role="status" data-running={isRunning}>
          {isRunning ? 'Running' : 'Stopped'}
        </p>
      </div>

      <div className="demo-actions">
        <button
          className="demo-button demo-button--primary"
          type="button"
          onClick={startTimer}
          disabled={isRunning}
        >
          Start
        </button>
        <button
          className="demo-button"
          type="button"
          onClick={pauseTimer}
          disabled={!isRunning}
        >
          Pause
        </button>
        <button className="demo-button" type="button" onClick={resetTimer}>
          Reset
        </button>
      </div>
    </section>
  );
}
