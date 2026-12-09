import { useState } from 'react';
import './App.css';

function App() {
  // let count = 0

  let [count, setCount] = useState(100)

  // count = undefined + 1 = NaN

  function handleClick(){
    count++
    setCount(count)
    console.log("count", count)
  }

  function handleDec(){
    count--
    setCount(count)
    console.log("count", count)
  }

  return (
    <>
      <h1>Counter</h1>
      <h2>{count}</h2>
      <button onClick={handleClick}>click</button>
      <button onClick={handleDec}>dec</button>
    </>
  );
}

export default App;
