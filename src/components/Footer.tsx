import { motion } from 'framer-motion';
import { Facebook, Twitter, Instagram, Youtube } from 'lucide-react';
import './Footer.css';

export function Footer() {
    return (
        <footer className="footer">
            <div className="container">
                <motion.div
                    className="footer-content"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <div className="footer-brand">
                        <h2 className="heading-2 text-gradient" style={{ marginBottom: '1rem', fontSize: '2.5rem' }}>Coca-Cola</h2>
                        <p className="subtitle" style={{ fontSize: '1rem' }}>Symphony of Taste.</p>
                    </div>

                    <div className="footer-links">
                        <div className="footer-column">
                            <h3>Explore</h3>
                            <ul>
                                <li><a href="#">Our Story</a></li>
                                <li><a href="#">Products</a></li>
                                <li><a href="#">Sustainability</a></li>
                            </ul>
                        </div>
                        <div className="footer-column">
                            <h3>Legal</h3>
                            <ul>
                                <li><a href="#">Privacy Policy</a></li>
                                <li><a href="#">Terms of Service</a></li>
                                <li><a href="#">Cookie Policy</a></li>
                            </ul>
                        </div>
                    </div>

                    <div className="footer-social">
                        <h3>Follow Us</h3>
                        <div className="social-icons">
                            <a href="#" className="social-icon"><Facebook size={24} /></a>
                            <a href="#" className="social-icon"><Twitter size={24} /></a>
                            <a href="#" className="social-icon"><Instagram size={24} /></a>
                            <a href="#" className="social-icon"><Youtube size={24} /></a>
                        </div>
                    </div>
                </motion.div>

                <div className="footer-bottom">
                    <p>&copy; {new Date().getFullYear()} Coca-Cola Fan Blog. Not officially affiliated with The Coca-Cola Company.</p>
                </div>
            </div>
        </footer>
    );
}
