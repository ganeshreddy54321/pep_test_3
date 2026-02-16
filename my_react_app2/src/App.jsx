import React from "react";
import TextArea from "./components/TextArea";
import CounterInfo from "./components/CounterInfo";
import useCharacterCounter from "./hooks/useCharacterCounter";

function App() {
  const {
    text,
    remaining,
    total,
    showWarning,
    handleChange
  } = useCharacterCounter(50);

  return (
    <div style={{ padding: "30px" }}>
      <h1>Live Character Counter</h1>

      <TextArea text={text} handleChange={handleChange} />

      <CounterInfo
        total={total}
        remaining={remaining}
        showWarning={showWarning}
      />
    </div>
  );
}

export default App;