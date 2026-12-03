import { useState } from 'react'
import './App.css'
import { Routes, Route } from 'react-router-dom'; 
import ProductService from './service/ProductService.jsx';
import ProductDetails from './service/ProductDetails.jsx';
import GetAllProducts from './service/GetAllProducts.jsx';
import EditProduct from './service/EditProduct.jsx';
import LoginSignup from './Components/LoginSignup/LoginSignup.jsx';
import UserDetails from './service/UserDetails.jsx';


function App() {
  const [count, setCount] = useState(0)

  return (
    <>      
      {/* <div style={{ background: '#0b546a', color: '#fff',fontSize: 'larger',fontFamily: 'Arial, sans-serif', padding: '10px 20px',  alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid #ddd' }}
      >Product Service</div> */}
      
      <Routes>
        <Route path="/" element={<LoginSignup />} />
        <Route path="/ProductService" element={<ProductService />} />
        <Route path="/ProductDetails/:id" element={<ProductDetails />} />
        <Route path="/GetAllProducts" element={<GetAllProducts />} />
        <Route path="/EditProduct/:id" element={<EditProduct />} />
        <Route path="/UserDetails" element={<UserDetails />} />
      </Routes>
      <footer className="app-footer">
        &copy; {new Date().getFullYear()} Product Service. All rights reserved.
      </footer>
    </>
  )
}

export default App
