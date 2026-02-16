import { useState, useEffect } from "react";

const useTemperature = () => {
  const [celsius, setCelsius] = useState("");
  const [fahrenheit, setFahrenheit] = useState("");
  const [lastEdited, setLastEdited] = useState(null);

  useEffect(() => {
    if (lastEdited === "celsius") {
      const converted = (celsius * 9) / 5 + 32;
      setFahrenheit(celsius === "" ? "" : converted.toFixed(2));
    }
  }, [celsius, lastEdited]);

  useEffect(() => {
    if (lastEdited === "fahrenheit") {
      const converted = ((fahrenheit - 32) * 5) / 9;
      setCelsius(fahrenheit === "" ? "" : converted.toFixed(2));
    }
  }, [fahrenheit, lastEdited]);

  const handleCelsiusChange = (value) => {
    setLastEdited("celsius");
    setCelsius(value);
  };

  const handleFahrenheitChange = (value) => {
    setLastEdited("fahrenheit");
    setFahrenheit(value);
  };

  return {
    celsius,
    fahrenheit,
    handleCelsiusChange,
    handleFahrenheitChange
  };
};

export default useTemperature;