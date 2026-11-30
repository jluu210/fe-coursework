import { useState } from "react";

function ChangeCase() {
  const [text, setText] = useState("");

  return (
    <div>
      <input
        value={text}
        onChange={(event) => setText(event.target.value)}
        placeholder="Type something"
      />
      <p>Uppercase: {text.toUpperCase()}</p>
      <p>Lowercase: {text.toLowerCase()}</p>
    </div>
  );
}

export default ChangeCase;
