import { motion } from "framer-motion";

const FadeInUp = {
    initial: {opacity: 0, y: 20},
    animate: {opacity: 1, y: 0},
    transition: {duration: 0.6},
};

const staggerContainer = {
    animate: {
        transition: {
            staggerChildren: 0.1,
        },
    },
};

export const Hero = () => {
    return (
        <motion.section id="hero" className="landing" initial={{opacity: 0}} animate={{opacity: 1}} transition={{duration: 0.8, delay: 0.2}}>
            <div className="landing-container" variants={staggerContainer} initial="initial" animate="animate">
                <motion.div className="landing-content">
                    <div className="gradient-background" />
                    <motion.h1 className="main-title">
                        Mozza<span className="gradient-text">Rolla</span>
                    </motion.h1>
                    <motion.h2 className="subtitle">
                        Where Pizza Meets the Roll
                    </motion.h2>
                    <motion.p className="description">
                        Experience both worlds — where the <span style={{ fontWeight: 700 }}>cheesy goodness</span> of Italian pizza meets the <span style={{ fontWeight: 700 }}>crispy crunch</span> of Asian spring rolls. Each bite is a fusion of flavor and texture, made to surprise your taste buds and leave you craving the next roll.
                    </motion.p>

                    <motion.div className="my-buttons" variants={staggerContainer}>
                        <motion.a href="https://wa.me/6287780023121" target="_blank" className="primary-button" whileHover={{scale:1.05}} whileTap={{scale:0.95}}>
                            <i class="fa-brands fa-whatsapp"></i> Pre-order Now
                        </motion.a>
                        <motion.a href="https://www.instagram.com/mozza.rolla_/" className="secondary-button" whileHover={{scale:1.05}} whileTap={{scale:0.95}}>
                            <i class="fa-brands fa-instagram"></i> Follow Us
                        </motion.a>
                    </motion.div>
                </motion.div>
            
                <motion.div className="landing-image-container" initial={{opacity: 0, x: 50}} animate={{opacity: 1, x: 0}} transition={{duration: 0.8, delay: 0.4}}>
                    <motion.div className="floating">Crispy Outside, Melt Inside</motion.div>
                    <img src='/hero-img.jpg'></img>
                </motion.div>
            </div>
        </motion.section>
    );
};