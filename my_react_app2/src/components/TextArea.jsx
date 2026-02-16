import React from "react";

const TextArea = ({ text, handleChange }) => {
  return (
    <textarea
      value={text}
      onChange={(e) => handleChange(e.target.value)}
      rows="4"
      cols="50"
      placeholder="Type your message..."
    />
  );
};

export default TextArea;