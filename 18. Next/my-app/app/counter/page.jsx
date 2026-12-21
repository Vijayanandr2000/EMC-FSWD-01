"use client"
import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);
  return (
    <>
      <h1>Counter - {count}</h1>
      <button
        onClick={function () {
          setCount(count + 1);
        }}
      >
        Inc
      </button>
    </>
  );
}

export default Counter;
