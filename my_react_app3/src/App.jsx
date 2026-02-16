import React from "react";
import TemperatureInputs from "./components/TemperatureInputs";
import useTemperature from "./hooks/useTemperature.js";

function App() {
  const {
    celsius,
    fahrenheit,
    handleCelsiusChange,
    handleFahrenheitChange
  } = useTemperature();

  return (
    <div style={{ padding: "30px" }}>
      <h1>Temperature Converter</h1>

      <TemperatureInputs
        celsius={celsius}
        fahrenheit={fahrenheit}
        handleCelsiusChange={handleCelsiusChange}
        handleFahrenheitChange={handleFahrenheitChange}
      />
    </div>
  );
}

export default App;