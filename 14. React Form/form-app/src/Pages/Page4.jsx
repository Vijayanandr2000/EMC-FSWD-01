import { useContext } from "react"
import { UserContext } from "../Context"

function Page4(){
  let user = useContext(UserContext)
  return (
    <h1>Page4 - {user}</h1>
  )
}

export default Page4
