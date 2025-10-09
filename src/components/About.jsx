import React from "react";
import { motion } from 'framer-motion';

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

export const About = () => {

    const toppings = [
    {
        title: "Classic Cheese",
        desc: "Crispy outside, gooey mozzarella inside. Simple cheesy perfection.",
        img: "/Cheese.png",
    },
    {
        title: "Smoked Beef",
        desc: "Smoky beef & melty cheese wrapped in golden crisp delight.",
        img: "/Beef.png",
    },
    {
        title: "Smoked Beef & Sausage",
        desc: "A bold mix of smoked beef and juicy sausage with extra cheese.",
        img: "/BeefSausage.png",
    },
    ];

  return (
    <motion.section id="about" className="about" initial={{opacity: 0}} whileInView={{opacity: 1}} viewport={{once: true}} transition={{duration: 0.6}}>
        <motion.h2 variants={FadeInUp} initial="initial" animate="animate" viewport={{once: true}}>
            About Us
        </motion.h2>

        <p className="intro">
            We started with a simple question: what if the <span style={{ fontWeight: 700 }}>most satisfying cheese pull</span> met <span style={{ fontWeight: 700 }}>the 
            crunchiest bite</span>? After countless batches, we perfected our <span className="cheese-text">pizza springroll</span>.
            <br/><br/> Choose your favorite from our <span className="cheese-text">3 signature flavors</span> below!
        </p>

        <div className="card-container">
            {toppings.map((item, index) => (
            <div className="topping-card" key={index}>
                <img src={item.img} alt={item.title} className="card-img" />
                <h3 className="item-title">{item.title}</h3>
                <p className="item-desc">{item.desc}</p>
            </div>
            ))}
        </div>
    </motion.section>
  );
};