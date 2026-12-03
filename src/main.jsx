import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import ProductService from './service/ProductService.jsx'
import ProductDeatails from './service/ProductDetails.jsx'
import { BrowserRouter } from 'react-router-dom'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    
    <BrowserRouter>
      <App />
    </BrowserRouter>
    
  </StrictMode>,
)
