function Vijay(props) {
  //JS

  console.log(props.a);

  // document.addEventListener('click', function(){
  //   console.log("clicked")
  // })

  function clicked(){
    console.log("clicked")
  }

  return (
    <>
      <h1>Vijay</h1>
      <h1>Vijay</h1>
      <h1>{props.a}</h1>

      <button onClick={clicked}>Add</button>

      <ul>
        {
          [1,2,3,4].map((i) => {
          return (
            <li key={i}>{i}</li>
          )
        })
        }
      </ul>
    </>
  );

  //HTML
}

export default Vijay;
