
import useFetchAPI from "../hooks/useFetchAPI"

function Users(){
  // let[datas, setDatas] = useState([])


  // useEffect(function(){
  //   async function fetchAPI(){
  //     let response = await fetch("https://jsonplaceholder.typicode.com/users")
  //     let data = await response.json()

  //     setDatas([...data])

  //     console.log("data", data)
  //   }

  //   fetchAPI()
  // }, [])

   let {
    datas
  } = useFetchAPI("https://jsonplaceholder.typicode.com/users")



  return (
    <>
      <h1>Users</h1>
      {
        datas.map(function(data){
          return (
            <>
            <p>{data.name}</p>
            <hr />
            </>
          )
        })
      }

    </>

  )
}

export default Users
