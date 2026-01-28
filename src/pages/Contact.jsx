import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin } from 'lucide-react';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState(null);

    const listVariants = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15,
                delayChildren: 0.3
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setSubmitStatus(null);

        const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
        try {
            const response = await fetch(`${apiUrl}/api/contact`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            });

            const data = await response.json();

            if (data.success) {
                setSubmitStatus('success');
                setFormData({ name: '', email: '', message: '' });
                setTimeout(() => setSubmitStatus(null), 5000);
            } else {
                setSubmitStatus('error');
                alert('Failed to send message: ' + data.message);
            }
        } catch (error) {
            console.error('Contact form error:', error);
            setSubmitStatus('error');
            alert('Something went wrong. Please try again later.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="page-transition" style={{ backgroundColor: 'transparent', minHeight: '100vh', padding: '8rem 0' }}>
            <div className="container">
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'minmax(450px, 1fr) 1.1fr',
                    gap: '12rem',
                    alignItems: 'start'
                }}>
                    {/* Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                    >
                        <motion.h1
                            initial={{ letterSpacing: '-0.05em' }}
                            animate={{ letterSpacing: '-0.02em' }}
                            transition={{ duration: 1.5 }}
                            style={{ fontSize: '4.8rem', marginBottom: '3rem', color: 'var(--text-charcoal)', lineHeight: 0.95, fontWeight: '850' }}
                        >We&rsquo;d love to hear from you.</motion.h1>

                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.4, duration: 1 }}
                            style={{ color: 'var(--text-light)', fontSize: '1.4rem', marginBottom: '6rem', lineHeight: '1.7', fontWeight: '300' }}
                        >
                            Whether you have a question about our collection, or just want to share some love, our team is here for you.
                        </motion.p>

                        <motion.div
                            variants={listVariants}
                            initial="hidden"
                            animate="show"
                            style={{ display: 'flex', flexDirection: 'column', gap: '4rem' }}
                        >
                            {[
                                { icon: Mail, label: 'Email Us', value: 'embliss26@gmail.com' },
                                { icon: Phone, label: 'Call Us', value: '6379874395' }
                            ].map((item, i) => (
                                <motion.div key={i} variants={itemVariants} style={{ display: 'flex', gap: '3rem', alignItems: 'center' }}>
                                    <div style={{
                                        width: '80px',
                                        height: '80px',
                                        borderRadius: '30px',
                                        backgroundColor: 'var(--white)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        color: 'var(--dusty-pink)',
                                        boxShadow: '0 20px 40px rgba(251, 111, 146, 0.1)',
                                        border: '1px solid rgba(251, 111, 146, 0.15)',
                                        flexShrink: 0
                                    }}>
                                        <item.icon size={32} strokeWidth={1.5} />
                                    </div>
                                    <div>
                                        <p style={{ fontWeight: '800', fontSize: '1.1rem', color: 'var(--text-charcoal)', textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: '0.5rem' }}>{item.label}</p>
                                        <p style={{ color: 'var(--romantic-pink)', fontSize: '1.3rem', fontWeight: '500' }}>{item.value}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </motion.div>
                    </motion.div>

                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.96 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1, delay: 0.4 }}
                        style={{
                            backgroundColor: 'rgba(255, 255, 255, 0.7)',
                            backdropFilter: 'blur(24px)',
                            padding: '5rem 5rem 4rem 5rem',
                            borderRadius: '40px',
                            boxShadow: '0 50px 100px rgba(251, 111, 146, 0.08)',
                            border: '1px solid rgba(251, 111, 146, 0.2)'
                        }}
                    >
                        <motion.form
                            onSubmit={handleSubmit}
                            variants={listVariants}
                            initial="hidden"
                            animate="show"
                            style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}
                        >
                            <motion.div variants={itemVariants}>
                                <label style={{ display: 'block', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.3em', marginBottom: '0.8rem', color: 'var(--text-light)', fontWeight: '800' }}>Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleInputChange}
                                    required
                                    style={{
                                        width: '100%',
                                        padding: '1.2rem',
                                        border: '1.5px solid rgba(251, 111, 146, 0.25)',
                                        backgroundColor: 'rgba(255, 255, 255, 0.8)',
                                        borderRadius: '16px',
                                        fontSize: '1.1rem',
                                        color: 'var(--text-charcoal)',
                                        outline: 'none'
                                    }}
                                    placeholder="Your name"
                                />
                            </motion.div>
                            <motion.div variants={itemVariants}>
                                <label style={{ display: 'block', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.3em', marginBottom: '0.8rem', color: 'var(--text-light)', fontWeight: '800' }}>Email</label>
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleInputChange}
                                    required
                                    style={{
                                        width: '100%',
                                        padding: '1.2rem',
                                        border: '1.5px solid rgba(251, 111, 146, 0.25)',
                                        backgroundColor: 'rgba(255, 255, 255, 0.8)',
                                        borderRadius: '16px',
                                        fontSize: '1.1rem',
                                        color: 'var(--text-charcoal)',
                                        outline: 'none'
                                    }}
                                    placeholder="your@email.com"
                                />
                            </motion.div>
                            <motion.div variants={itemVariants}>
                                <label style={{ display: 'block', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.3em', marginBottom: '0.8rem', color: 'var(--text-light)', fontWeight: '800' }}>Message</label>
                                <textarea
                                    rows="4"
                                    name="message"
                                    value={formData.message}
                                    onChange={handleInputChange}
                                    required
                                    style={{
                                        width: '100%',
                                        padding: '1.2rem',
                                        border: '1.5px solid rgba(251, 111, 146, 0.25)',
                                        backgroundColor: 'rgba(255, 255, 255, 0.8)',
                                        borderRadius: '16px',
                                        fontSize: '1.1rem',
                                        color: 'var(--text-charcoal)',
                                        resize: 'none',
                                        outline: 'none'
                                    }}
                                    placeholder="How can we help?"
                                ></textarea>
                            </motion.div>
                            <motion.button
                                variants={itemVariants}
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                type="submit"
                                disabled={isSubmitting}
                                className="btn-primary"
                                style={{
                                    width: '100%',
                                    marginTop: '1rem',
                                    padding: '1.2rem',
                                    fontSize: '1.1rem',
                                    letterSpacing: '0.3em',
                                    fontWeight: '800',
                                    borderRadius: '16px',
                                    opacity: isSubmitting ? 0.7 : 1,
                                    cursor: isSubmitting ? 'not-allowed' : 'pointer'
                                }}
                            >
                                {isSubmitting ? 'Sending...' : submitStatus === 'success' ? 'Message Sent! ✓' : 'Send Message'}
                            </motion.button>
                        </motion.form>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default Contact;
