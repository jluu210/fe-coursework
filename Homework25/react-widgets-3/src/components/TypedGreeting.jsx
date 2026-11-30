import { useState } from "react";

function TypedGreeting() {
  const [name, setName] = useState("");

  return (
    <div>
      <input
        value={name}
        onChange={(event) => setName(event.target.value)}
        placeholder="Enter your name"
      />
      <p>{name ? `Hello, ${name}!` : "Enter your name to see a greeting."}</p>
    </div>
  );
}

export default TypedGreeting;
