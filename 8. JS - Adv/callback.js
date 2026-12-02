function first(){
  console.log("first")
}

function second(){
  first()
  console.log("second")
}

function third(callback){
  callback()
  console.log("third")
}

third(second)
