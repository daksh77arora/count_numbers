import { useState } from "react";
import "./Counter.css";

const MIN = -10;
const MAX = 10;

export default function Counter() {
  const [count, setCount] = useState(0);

  const increment = () => setCount((prev) => Math.min(prev + 1, MAX));
  const decrement = () => setCount((prev) => Math.max(prev - 1, MIN));
  const reset = () => setCount(0);

  const getColorClass = () => {
    if (count > 0) return "positive";
    if (count < 0) return "negative";
    return "neutral";
  };

  return (
    <div className="counter-card">
      <h1 className="counter-title">Counter</h1>

      <div className={`counter-display ${getColorClass()}`}>
        <span className="counter-value">{count}</span>
        <span className="counter-range">
          Range: {MIN} → {MAX}
        </span>
      </div>

      <div className="counter-buttons">
        <button
          className="btn btn-decrement"
          onClick={decrement}
          disabled={count <= MIN}
          aria-label="Decrement"
        >
          −
        </button>

        <button
          className="btn btn-reset"
          onClick={reset}
          aria-label="Reset"
        >
          Reset
        </button>

        <button
          className="btn btn-increment"
          onClick={increment}
          disabled={count >= MAX}
          aria-label="Increment"
        >
          +
        </button>
      </div>

      {count === MAX && <p className="limit-msg">Maximum reached!</p>}
      {count === MIN && <p className="limit-msg">Minimum reached!</p>}
    </div>
  );
}
