import { useState } from "react";

function CountCharacters() {
  const [text, setText] = useState("");

  return (
    <div>
      <textarea
        value={text}
        onChange={(event) => setText(event.target.value)}
        placeholder="Type a message"
      />
      <p>Characters: {text.length}</p>
    </div>
  );
}

export default CountCharacters;
