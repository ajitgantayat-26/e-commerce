import React, { useState, useEffect } from 'react';
import { useParams, useNavigate,useLocation } from 'react-router-dom';
import { Product } from '../entity/Product.js';
import { ArrowLeft, Save } from 'lucide-react';
import './ProductDetails.css';
import './EditProduct.css';
function EditProduct() {
    const { id } = useParams();
    const navigate = useNavigate();
    const location = useLocation();
    const product = location.state?.product; 
    
    const [idInput, setIdInput] = useState('');
    const [nameInput, setNameInput] = useState('');
    const [priceInput, setPriceInput] = useState('');
    const [quantityInput, setQuantityInput] = useState(''); 
     console.log('Product ID from URL:', id);
    const firstName = localStorage.getItem('firstName') || 'User';


    useEffect(() => {
        const token = localStorage.getItem('jwtToken');
        if (!token) {
        localStorage.removeItem('jwtToken');
        navigate('/');
        return;
        }
        setIdInput(product.id);
        setNameInput(product.name);
        setPriceInput(product.price);
        setQuantityInput(product.quantity);

    }, [product]);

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

    const handleSubmit = async (event) => {
        event.preventDefault();
        if(String(idInput).trim() === '' || nameInput.trim() === '' || String(priceInput).trim() === '' || String(quantityInput).trim() === '') {
            alert('Please fill in all fields before submitting.');
            return;
        }
        try {
            const token = localStorage.getItem('jwtToken');
            if (!token) {
                localStorage.removeItem('jwtToken');
                navigate('/');
                return;
                }
            const response = await fetch(`http://localhost:8081/api/product/update`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    ...(token ? { Authorization: `Bearer ${token}` } : {}),
                },
                body: JSON.stringify(new Product(idInput, nameInput, priceInput, quantityInput)),
            });
            if (!response.ok) {
                throw new Error('Failed to update product');
            }            
            navigate('/GetAllProducts');
        } catch (error) {
            console.error('Error updating product:', error);
            alert('Failed to update product.');
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('jwtToken');
        navigate('/');
    };

    return (
         <>
        <header className="product-details-nav">
            <div className="product-details-nav__links">
               <button
                    type="button"
                    onClick={() => navigate('/GetAllProducts')}
                    className="product-details-nav__link"
                >
                    <ArrowLeft size={16} aria-hidden="true" />
                    Back to products
                </button>
                
            </div>
            <div className="product-details-nav__account">
                <span>{`Welcome, ${firstName}`}</span>

                <button
                    type="button"
                    onClick={handleLogout}
                    className="product-details-nav__logout"
                >
                    Logout
                </button>
            </div>
        </header>
        <main className="edit-product-page">
            <header className="edit-product-page__heading">
                <span className="edit-product-page__eyebrow">Inventory / Product {id}</span>
                <h1>Edit product</h1>
                <p>Update the product details below.</p>
            </header>
            <form className="edit-product-form" onSubmit={handleSubmit}>
                <table className="edit-product-form__table">
                    <tbody>
                        <tr>
                            <td className="edit-product-form__label">
                                <label htmlFor="id">Product ID</label>
                            </td>
                            <td>
                                <input
                                    type="text"
                                    id="id"
                                    name="id"
                                    value={idInput}
                                    readOnly
                                />
                            </td>
                        </tr>
                        <tr>
                            <td className="edit-product-form__label">
                                <label htmlFor="name">Product name</label>
                            </td>
                            <td>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    value={nameInput}
                                    onChange={handleTextChange}
                                    placeholder="Enter product name"
                                />
                            </td>
                        </tr>
                        <tr>
                            <td className="edit-product-form__label">
                                <label htmlFor="price">Price</label>
                            </td>
                            <td>
                                <input
                                    type="number"
                                    id="price"
                                    name="price"
                                    min="0"
                                    step="0.01"
                                    value={priceInput}
                                    onChange={handleTextChange}
                                    placeholder="Enter product price"
                                />
                            </td>
                        </tr>
                        <tr>
                            <td className="edit-product-form__label">
                                <label htmlFor="quantity">Quantity</label>
                            </td>
                            <td>
                                <input
                                    type="number"
                                    id="quantity"
                                    name="quantity"
                                    min="0"
                                    value={quantityInput}
                                    onChange={handleTextChange}
                                    placeholder="Enter available quantity"
                                />
                            </td>
                        </tr>
                        <tr>
                            <td className="edit-product-form__submit" colSpan="1">
                                <button className="edit-product-form__button" type="button" onClick={() => navigate('/GetAllProducts')}>
                                    Cancel
                                </button>
                            </td>
                            <td className="edit-product-form__submit" colSpan="1">
                                <button className="edit-product-form__button" type="submit">
                                    <Save size={16} aria-hidden="true" />
                                    Update product
                                </button>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </form>
        </main>
        </>
    );
}

    export default EditProduct;