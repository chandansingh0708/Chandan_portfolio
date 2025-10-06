import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Stair from './stairs.jsx/stair.jsx'
import { BrowserRouter } from 'react-router-dom'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    
    <BrowserRouter>
      <Stair>
         <App />
      </Stair>
    </BrowserRouter>
 
  </StrictMode>,
)
