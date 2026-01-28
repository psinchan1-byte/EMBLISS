import React, { useMemo } from 'react';
import { Heart } from 'lucide-react';

const FloatingHeart = ({ style, type = 'float' }) => (
    <div style={{
        position: 'absolute',
        ...style,
        animation: `${style.animationType || type} ${style.duration}s ease-in-out infinite`,
        animationDelay: `${style.delay}s`,
        opacity: 0,
        zIndex: 1,
        filter: style.blur ? `blur(${style.blur}px)` : 'none'
    }}>
        <Heart
            className="heart-decoration"
            size={style.size}
            style={{
                stroke: 'rgba(251, 111, 146, 0.5)',
                strokeWidth: style.filled ? 0 : 1.2,
                fill: style.filled ? 'rgba(251, 111, 146, 0.25)' : 'none',
                opacity: style.baseOpacity
            }}
        />
    </div>
);

const ValentineBackground = ({ intensity = 'medium', children }) => {
    const counts = useMemo(() => {
        switch (intensity) {
            case 'high': return { floating: 40, diagonal: 20, pulse: 12 };
            case 'low': return { floating: 15, diagonal: 8, pulse: 4 };
            case 'medium':
            default: return { floating: 30, diagonal: 15, pulse: 8 };
        }
    }, [intensity]);

    const floatingHearts = useMemo(() => {
        return Array.from({ length: counts.floating }).map((_, i) => ({
            id: `f-${i}`,
            left: `${Math.random() * 100}%`,
            size: 15 + Math.random() * 50,
            duration: 20 + Math.random() * 30,
            delay: Math.random() * 25,
            baseOpacity: 0.25 + Math.random() * 0.35,
            filled: Math.random() > 0.6,
            blur: Math.random() > 0.85 ? Math.random() * 5 : 0
        }));
    }, [counts.floating]);

    const diagonalHearts = useMemo(() => {
        return Array.from({ length: counts.diagonal }).map((_, i) => ({
            id: `d-${i}`,
            left: `${Math.random() * 100}%`,
            size: 12 + Math.random() * 30,
            duration: 25 + Math.random() * 35,
            delay: Math.random() * 30,
            baseOpacity: 0.2 + Math.random() * 0.4,
            filled: Math.random() > 0.7,
            blur: Math.random() > 0.6 ? Math.random() * 3 : 0
        }));
    }, [counts.diagonal]);

    const pulsingHearts = useMemo(() => {
        return Array.from({ length: counts.pulse || 0 }).map((_, i) => ({
            id: `p-${i}`,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            size: 20 + Math.random() * 40,
            duration: 4 + Math.random() * 6,
            delay: Math.random() * 10,
            baseOpacity: 0.3 + Math.random() * 0.3,
            filled: Math.random() > 0.5,
            animationType: 'heartPulse',
            blur: Math.random() > 0.7 ? 1 : 0
        }));
    }, [counts.pulse]);

    return (
        <div style={{ position: 'relative', minHeight: '100vh' }}>
            <div className="vignette" style={{ zIndex: 10 }}></div>

            {/* Global Hero Glow Background */}
            <div style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                background: 'radial-gradient(circle at 50% 50%, rgba(255, 194, 209, 0.45) 0%, var(--bg-soft-rose) 80%)',
                pointerEvents: 'none',
                zIndex: 0
            }} />

            {/* Ambient Hearts System */}
            <div style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                pointerEvents: 'none',
                zIndex: 1,
                overflow: 'hidden'
            }}>
                {floatingHearts.map(heart => (
                    <FloatingHeart key={heart.id} style={heart} type="float" />
                ))}
                {diagonalHearts.map(heart => (
                    <FloatingHeart key={heart.id} style={heart} type="driftDiagonal" />
                ))}
                {pulsingHearts.map(heart => (
                    <FloatingHeart key={heart.id} style={heart} />
                ))}
            </div>

            <div style={{ position: 'relative', zIndex: 5 }}>
                {children}
            </div>
        </div>
    );
};

export default ValentineBackground;
