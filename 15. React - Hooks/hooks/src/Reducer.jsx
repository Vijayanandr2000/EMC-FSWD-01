import { useReducer, useState } from "react";

function handleReducerPage(count, action){
  console.log("handleReducerPage", count, action)
  if(action.click == "inc"){
    return count + 1
  }else if(action.click == "dec"){
    return count - 1
  }else{
    return 0
  }
}

function Reducer(){
  // let [count, setCount]= useState(0)

  // function handleInc(){
  //   setCount(count + 1)
  // }

  // function handleDec(){
  //   setCount(count - 1)
  // }

  // function handleReset(){
  //   setCount(0)
  // }

 const [count, dispatch] = useReducer(handleReducerPage, 0)

  return (
    <>
      <h1>Counter: {count}</h1>

      <div className="btn-group">
        <button onClick={function(){
          dispatch({
            click: "inc"
          })
        }}>Inc</button>
        <button onClick={function(){
          dispatch({
            click: "dec"
          })
        }}>Dec</button>
        <button onClick={function(){
          dispatch({})
        }}>Reset</button>
      </div>

    </>
  )
}

export default Reducer;
