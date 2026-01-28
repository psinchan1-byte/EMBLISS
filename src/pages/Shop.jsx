import React, { useState } from 'react';
import { motion } from 'framer-motion';
import braceletImg from '../assets/products/bracelet.png';
import silhouetteImg from '../assets/products/silhouette.png';
import ringLampImg from '../assets/products/ring_lamp.png';
import crystalGlobeImg from '../assets/products/crystal_globe.png';
import octopusImg from '../assets/products/octopus.png';
import butterflySetImg from '../assets/products/butterfly_set.png';
import divineGlobeImg from '../assets/products/divine_globe.png';
import butterflyBraceletImg from '../assets/products/butterfly_bracelet.png';
import starCharmsBraceletImg from '../assets/products/star_charms_bracelet.png';
import PreorderModal from '../components/PreorderModal';

const products = [
    { id: 1, name: "Musical Couple Showpiece with Lights Valentine Gift for Girlfriend", price: "₹120", tag: "Valentine Edit", desc: "A symphony of light and love.", image: ringLampImg },
    { id: 2, name: "Glitter Butterfly Bracelet", price: "₹65", tag: "Best Seller", desc: "A sparkling touch for your wrist.", image: butterflyBraceletImg },
    { id: 3, name: "Divine Grace Globe", price: "₹90", tag: "Valentine Edit", desc: "A serene moment captured in crystal.", image: divineGlobeImg },
    { id: 4, name: "Heart Silhouette Lamp", price: "₹150", tag: "Valentine Edit", desc: "A dreamy glow for your special moments.", image: silhouetteImg },
    { id: 5, name: "Celestial Star Charm Bracelet", price: "₹45", tag: "New Arrival", desc: "A pair of delicate bracelets with hanging star charms.", image: starCharmsBraceletImg },
    { id: 6, name: "Embraced Bracelet", price: "₹110", tag: "Best Seller", desc: "Designed to be worn every day.", image: braceletImg },
    { id: 7, name: "Love Crystal Globe", price: "₹95", tag: "New Arrival", desc: "A magical miniature world of love.", image: crystalGlobeImg },
    { id: 8, name: "Mood Octopus Plush", price: "₹25", tag: "Cute Gift", desc: "Express your feelings without a word.", image: octopusImg },
    { id: 9, name: "Butterfly Charm Set", price: "₹75", tag: "Limited Edition", desc: "Fly away with these delicate charms.", image: butterflySetImg },
];

const Shop = () => {
    const [selectedProduct, setSelectedProduct] = useState(null);

    return (
        <div className="page-transition" style={{ backgroundColor: 'transparent', minHeight: '100vh', padding: '6rem 0' }}>
            <div className="container">
                <header style={{ marginBottom: '5rem', textAlign: 'center' }}>
                    <motion.h1
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                        style={{
                            fontSize: '4.5rem',
                            marginBottom: '2rem',
                            color: 'var(--text-charcoal)',
                            fontWeight: '800',
                            letterSpacing: '-0.02em'
                        }}
                    >
                        Shop Collection
                    </motion.h1>
                    <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: '120px' }}
                        transition={{ delay: 0.5, duration: 1 }}
                        style={{ height: '3px', backgroundColor: 'var(--dusty-pink)', margin: '0 auto 2.5rem auto', opacity: 0.5 }}
                    />
                    <motion.p
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3, duration: 1 }}
                        style={{ color: 'var(--text-light)', maxWidth: '750px', margin: '0 auto', fontSize: '1.3rem', fontWeight: '300', lineHeight: 1.6 }}
                    >
                        Elegant pieces for those you cherish. Each item is thoughtfully selected for our curated Valentine's collection.
                    </motion.p>
                </header>

                <motion.div
                    initial="hidden"
                    animate="show"
                    variants={{
                        hidden: { opacity: 0 },
                        show: {
                            opacity: 1,
                            transition: {
                                staggerChildren: 0.1
                            }
                        }
                    }}
                    style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
                        gap: '4rem 3rem'
                    }}
                >
                    {products.map((product) => (
                        <motion.div
                            key={product.id}
                            variants={{
                                hidden: { opacity: 0, y: 40 },
                                show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
                            }}
                            whileHover={{ y: -20 }}
                            style={{
                                backgroundColor: 'rgba(255, 255, 255, 0.65)',
                                backdropFilter: 'blur(16px)',
                                borderRadius: '24px',
                                overflow: 'hidden',
                                boxShadow: '0 20px 50px rgba(251, 111, 146, 0.04)',
                                transition: 'all 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
                                cursor: 'pointer',
                                border: '1px solid rgba(251, 111, 146, 0.12)',
                                display: 'flex',
                                flexDirection: 'column',
                                height: '100%'
                            }}
                        >
                            <div style={{
                                height: '350px',
                                backgroundColor: product.image ? 'var(--white)' : 'var(--blush-pink)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                position: 'relative',
                                overflow: 'hidden'
                            }}>
                                {product.image ? (
                                    <motion.img
                                        src={product.image}
                                        alt={product.name}
                                        whileHover={{ scale: 1.1 }}
                                        transition={{ duration: 1 }}
                                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                    />
                                ) : (
                                    <motion.div
                                        whileHover={{ scale: 1.15 }}
                                        transition={{ duration: 1 }}
                                        style={{ color: 'var(--romantic-pink)', opacity: 0.6, letterSpacing: '0.25em', fontSize: '1rem', fontWeight: '700' }}
                                    >
                                        EMBLISS PIECE
                                    </motion.div>
                                )}

                                {product.tag && (
                                    <motion.span
                                        initial={{ x: 20, opacity: 0 }}
                                        animate={{ x: 0, opacity: 1 }}
                                        transition={{ delay: 0.5 }}
                                        style={{
                                            position: 'absolute',
                                            top: '2rem',
                                            right: '2rem',
                                            backgroundColor: 'var(--dusty-pink)',
                                            color: 'var(--white)',
                                            padding: '0.6rem 1.4rem',
                                            fontSize: '0.8rem',
                                            borderRadius: '50px',
                                            textTransform: 'uppercase',
                                            letterSpacing: '0.15em',
                                            fontWeight: '800',
                                            boxShadow: '0 8px 15px rgba(251, 111, 146, 0.25)',
                                            zIndex: 2
                                        }}>
                                        {product.tag}
                                    </motion.span>
                                )}
                            </div>
                            <div style={{ padding: '2.2rem', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem', minHeight: '4.5rem' }}>
                                    <h3 style={{ fontSize: '1.4rem', color: 'var(--text-charcoal)', fontWeight: '700', lineHeight: '1.2' }}>{product.name}</h3>
                                    <span style={{ color: 'var(--dusty-pink)', fontWeight: '800', fontSize: '1.2rem', marginLeft: '1rem', whiteSpace: 'nowrap' }}>{product.price}</span>
                                </div>
                                <p style={{ fontSize: '1rem', color: 'var(--text-light)', marginBottom: '2rem', height: '3.2em', overflow: 'hidden', lineHeight: '1.6', fontWeight: '300' }}>{product.desc}</p>
                                <button
                                    onClick={() => setSelectedProduct(product)}
                                    className="btn-primary"
                                    style={{ width: '100%', borderRadius: '12px', padding: '1rem', marginTop: 'auto' }}
                                >
                                    Preorder
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Preorder Modal */}
                <PreorderModal
                    isOpen={!!selectedProduct}
                    product={selectedProduct}
                    onClose={() => setSelectedProduct(null)}
                />
            </div>
        </div>
    );
};

export default Shop;
