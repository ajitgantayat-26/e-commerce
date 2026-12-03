
import React, { useState, useEffect } from 'react';
import { useParams, useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, PackageCheck } from 'lucide-react';
import './ProductDetails.css';

function ProductDetails() {
    const { id } = useParams();
    const navigate = useNavigate();
    const location = useLocation();
    const product = location.state?.product;
    const firstName = localStorage.getItem('firstName') || 'User';

    useEffect(() => {
           const token = localStorage.getItem('jwtToken');
           if (!token) {
           localStorage.removeItem('jwtToken');
           navigate('/');
           return;
           }           
   
       }, [product]);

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
                <button
                    type="button"
                    onClick={() => navigate('/ProductService')}
                    className="product-details-nav__link"
                >
                    Add Product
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
        <main className="product-details-page">
            <div className="product-details-page__eyebrow">Inventory <span>/</span> Product details</div>
            {product ? (
                <section className="product-details">
                    <div className="product-details__image-wrap">
                        <img
                            className="product-details__image"
                            src={product.imageUrl || product.image || 'https://images.unsplash.com/photo-1607082349566-187342175e2f?auto=format&fit=crop&w=1200&q=85'}
                            alt={product.name ? `${product.name} product` : 'Product'}
                        />
                        <span className="product-details__image-label">Product #{product.id ?? id}</span>
                    </div>
                    <div className="product-details__content">
                        <span className="product-details__eyebrow">PRODUCT DETAILS</span>
                        <h1>{product.name || 'Unnamed product'}</h1>
                        <p className="product-details__description">Product information and current inventory.</p>
                        <p className="product-details__price">${Number(product.price || 0).toFixed(2)}</p>
                        <div className="product-details__specs">
                            <div className="product-details__spec">
                                <span>Product ID</span>
                                <strong>{product.id ?? id}</strong>
                            </div>
                            <div className="product-details__spec">
                                <span>Available quantity</span>
                                <strong>{product.quantity ?? 0}</strong>
                            </div>
                        </div>
                        <div className="product-details__stock">
                            <PackageCheck size={18} aria-hidden="true" />
                            {Number(product.quantity) > 0 ? 'In stock' : 'Out of stock'}
                        </div>
                        <button className="product-details__back" type="button" onClick={() => navigate('/GetAllProducts')}>
                            <ArrowLeft size={16} aria-hidden="true" />
                            Back to products
                        </button>
                    </div>
                </section>
            ) : (
                <section className="product-details__empty">
                    <h1>Product details unavailable</h1>
                    <p>Open a product from the inventory list to view its details.</p>
                    <button className="product-details__back" type="button" onClick={() => navigate('/GetAllProducts')}>
                        <ArrowLeft size={16} aria-hidden="true" />
                        Back to products
                    </button>
                </section>
            )}
        </main>
        </>
    );
}
export default ProductDetails;