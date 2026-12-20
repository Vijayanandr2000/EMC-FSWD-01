import { lazy, useCallback, useState, Suspense } from 'react';
import './App.css';
// import Child from './Child';

const Child = lazy(function(){
  return import("./Child")
})

function App() {
  const [count, setCount] = useState(0); //m11, m21

  // function handleClick() {//m31
  //   setCount(count + 1);
  // }

  const handleClick = useCallback(function () {
    setCount(count + 1);
  }, []);

  console.log('Parent Component Rendered');

  return (
    <>
      <h1 className='bg-amber-400'>Count: {count}</h1>

      <button onClick={handleClick}>Click</button>

      <Suspense fallback={
        <p>Loading...!</p>
      }>
        <Child handleClick={handleClick} />
      </Suspense>
    </>
  );
}

export default App;
