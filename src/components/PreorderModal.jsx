import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Gift, Phone, Mail, User, CheckCircle, Heart } from 'lucide-react';

const PreorderModal = ({ isOpen, onClose, product }) => {
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        email: '',
        giftOption: 'no-wrap'
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    // Reset state when modal opens/closes
    useEffect(() => {
        if (isOpen) {
            setIsSuccess(false);
            setFormData({ name: '', phone: '', email: '', giftOption: 'no-wrap' });
        }
    }, [isOpen]);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
        try {
            const response = await fetch(`${apiUrl}/api/preorder`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    productName: product.name,
                    productPrice: parseFloat(product.price.replace(/[^0-9.]/g, '')), // Extract number, ignore currency symbols
                    customerName: formData.name,
                    phoneNumber: formData.phone,
                    email: formData.email,
                    giftWrap: formData.giftOption === 'gift-wrapped' ? 'Yes' : 'No'
                }),
            });

            const data = await response.json();

            if (data.success) {
                setIsSuccess(true);
                // Log for verification
                console.log(`Preorder Success: ${product.name}`);
            } else {
                alert('Failed to submit preorder: ' + data.message);
            }
        } catch (error) {
            console.error('Preorder submission error:', error);
            alert('Something went wrong. Please try again later.');
        } finally {
            setIsSubmitting(false);
        }
    };

    if (!isOpen) return null;

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        style={{
                            position: 'fixed',
                            top: 0,
                            left: 0,
                            width: '100%',
                            height: '100%',
                            backgroundColor: 'rgba(26, 26, 26, 0.4)',
                            backdropFilter: 'blur(8px)',
                            zIndex: 10000,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                        }}
                    />

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, x: "-50%", y: "-45%" }}
                        animate={{ opacity: 1, scale: 1, x: "-50%", y: "-50%" }}
                        exit={{ opacity: 0, scale: 0.95, x: "-50%", y: "-45%" }}
                        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                        style={{
                            position: 'fixed',
                            top: '50%',
                            left: '50%',
                            width: '90%',
                            maxWidth: '480px',
                            maxHeight: '90vh',
                            overflowY: 'auto',
                            backgroundColor: 'var(--white)',
                            borderRadius: '24px',
                            padding: '2rem 2rem',
                            boxShadow: '0 25px 80px rgba(251, 111, 146, 0.25)',
                            zIndex: 10001,
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center'
                        }}
                    >
                        {/* Close Button */}
                        <button
                            onClick={onClose}
                            style={{
                                position: 'absolute',
                                top: '2rem',
                                right: '2rem',
                                padding: '0.5rem',
                                borderRadius: '50%',
                                backgroundColor: 'var(--bg-soft-rose)',
                                color: 'var(--romantic-pink)',
                                cursor: 'pointer',
                                transition: 'all 0.3s ease'
                            }}
                        >
                            <X size={20} />
                        </button>

                        <AnimatePresence mode="wait">
                            {!isSuccess ? (
                                <motion.div
                                    key="form"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0, x: -20 }}
                                >
                                    <div style={{ textAlign: 'center', marginBottom: '1.5rem', width: '100%' }}>
                                        <h2 style={{
                                            color: 'var(--text-charcoal)',
                                            fontSize: '1.5rem',
                                            fontWeight: '700',
                                            marginBottom: '0.3rem',
                                            lineHeight: '1.2'
                                        }}>
                                            Preorder Details
                                        </h2>
                                        <p style={{ color: 'var(--text-light)', fontSize: '0.9rem', fontWeight: '300' }}>
                                            Fill in the details and we’ll take care of the rest <span style={{ color: 'var(--dusty-pink)' }}>💕</span>
                                        </p>
                                    </div>

                                    <div style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'flex-start',
                                        padding: '0.8rem',
                                        backgroundColor: 'var(--bg-soft-rose)',
                                        borderRadius: '16px',
                                        marginBottom: '1.5rem',
                                        width: '100%',
                                        boxSizing: 'border-box'
                                    }}>
                                        <div style={{
                                            width: '50px',
                                            height: '50px',
                                            borderRadius: '12px',
                                            backgroundColor: 'var(--white)',
                                            backgroundImage: `url(${product?.image})`,
                                            backgroundSize: 'cover',
                                            backgroundPosition: 'center',
                                            marginRight: '1rem',
                                            flexShrink: 0
                                        }} />
                                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                                            <h4 style={{ color: 'var(--text-charcoal)', fontWeight: '600', fontSize: '0.95rem', marginBottom: '0.1rem' }}>{product?.name}</h4>
                                            <span style={{ color: 'var(--dusty-pink)', fontWeight: '700', fontSize: '1rem' }}>{product?.price}</span>
                                        </div>
                                    </div>

                                    <form onSubmit={handleSubmit} style={{ width: '100%' }}>
                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', width: '100%' }}>
                                            {/* Name Input */}
                                            <div style={{ position: 'relative', width: '100%' }}>
                                                <User size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--romantic-pink)' }} />
                                                <input
                                                    type="text"
                                                    name="name"
                                                    required
                                                    placeholder="Full Name"
                                                    value={formData.name}
                                                    onChange={handleInputChange}
                                                    style={inputStyle}
                                                />
                                            </div>

                                            {/* Phone Input */}
                                            <div style={{ position: 'relative', width: '100%' }}>
                                                <Phone size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--romantic-pink)' }} />
                                                <input
                                                    type="tel"
                                                    name="phone"
                                                    required
                                                    placeholder="Phone Number"
                                                    value={formData.phone}
                                                    onChange={handleInputChange}
                                                    style={inputStyle}
                                                />
                                            </div>

                                            {/* Email Input */}
                                            <div style={{ position: 'relative', width: '100%' }}>
                                                <Mail size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--romantic-pink)' }} />
                                                <input
                                                    type="email"
                                                    name="email"
                                                    required
                                                    placeholder="Email Address"
                                                    value={formData.email}
                                                    onChange={handleInputChange}
                                                    style={inputStyle}
                                                />
                                            </div>

                                            {/* Gift Options */}
                                            <div style={{ marginTop: '0.4rem', width: '100%' }}>
                                                <label style={{ display: 'block', color: 'var(--text-light)', marginBottom: '0.6rem', fontSize: '0.9rem', fontWeight: '500', marginLeft: '0.4rem' }}>Gift Wrapping?</label>
                                                <div style={{ display: 'flex', gap: '0.8rem' }}>
                                                    <label style={radioLabelStyle(formData.giftOption === 'gift-wrapped')}>
                                                        <input
                                                            type="radio"
                                                            name="giftOption"
                                                            value="gift-wrapped"
                                                            checked={formData.giftOption === 'gift-wrapped'}
                                                            onChange={handleInputChange}
                                                            style={{ display: 'none' }}
                                                        />
                                                        <Gift size={16} style={{ marginRight: '0.4rem' }} /> Gift Wrapped
                                                    </label>
                                                    <label style={radioLabelStyle(formData.giftOption === 'no-wrap')}>
                                                        <input
                                                            type="radio"
                                                            name="giftOption"
                                                            value="no-wrap"
                                                            checked={formData.giftOption === 'no-wrap'}
                                                            onChange={handleInputChange}
                                                            style={{ display: 'none' }}
                                                        />
                                                        Not Wrapped
                                                    </label>
                                                </div>
                                            </div>

                                            <button
                                                type="submit"
                                                disabled={isSubmitting}
                                                className="btn-primary"
                                                style={{
                                                    width: '100%',
                                                    marginTop: '1.2rem',
                                                    height: '50px',
                                                    borderRadius: '14px',
                                                    fontSize: '1rem',
                                                    fontWeight: '600',
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'center',
                                                    gap: '0.6rem',
                                                    opacity: isSubmitting ? 0.8 : 1
                                                }}
                                            >
                                                {isSubmitting ? 'Processing...' : (
                                                    <>Confirm Preorder <Heart size={18} fill="currentColor" /></>
                                                )}
                                            </button>
                                        </div>
                                    </form>
                                </motion.div>
                            ) : (
                                <motion.div
                                    key="success"
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    style={{ textAlign: 'center', padding: '2rem 0' }}
                                >
                                    <motion.div
                                        initial={{ scale: 0 }}
                                        animate={{ scale: 1 }}
                                        transition={{ type: 'spring', stiffness: 200, damping: 10 }}
                                        style={{
                                            width: '80px',
                                            height: '80px',
                                            backgroundColor: 'var(--bg-soft-rose)',
                                            borderRadius: '50%',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            margin: '0 auto 1.5rem auto',
                                            color: 'var(--dusty-pink)'
                                        }}
                                    >
                                        <CheckCircle size={40} />
                                    </motion.div>
                                    <h3 style={{ color: 'var(--text-charcoal)', fontSize: '1.5rem', fontWeight: '700', marginBottom: '1rem' }}>
                                        Preorder Received!
                                    </h3>
                                    <p style={{ color: 'var(--text-light)', marginBottom: '2rem', lineHeight: '1.6' }}>
                                        Thank you, {formData.name}.<br />
                                        We'll contact you shortly at {formData.phone} to finalize your Valentine's surprise 💖
                                    </p>
                                    <button
                                        className="btn-primary"
                                        onClick={onClose}
                                        style={{ borderRadius: '16px', width: '100%' }}
                                    >
                                        Continue Shopping
                                    </button>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};

const inputStyle = {
    width: '100%',
    height: '48px',
    padding: '0 1rem 0 2.8rem',
    borderRadius: '14px',
    border: '1.5px solid var(--blush-pink)',
    backgroundColor: 'var(--white)',
    fontSize: '0.95rem',
    color: 'var(--text-charcoal)',
    outline: 'none',
    transition: 'all 0.3s ease',
    boxSizing: 'border-box'
};

const radioLabelStyle = (isChecked) => ({
    flex: 1,
    height: '46px',
    padding: '0 0.8rem',
    borderRadius: '14px',
    border: isChecked ? '1.5px solid var(--dusty-pink)' : '1.5px solid var(--blush-pink)',
    backgroundColor: isChecked ? 'rgba(251, 111, 146, 0.08)' : 'transparent',
    color: isChecked ? 'var(--dusty-pink)' : 'var(--text-light)',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: isChecked ? '600' : '400',
    transition: 'all 0.3s ease',
    fontSize: '0.9rem'
});

export default PreorderModal;
