import React from "react";

const TemperatureInputs = ({
  celsius,
  fahrenheit,
  handleCelsiusChange,
  handleFahrenheitChange
}) => {
  return (
    <div>
      <div>
        <label>Celsius: </label>
        <input
          type="number"
          value={celsius}
          onChange={(e) => handleCelsiusChange(e.target.value)}
        />
      </div>

      <div>
        <label>Fahrenheit: </label>
        <input
          type="number"
          value={fahrenheit}
          onChange={(e) => handleFahrenheitChange(e.target.value)}
        />
      </div>
    </div>
  );
};

export default TemperatureInputs;