import { useState, useEffect } from "react";

const useCharacterCounter = (limit = 50) => {
  const [text, setText] = useState("");
  const [remaining, setRemaining] = useState(limit);
  const [showWarning, setShowWarning] = useState(false);

  useEffect(() => {
    const remainingChars = limit - text.length;
    setRemaining(remainingChars);

    if (remainingChars <= 10) {
      setShowWarning(true);
    } else {
      setShowWarning(false);
    }
  }, [text, limit]);

  const handleChange = (value) => {
    if (value.length <= limit) {
      setText(value);
    }
  };

  return {
    text,
    remaining,
    total: text.length,
    showWarning,
    handleChange
  };
};

export default useCharacterCounter;