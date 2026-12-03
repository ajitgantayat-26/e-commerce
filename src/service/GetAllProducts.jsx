import React, { useState, useEffect } from 'react';
import { Link} from 'react-router-dom';
import {useNavigate} from 'react-router-dom';
import { UserRoundIcon } from 'lucide-react';
import './GetAllProducts.css';
function GetAllProducts() {

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true); 
    const navigate = useNavigate();
    const firstName = localStorage.getItem('firstName') || 'User';
    const username = localStorage.getItem('username') || 'User';

  useEffect(() => {
    const token = localStorage.getItem('jwtToken');
    if (!token) {
      localStorage.removeItem('jwtToken');
      navigate('/');
      return;
    }
    const payload = JSON.parse(atob(token.split('.')[1]));
    const role = payload.roles || payload.authorities || 'NULL';
    const isAdmin = role.includes("ROLE_ADMIN");
    const isUser = role.includes("ROLE_USER");
    console.log('User role:', isAdmin ? 'Admin' : 'User');
    console.log('User role:', isUser ? 'User' : 'Guest');
    

    fetch(`http://localhost:8081/api/product/all`, {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
    })
      .then(response => {
        if (response.status === 401 || response.status === 403) {
          localStorage.removeItem('jwtToken');
          navigate('/');
          return null;
        }

        if (!response.ok) throw new Error('Network response was not ok');
        return response.json();
      })
      .then(data => {
        if (!data) return;
        console.log('All Products:', data);
        setProducts(data);
      })
      .catch(error => {
        console.error('Error fetching product details:', error);
        localStorage.removeItem('jwtToken');
        navigate('/');
      })
      .finally(() => setLoading(false));
  }, [navigate]);

     const handleDelete = async (productId) => {
        const confirmed = window.confirm('Are you sure you want to delete this product?');

        if (!confirmed) {
            return;
        }

        try {
            const token = localStorage.getItem('jwtToken');

            if (!token) {
                localStorage.removeItem('jwtToken');
                navigate('/');
                return;
            }

            const response = await fetch(`http://localhost:8081/api/product/delete/${productId}`, {
                method: 'DELETE',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`,
                },
            });

            if (response.status === 401 || response.status === 403) {
                localStorage.removeItem('jwtToken');
                navigate('/');
                return;
            }

            if (!response.ok) throw new Error('Failed to delete product');

            window.location.reload();
        } catch (error) {
            console.error('Error deleting product:', error);
            alert('Error deleting product: ' + error.message);
        }
     };

     const handleEdit = async (product) => {
         navigate('/EditProduct/' + product.id, { state: { product: product } }); // Navigate to the edit page with the product data
     }
     const handleLogout = () => {
            localStorage.removeItem('jwtToken');
            navigate('/');
        };
    const handleUserDetails = () => {
        navigate('/UserDetails');
    }

   if (loading) {
    return <div>Loading products...</div>; // Show a loading message while fetching data
  }
  if (products.length === 0) {
    return <div>No products found.</div>; // Show a message if no products are found
  }
    return (
        <>
        <div style={{ background: '#f2f2f2', padding: '10px 20px', display: 'grid', gridTemplateColumns: '1fr auto 1fr', alignItems: 'center', borderBottom: '1px solid #ddd', marginBottom: '16px' }}>
            <div style={{ gridColumn: '2', gridRow: '1', justifySelf: 'center', color: '#1b5e5b', fontSize: '14px', fontWeight: '700' }}>Product Service</div>
            <div style={{ gridColumn: '1', gridRow: '1', display: 'flex', alignItems: 'center', gap: '12px' }}>
                <button
                    type="button"
                    onClick={() => navigate('/ProductService')}
                    className="product-details-nav__link"
                    >
                    Add Product
                </button>
            </div>

            <div style={{ gridColumn: '3', gridRow: '1', justifySelf: 'end', display: 'flex', alignItems: 'center', gap: '12px' }}>
                <button
                    type="button"
                    onClick={handleUserDetails}
                    aria-label="Open user profile settings"
                    title="User Details"
                    style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '36px', height: '36px', border: '1px solid #c8d8d3', borderRadius: '5px', background: '#fff', color: '#245e58', cursor: 'pointer' }}
                >
                    <UserRoundIcon size={18} aria-hidden="true" />
                </button>
                <button
                    type="button"
                    style={{ border: 'none', background: 'transparent',  fontWeight: '600', color: '#333' }}
                    >
                    {firstName ? `Welcome, ${firstName}` : 'Welcome'}
                </button>

                <button
                    type="button"
                    title="Click to logout"
                    onClick={handleLogout}
                    style={{ border: 'none', background: '#d9534f', color: '#fff', cursor: 'pointer', fontWeight: '600', borderRadius: '4px', padding: '8px 12px' }}
                >
                    Logout
                </button>
            </div>
        </div>
        <main className="products-page">
            <div className="products-page__heading">
                <div>
                    <span className="products-page__eyebrow">Inventory</span>
                    <h1>All products</h1>
                </div>
                <span className="products-page__count">{products.length} {products.length === 1 ? 'item' : 'items'}</span>
            </div>
            
            <div className="products-table-scroll">
            <table className="products-table">
                <thead>
                    <tr>
                        <th scope="col">Product</th>
                        <th scope="col">Price</th>
                        <th scope="col">Quantity</th>
                        <th scope="col">Details</th>
                        <th scope="col">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {products.map((product) => (
                        <tr key={product.id}>
                            <td className="products-table__name">{product.name}</td>
                            <td className="products-table__price">
                                ₹{product.price ? Number(product.price).toFixed(2) : '0.00'}
                            </td>
                            <td><span className="products-table__quantity">{product.quantity}</span></td>
                            <td>
                                {/* Link to the dynamic details view page */}
                                <Link 
                                    to={`/ProductDetails/${product.id}`} 
                                    state={{ product }} // Pass the product data as state
                                    className="products-table__link"
                                >
                                    View Details
                                </Link>
                            </td>
                            <td className="products-table__actions">
                                <button
                                    type="button"
                                    onClick={() => handleEdit(product)} // Pass the product data as state
                                    className="products-table__action products-table__action--edit"
                                >
                                    Edit 
                                </button>
                                <button
                                    type="button"
                                    onClick={() => handleDelete(product.id)}
                                    className="products-table__action products-table__action--delete"
                                >
                                    Delete 
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
            </div>
        </main>
        </>
    );
}
export default GetAllProducts;