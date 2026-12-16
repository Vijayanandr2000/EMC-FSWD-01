import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Reducer from './Reducer.jsx'
import Posts from './Pages/Posts.jsx'
import Users from './Pages/Users.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <App /> */}
    {/* <Reducer/> */}
    <Posts/>
    {/* <Users/> */}
  </StrictMode>,
)
