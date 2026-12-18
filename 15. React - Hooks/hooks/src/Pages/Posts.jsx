import { useEffect, useState } from "react"
import useFetchAPI from "../hooks/useFetchAPI"

function Posts(){
  // let[datas, setDatas] = useState([])


  // useEffect(function(){
  //   async function fetchAPI(){
  //     let response = await fetch("https://jsonplaceholder.typicode.com/posts")
  //     let data = await response.json()

  //     setDatas([...data])

  //     console.log("data", data)
  //   }

  //   fetchAPI()
  // }, [])



  let {
    datas
  } = useFetchAPI("https://jsonplaceholder.typicode.com/posts")

  console.log("re-render")



  return (
    <>
      <h1>Posts</h1>
      {
        datas.map(function(data, i){
          return (
            <div key={i}>
              <p >{data.title}</p>
              <hr/>
            </div>
          )
        })
      }

    </>

  )
}

export default Posts
