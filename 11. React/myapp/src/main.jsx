import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Vijay from "./Vijay.jsx"
import SimpleUi from "./SimpleUi.jsx"

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <App />
    <Vijay a="30"/> */}
    <SimpleUi />
  </StrictMode>,
)
