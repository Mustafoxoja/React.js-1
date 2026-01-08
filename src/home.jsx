import React, { useState } from "react";

const HomeCompanent = () => {
  const [count, setCount] = useState(0);
  function increament() {
    setCount(count + 1);
  }
  function decreament() {
    if (count > 0) setCount(count - 1);
  }
  return (
    <div>
      <p>count: {count}</p>
      <button onClick={increament}>+</button>
      <button onClick={decreament}>-</button>
    </div>
  );
};

export default HomeCompanent;
