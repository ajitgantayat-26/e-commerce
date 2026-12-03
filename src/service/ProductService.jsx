import React, { useState, useEffect } from 'react';
import axios from 'axios'; 
import {Product} from '../entity/Product.js';
import {useNavigate} from 'react-router-dom';
import ProductDetails from './ProductDetails.jsx';
import './ProductService.css';

function ProductService() {
    
//const [product, setProduct] = useState(null);
const [idInput, setIdInput] = useState('');
const [nameInput, setNameInput] = useState('');
const [priceInput, setPriceInput] = useState('');
const [quantityInput, setQuantityInput] = useState('');
const navigate = useNavigate();
const firstName = localStorage.getItem('firstName') || 'User';

 useEffect(() => {
           const token = localStorage.getItem('jwtToken');
           if (!token) {
           localStorage.removeItem('jwtToken');
           navigate('/');
           return;
           }           
   
       }, []);


const handleTextChange = (event) => {
    const { name, value } = event.target;
    switch (name) {
        case 'id':
            setIdInput(value);
            break;
        case 'name':
            setNameInput(value);
            break;
        case 'price':
            setPriceInput(value);
            break;
        case 'quantity':
            setQuantityInput(value);
            break;
        default:
            break;
    }
};

const handleLogout = () => {
    localStorage.removeItem('jwtToken');
    navigate('/');
};

const handleSubmit = async(event) => {
    // Prevent the default browser reload behavior
    event.preventDefault();
    if(idInput.trim() === '' || nameInput.trim() === '' || priceInput.trim() === '' || quantityInput.trim() === '') {
        alert('Please fill in all fields before submitting.');
        return;
    }
    try{
        var token = localStorage.getItem('jwtToken');
        if (!token) {
            localStorage.removeItem('jwtToken');
            navigate('/');
            return;
            }
        const response = await fetch('http://localhost:8081/api/product/save', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                ...(token ? { Authorization: `Bearer ${token}` } : {}),
            },
            body: JSON.stringify(new Product(idInput, nameInput, priceInput, quantityInput)),
        }).then(response => response.json())
        .then(data => {
            console.log('Success:', data);
            alert('Product saved successfully: ' + JSON.stringify(data));
            navigate(`/ProductDetails/${data.id}`, { state: { product: data } }); // Navigate to the products page after successful submission
        })
        .catch((error) => {
            console.error('Error:', error); 
            alert('Error saving product: ' + error.message);
        });
    }catch (error) {
        console.error('Error submitting data:', error);
    }
    // Process the text input data here (e.g., API call, alert, log)
    //console.log('Submitted data:', { id: idInput, name: nameInput, price: priceInput, quantity: quantityInput });
   // alert('Submitted data: ' + JSON.stringify({ id: idInput, name: nameInput, price: priceInput, quantity: quantityInput }));
    
    // Optional: Clear the text block after submission
    setIdInput('');
    setNameInput('');
    setPriceInput('');
    setQuantityInput('');
  };


    return (
        <> 
        <div style={{ background: '#f2f2f2', padding: '10px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid #ddd', marginBottom: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <button
                    type="button"
                    className="product-details-nav__link"
                    onClick={() => navigate('/GetAllProducts')}                    
                >
                    Get All Product
                </button>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginLeft: 'auto' }}>
                <button
                    type="button"
                    style={{ border: 'none', background: 'transparent', cursor: 'pointer', fontWeight: '600', color: '#333' }}
                >
                    {firstName ? `Welcome, ${firstName}` : 'Welcome'}
                </button>

                <button
                    type="button"
                    onClick={handleLogout}
                    style={{ border: 'none', background: '#d9534f', color: '#fff', cursor: 'pointer', fontWeight: '600', borderRadius: '4px', padding: '8px 12px' }}
                >
                    Logout
                </button>
            </div>
        </div>
        <main className="product-service">
        <header className="product-service__heading">
            <span className="product-service__eyebrow">Inventory</span>
            <h1>Add a product</h1>
            <p>Enter the product details below.</p>
        </header>
        <form className="product-form" onSubmit={handleSubmit}>
            <table className="product-form__table"><tbody>
            {/* <tr>
                <td className="product-form__label"><label htmlFor="product-id">Product ID</label></td>
                <td><input id="product-id" type="number" minLength={1} name="id" value={idInput} onChange={handleTextChange} placeholder="Enter product ID" /></td>
            </tr> */}
            <tr>
                <td className="product-form__label"><label htmlFor="product-name">Product name</label></td>
                <td><input id="product-name" type="text" name="name" value={nameInput} onChange={handleTextChange} placeholder="Enter product name" /></td>
            </tr>
            <tr>
                <td className="product-form__label"><label htmlFor="product-price">Price</label></td>
                <td><input id="product-price" type="number" min="0" step="0.01" name="price" value={priceInput} onChange={handleTextChange} placeholder="Enter product price" /></td>
            </tr>
            <tr>
                <td className="product-form__label"><label htmlFor="product-quantity">Quantity</label></td>
                <td><input id="product-quantity" type="number" min="0" name="quantity" value={quantityInput} onChange={handleTextChange} placeholder="Enter product quantity" /></td>
            </tr>
            <tr>
                <td className="product-form__submit" colSpan="2">
                    <button className="product-form__button" type="submit">
                        Save product
                    </button>
                </td>
            </tr>
            </tbody>
        </table></form>
        </main>
        </>
    )
}
export default ProductService