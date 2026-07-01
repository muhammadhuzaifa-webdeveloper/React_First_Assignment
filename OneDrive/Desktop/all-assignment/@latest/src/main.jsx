import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import Answer1 from './Assignment/Answer1.jsx'
import Answer2 from './Assignment/Answer2.jsx'
import Answer3 from './Assignment/Answer3.jsx'
import Answer4 from './Assignment/Answer4.jsx'
import Answer5 from './Assignment/Answer5.jsx'
import Answer6 from './Assignment/Answer6.jsx'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <Answer1 />
    <Answer2 />
    <Answer3 />
    <Answer4 />
    <Answer5 />
    <Answer6 />       
  </StrictMode>,
)