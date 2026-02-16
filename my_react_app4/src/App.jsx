import React, { useState, useRef, useEffect } from "react";

function App() {
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState("");
  const [focusCount, setFocusCount] = useState(0);

  const inputRef = useRef(null);
  const historyRef = useRef([]); 

  
  const handleFocus = () => {
    setFocusCount((prev) => prev + 1);
  };

  const handleSubmit = () => {
    if (inputValue.trim() === "") return;

    setMessages((prev) => [...prev, inputValue]);

    historyRef.current.push(inputValue);

    setInputValue("");
  };

  const focusInput = () => {
    inputRef.current.focus();
  };

  useEffect(() => {
    if (messages.length > 0) {
      console.log("New message added:", messages[messages.length - 1]);
    }
  }, [messages]);

  return (
    <div style={{ padding: "30px" }}>
      <h1>Focus Tracker & Message History</h1>

      <input
        ref={inputRef}
        type="text"
        placeholder="Type message..."
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        onFocus={handleFocus}
      />

      <button onClick={handleSubmit}>Submit</button>
      <button onClick={focusInput}>Focus Input</button>

      <p>Focus count: {focusCount}</p>

      <h3>Messages:</h3>
      {messages.map((msg, index) => (
        <p key={index}>- {msg}</p>
      ))}

      <h4>
        History in Ref (no re-render): {historyRef.current.join(", ")}
      </h4>
    </div>
  );
}

export default App;