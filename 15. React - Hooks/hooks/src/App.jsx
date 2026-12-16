
import { useRef, useState } from 'react';
import './App.css';

function App() {
  const [count, setCount] = useState(0);
  let value = useRef(0)

  // const inputRef = useRef()

  // function handleClick(){
  //   inputRef.current.focus()
  //   // console.log()
  // }

  function handleInc(){
    setCount(count + 1)
    value.current++
  }

  console.log("App rendered")

  return (
    <>
      {/* <input type="text" ref={inputRef} /> */}
      <h1>Count: {count}</h1>
      <h2>Count Ref: {value.current}</h2>
      <button onClick={handleInc}>Add</button>

      {/* <button onClick={handleClick}>Make input focus</button> */}
    </>
  );
}

export default App;
