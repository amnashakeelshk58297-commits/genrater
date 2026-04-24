"use client";

import { useState } from "react";

export default function Home() {
  const [answer, setAnswer] = useState("");

  const getAnswer = () => {
    const options = ["Yes 👍", "No 👎", "Maybe 🤔"];
    const random = Math.floor(Math.random() * options.length);
    setAnswer(options[random]);
  };

  return (
    <div style={{ textAlign: "center", padding: "40px" }}>
      <h1>🧠 Yes / No Generator</h1>

      <button onClick={getAnswer} style={{ padding: "10px" }}>
        Ask
      </button>

      {answer && <h2 style={{ marginTop: "20px" }}>{answer}</h2>}
    </div>
  );
}