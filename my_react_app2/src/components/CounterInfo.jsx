import React from "react";

const CounterInfo = ({ total, remaining, showWarning }) => {
  return (
    <div>
      <p>Characters: {total}</p>
      <p>Remaining: {remaining}</p>

      {showWarning && (
        <p style={{ color: "red", fontWeight: "bold" }}>
          ⚠ Only {remaining} characters left!
        </p>
      )}
    </div>
  );
};

export default CounterInfo;