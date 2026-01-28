import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, Circle, Sparkles } from 'lucide-react';

const SectionWrapper = ({ children, style = {} }) => (
    <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        style={{ position: 'relative', zIndex: 10, ...style }}
    >
        {children}
    </motion.section>
);

const Home = () => {
    return (
        <div className="page-transition" style={{ position: 'relative' }}>
            {/* Hero Section */}
            <section style={{
                height: '85vh',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                textAlign: 'center',
                padding: '0 2rem',
                position: 'relative',
                overflow: 'hidden',
                zIndex: 10
            }}>
                {/* Local highlight removed in favor of global background */}

                <motion.h1
                    initial={{ opacity: 0, y: 40, letterSpacing: '-0.05em' }}
                    animate={{ opacity: 1, y: 0, letterSpacing: '-0.03em' }}
                    transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                    style={{
                        fontSize: 'max(4rem, 5.5vw)',
                        maxWidth: '1300px',
                        lineHeight: 0.95,
                        marginBottom: '2.5rem',
                        color: 'var(--text-charcoal)',
                        position: 'relative',
                        fontWeight: '800'
                    }}
                >
                    EMBLISS — Where Thoughtful <br />
                    <motion.span
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.8, duration: 1 }}
                        style={{ color: 'var(--dusty-pink)' }}
                    >Design Meets Love.</motion.span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.5 }}
                    style={{
                        fontSize: '1.4rem',
                        color: 'var(--text-light)',
                        maxWidth: '800px',
                        marginBottom: '4.5rem',
                        fontWeight: '300',
                        lineHeight: 1.6,
                        letterSpacing: '0.02em'
                    }}
                >
                    Timeless pieces crafted to express love, care, and elegance.
                    <br />
                    Experience a collection where every detail tells a story of affection.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 1 }}
                    className="pulse-animation"
                    style={{ borderRadius: '100px', display: 'inline-block' }}
                >
                    <Link to="/shop" className="btn-primary" style={{ padding: '1.5rem 5rem', fontSize: '1.2rem', letterSpacing: '0.2em' }}>
                        Explore Collection
                    </Link>
                </motion.div>
            </section>

            {/* Brand Philosophy Section */}
            <SectionWrapper style={{ padding: '3rem 0' }}>
                <div className="container">
                    <div style={{ textAlign: 'center' }}>
                        <motion.p
                            initial={{ letterSpacing: '0.4em', opacity: 0 }}
                            whileInView={{ letterSpacing: '0.7em', opacity: 1 }}
                            transition={{ duration: 1.2 }}
                            style={{
                                textTransform: 'uppercase',
                                fontSize: '0.9rem',
                                color: 'var(--dusty-pink)',
                                marginBottom: '2.5rem',
                                fontWeight: '700'
                            }}
                        >Our Philosophy</motion.p>

                        <motion.h2
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3, duration: 1 }}
                            style={{
                                fontSize: '3.6rem',
                                maxWidth: '1100px',
                                margin: '0 auto 2.5rem auto',
                                fontWeight: '700',
                                lineHeight: 1.2,
                                color: 'var(--text-charcoal)'
                            }}
                        >
                            “Designed with intention. <br /> Given with love.”
                            <br />
                            <motion.span
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                transition={{ delay: 0.8, duration: 1.5 }}
                                style={{
                                    fontSize: '2.4rem',
                                    color: 'var(--romantic-pink)',
                                    fontStyle: 'italic',
                                    display: 'block',
                                    marginTop: '1.5rem',
                                    fontWeight: '300'
                                }}
                            >
                                Love doesn’t need to be loud to be felt.
                            </motion.span>
                        </motion.h2>

                        <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: '180px' }}
                            transition={{ delay: 0.5, duration: 1.2 }}
                            style={{
                                height: '2px',
                                backgroundColor: 'var(--dusty-pink)',
                                margin: '0 auto',
                                opacity: 0.4
                            }}
                        ></motion.div>
                    </div>
                </div>
            </SectionWrapper>

            {/* Aesthetic Quote / Featured Section */}
            <SectionWrapper style={{ padding: '3rem 0' }}>
                <div className="container" style={{ textAlign: 'center' }}>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.98 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1.5 }}
                        style={{
                            padding: '4rem 4rem',
                            backgroundColor: 'rgba(255, 194, 209, 0.15)',
                            borderRadius: '40px',
                            border: '1px solid rgba(251, 111, 146, 0.1)'
                        }}
                    >
                        <p style={{
                            fontSize: '1.6rem',
                            color: 'var(--text-charcoal)',
                            fontWeight: '400',
                            letterSpacing: '0.05em',
                            fontStyle: 'italic',
                            lineHeight: 1.8,
                            maxWidth: '900px',
                            margin: '0 auto'
                        }}>
                            "EMBLISS is a tribute to the quiet moments of connection.
                            Our pieces are silent messengers of affection, designed to be kept close to the heart."
                        </p>
                    </motion.div>
                </div>
            </SectionWrapper>

            {/* Minimalist Grid / Values */}
            <SectionWrapper style={{ padding: '2rem 0 0 0' }}>
                <div className="container">
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '3rem' }}>
                        {[
                            {
                                title: 'Mature',
                                desc: 'Sophisticated designs for the refined soul.',
                                icon: Heart
                            },
                            {
                                title: 'Minimal',
                                desc: 'Beauty in simplicity, meaning in the details.',
                                icon: Circle
                            },
                            {
                                title: 'Elegant',
                                desc: 'Timeless aesthetics that transcend trends.',
                                icon: Sparkles
                            }
                        ].map((item, i) => (
                            <motion.div
                                key={item.title}
                                initial={{ opacity: 0, y: 12 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.15, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                                whileHover={{
                                    y: -6,
                                    transition: { duration: 0.4 }
                                }}
                                style={{
                                    textAlign: 'center',
                                    padding: '3rem 2rem',
                                    borderRadius: '32px',
                                    position: 'relative',
                                    cursor: 'default',
                                    transition: 'all 0.4s ease'
                                }}
                                className="value-column"
                            >
                                {/* Subtle Background Depth */}
                                <div style={{
                                    position: 'absolute',
                                    top: 0,
                                    left: 0,
                                    width: '100%',
                                    height: '100%',
                                    background: 'radial-gradient(circle at 50% 50%, rgba(251, 111, 146, 0.04) 0%, transparent 70%)',
                                    zIndex: -1,
                                    borderRadius: '32px'
                                }} />

                                {/* Iconography */}
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    whileInView={{ opacity: 0.25, scale: 1 }}
                                    transition={{ delay: i * 0.15 + 0.3, duration: 1 }}
                                    style={{ color: 'var(--dusty-pink)', marginBottom: '1.8rem' }}
                                >
                                    <item.icon size={28} strokeWidth={1.2} />
                                </motion.div>

                                <h3 style={{
                                    fontSize: '1.6rem',
                                    marginBottom: '1.8rem',
                                    fontWeight: '700',
                                    color: 'var(--text-charcoal)',
                                    letterSpacing: '0.08em',
                                    textTransform: 'uppercase',
                                    transition: 'color 0.4s ease'
                                }} className="value-title">
                                    {item.title}
                                </h3>

                                <p style={{
                                    color: 'var(--text-light)',
                                    lineHeight: 1.7,
                                    fontWeight: '300',
                                    opacity: 0.8,
                                    fontSize: '1.05rem',
                                    padding: '0 1rem'
                                }}>
                                    {item.desc}
                                </p>

                                {/* Hover Heart Overlay */}
                                <motion.div
                                    className="hover-heart"
                                    style={{
                                        position: 'absolute',
                                        top: '50%',
                                        left: '50%',
                                        transform: 'translate(-50%, -50%)',
                                        opacity: 0,
                                        zIndex: -1,
                                        color: 'var(--blush-pink)',
                                        pointerEvents: 'none'
                                    }}
                                >
                                    <Heart size={120} strokeWidth={0.5} />
                                </motion.div>
                            </motion.div>
                        ))}
                    </div>
                </div>
                <style dangerouslySetInnerHTML={{
                    __html: `
                    .value-column:hover {
                        box-shadow: 0 20px 40px rgba(251, 111, 146, 0.08);
                        background: rgba(255, 255, 255, 0.3);
                    }
                    .value-column:hover .value-title {
                        color: var(--dusty-pink);
                    }
                    .value-column:hover .hover-heart {
                        opacity: 0.15 !important;
                        filter: blur(2px);
                    }
                `}} />
            </SectionWrapper>
        </div>
    );
};

export default Home;
