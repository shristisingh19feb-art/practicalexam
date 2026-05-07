import React, { useState } from "react";
import './App.css'

function CounterApp() {
  const [count, setCount] = useState(0);

  // Increment function
  const increment = () => {
    setCount(count + 1);
  };

  // Decrement function
  const decrement = () => {
    setCount(count - 1);
  };

  // Reset function
  const reset = () => {
    setCount(0);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Counter Application</h1>

      {/* Display Count */}
      <h2>Count: {count}</h2>

      {/* Buttons */}
      <button onClick={increment} style={{ margin: "5px" }}>
        Increment
      </button>

      <button onClick={decrement} style={{ margin: "5px" }}>
        Decrement
      </button>

      <button onClick={reset} style={{ margin: "5px" }}>
        Reset
      </button>
    </div>
  );
}

export default CounterApp;