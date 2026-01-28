import React from 'react';
import { motion } from 'framer-motion';

const Footer = () => {
    return (
        <motion.footer
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1.5 }}
            style={{
                padding: '2rem 0 2rem 0',
                textAlign: 'center',
                position: 'relative',
                zIndex: 10,
                borderTop: '1px solid rgba(251, 111, 146, 0.05)',
                marginTop: '0'
            }}
        >
            <div className="container">
                <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.3, duration: 1 }}
                >
                    <h3 style={{
                        fontSize: '1.8rem',
                        letterSpacing: '0.3em',
                        color: 'var(--text-charcoal)',
                        marginBottom: '2rem',
                        fontWeight: '700'
                    }}>EMBLISS</h3>

                    <div style={{ display: 'flex', justifyContent: 'center', gap: '2.5rem', marginBottom: '3rem' }}>
                        {['Instagram', 'Pinterest', 'Journal'].map((link, i) => (
                            <motion.a
                                key={link}
                                href="#"
                                whileHover={{ color: 'var(--dusty-pink)', y: -2 }}
                                style={{
                                    fontSize: '0.85rem',
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.2em',
                                    color: 'var(--text-light)',
                                    fontWeight: '500'
                                }}
                            >
                                {link}
                            </motion.a>
                        ))}
                    </div>

                    <p style={{
                        fontSize: '0.8rem',
                        color: 'var(--romantic-pink)',
                        letterSpacing: '0.4em',
                        opacity: 0.8,
                        fontWeight: '600'
                    }}>
                        &copy; 2026 EMBLISS BRAND. CRAFTED WITH LOVE.
                    </p>
                </motion.div>
            </div>
        </motion.footer>
    );
};

export default Footer;
