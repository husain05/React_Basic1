import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render( // yh line root wale element ko fetch kr ke laa rhi hai ab root ek id hai wh index.html me hogi
  <StrictMode>
    <App /> {/** Ab App component ko render kraya hai...kyunki root element to html me pada hai ab usko hmne fetch kra or APP component ko render kra dia */} 
  </StrictMode>,
) // main.js is a first file or an entry point of React to execute
