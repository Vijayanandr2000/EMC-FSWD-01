import { createContext } from "react";

export let UserContext = createContext()

export function UserProvider({children}){
  let user = "Vijay"

  return (
    <UserContext.Provider value={user}>
      {children}
    </UserContext.Provider>
  )
}
