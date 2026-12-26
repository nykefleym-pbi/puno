import { createRoot } from 'react-dom/client'
import './design/tokens.css'
import './design/bundle.css'
import './app.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(<App />)
if (import.meta.env.PROD) navigator.serviceWorker?.register('/sw.js')
