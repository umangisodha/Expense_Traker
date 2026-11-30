import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import TheameContext from './context/TheameContext.jsx'

createRoot(document.getElementById('root')).render(
  <TheameContext>
    <App />
    </TheameContext>
  
)
