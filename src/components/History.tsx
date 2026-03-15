import { motion } from 'framer-motion';
import { Clock, Droplet, Star } from 'lucide-react';
import './History.css';

export function History() {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.3 } }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 50 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.8 } }
    };

    return (
        <section className="history section-padding">
            <div className="container">
                <motion.div
                    className="history-header"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.8 }}
                >
                    <h2 className="heading-2">The Legacy of <span className="text-gradient">Refreshment</span></h2>
                    <p className="subtitle">From a single pharmacy in Atlanta to the world's most recognized brand, the journey of Coca-Cola is a story of innovation, marketing brilliance, and undeniable taste.</p>
                </motion.div>

                <motion.div
                    className="history-grid"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.3 }}
                >
                    {[
                        {
                            icon: <Clock size={40} />,
                            title: "1886",
                            desc: "Dr. John Stith Pemberton served the first Coca-Cola at Jacobs' Pharmacy in Atlanta, Georgia. It was an instant hit."
                        },
                        {
                            icon: <Droplet size={40} />,
                            title: "The Contour",
                            desc: "The iconic contour bottle was designed in 1915 to be recognizable even in the dark or broken on the ground."
                        },
                        {
                            icon: <Star size={40} />,
                            title: "Pop Culture",
                            desc: "With iconic advertising campaigns like 'I'd Like to Buy the World a Coke', it became more than just a drink."
                        }
                    ].map((item, i) => (
                        <motion.div className="history-card glass" key={i} variants={itemVariants}>
                            <div className="card-icon">{item.icon}</div>
                            <h3>{item.title}</h3>
                            <p>{item.desc}</p>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
