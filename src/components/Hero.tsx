import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import './Hero.css';

export function Hero() {
    const { scrollY } = useScroll();
    const y1 = useTransform(scrollY, [0, 500], [0, 150]);
    const opacity = useTransform(scrollY, [0, 300], [1, 0]);

    return (
        <section className="hero" id="home">
            <motion.div className="hero-background" style={{ y: y1 }}>
                <img
                    src="/coca_cola_bottle_1773612539136.png"
                    alt="Coca Cola Dynamic"
                    className="hero-image"
                />
                <div className="hero-overlay"></div>
            </motion.div>

            <div className="hero-content glass">
                <motion.h1
                    className="heading-1"
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.2 }}
                >
                    Taste the <span className="text-gradient">Magic</span>
                </motion.h1>

                <motion.p
                    className="subtitle"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.4 }}
                >
                    Discover the symphony of flavors, the history of the iconic contour bottle, and the moments that bring us together.
                </motion.p>

                <motion.button
                    className="btn-primary"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.8 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                >
                    Explore the Story
                </motion.button>
            </div>

            <motion.div
                className="scroll-indicator"
                style={{ opacity }}
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
            >
                <ArrowDown size={32} />
            </motion.div>
        </section>
    );
}
