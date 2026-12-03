import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, AtSign, Hash, Phone, UserRound } from 'lucide-react';
import './ProductDetails.css';
import './UserDetails.css';

function UserDetails() {
    const username = localStorage.getItem('username') || 'User';
    const navigate = useNavigate();
    const [userDetails, setUserDetails] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    
    useEffect(() => {
        const token = localStorage.getItem('jwtToken');

        if (!token) {
            localStorage.removeItem('jwtToken');
            navigate('/');
            return;
        }

        const controller = new AbortController();
        fetch(`http://localhost:8081/api/auth/user/detail/${username}`, {
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${token}`,
            },
            signal: controller.signal,
        })
            .then(response => {
                if (!response.ok) throw new Error('Could not load your profile. Please try again.');
                return response.json();
            })
            .then(data => {
                if (!data) throw new Error('No profile information was returned.');
                setUserDetails(data);
            })
            .catch(fetchError => {
                if (fetchError.name !== 'AbortError') {
                    console.error('Error fetching user details:', fetchError);
                    setError(fetchError.message);
                }
            })
            .finally(() => setLoading(false));

        return () => controller.abort();
    }, [navigate, username]);

    const fullName = `${userDetails?.firstName || ''} ${userDetails?.lastName || ''}`.trim() || username;
    const initials = fullName
        .split(/\s+/)
        .slice(0, 2)
        .map(part => part.charAt(0))
        .join('')
        .toUpperCase();

    const details = [
        { label: 'User ID', value: userDetails?.id ?? 'Not provided', Icon: Hash },
        { label: 'Email address', value: userDetails?.email || 'Not provided', Icon: AtSign },
        { label: 'Phone number', value: userDetails?.phone || 'Not provided', Icon: Phone },
    ];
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
                    <span>{`Welcome, ${username}`}</span>
                    <button
                        type="button"
                        onClick={handleLogout}
                        className="product-details-nav__logout"
                    >
                        Logout
                    </button>
                </div>
            </header>
            <main className="user-details-page">
                <div className="user-details-page__eyebrow">Account / Profile</div>
                <header className="user-details-heading">
                    <span className="user-details-heading__icon"><UserRound size={19} aria-hidden="true" /></span>
                    <div>
                        <h1>Your profile</h1>
                        <p>Your account information at a glance.</p>
                    </div>
                </header>

                {loading ? (
                    <div className="user-details-state" role="status">Loading your profile...</div>
                ) : error ? (
                    <div className="user-details-state user-details-state--error" role="alert">{error}</div>
                ) : (
                    <section className="user-profile" aria-label="User profile details">
                        <div className="user-profile__identity">
                            <div className="user-profile__avatar" aria-hidden="true">{initials}</div>
                            <div className="user-profile__name">
                                <span className="user-profile__eyebrow">ACCOUNT HOLDER</span>
                                <h2>{fullName}</h2>
                                {/* <p>{userDetails.id || username}</p> */}
                            </div>
                        </div>
                        <div className="user-profile__details">
                            {details.map(({ label, value, Icon }) => (
                                <div className="user-profile__detail" key={label}>
                                    <span className="user-profile__detail-icon"><Icon size={17} aria-hidden="true" /></span>
                                    <span className="user-profile__detail-label">{label}</span>
                                    <strong>{value}</strong>
                                </div>
                            ))}
                        </div>
                    </section>
                )}
            </main>
        </>
    );
}

export default UserDetails;