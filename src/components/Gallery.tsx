import { motion } from 'framer-motion';
import { Play } from 'lucide-react';
import './Gallery.css';

export function Gallery() {
    return (
        <section className="gallery section-padding">
            <div className="container">
                <div className="gallery-content">
                    <motion.div
                        className="gallery-text"
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <h2 className="heading-2">Experience the <span className="text-gradient">Fizz</span></h2>
                        <p className="subtitle" style={{ marginBottom: '2rem' }}>
                            Every bottle is crafted to perfection, delivering that crisp, refreshing feeling you know and love. Let the bubbles do the talking.
                        </p>
                        <button className="btn-secondary">
                            <Play size={20} className="icon-play" />
                            Watch the Magic
                        </button>
                    </motion.div>

                    <motion.div
                        className="gallery-image-wrapper"
                        initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
                        whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                        viewport={{ once: true }}
                        transition={{ type: "spring", stiffness: 100, damping: 20 }}
                    >
                        <img
                            src="/cola_bubbles_1773612559315.png"
                            alt="Coca Cola Bubbles"
                            className="gallery-image floating"
                        />
                        <div className="glow-effect"></div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
