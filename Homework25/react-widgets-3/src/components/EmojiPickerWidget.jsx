import { useState } from "react";

export default function EmojiPickerWidget() {
  const [emoji, setEmoji] = useState("🙂");

  return (
    <div>
      <p className="large-emoji">{emoji}</p>
      <button onClick={() => setEmoji("😀")}>😀</button>
      <button onClick={() => setEmoji("😎")}>😎</button>
      <button onClick={() => setEmoji("🎉")}>🎉</button>
    </div>
  );
}
