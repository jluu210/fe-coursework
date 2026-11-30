import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount((current) => current + 1)}>Add 1</button>
      <button onClick={() => setCount((current) => current - 1)}>
        Subtract 1
      </button>
    </div>
  );
}

export default Counter;
