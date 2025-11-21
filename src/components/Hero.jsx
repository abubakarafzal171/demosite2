import React from 'react'
import { motion } from 'framer-motion'
import styles from '../styles/Hero.module.css'


export default function Hero() {
return (
<section id="about" className={styles.hero}>
<div className={styles.content}>
<motion.h1
initial={{ x: -30, opacity: 0 }}
animate={{ x: 0, opacity: 1 }}
transition={{ duration: 0.6 }}
className={styles.title}
>
Hi — I'm <span className={styles.accent}>Your Name</span>
</motion.h1>


<motion.p
initial={{ x: -20, opacity: 0 }}
animate={{ x: 0, opacity: 1 }}
transition={{ delay: 0.15, duration: 0.6 }}
className={styles.subtitle}
>
I build modern, accessible, and delightful web experiences. Here's a curated
selection of my work.
</motion.p>


<motion.div
className={styles.actions}
initial={{ opacity: 0 }}
animate={{ opacity: 1 }}
transition={{ delay: 0.4 }}
>
<a className={styles.primary} href="#projects">See projects</a>
<a className={styles.secondary} href="#contact">Get in touch</a>
</motion.div>
</div>


<div className={styles.visual}>
<motion.div
className={styles.card}
initial={{ scale: 0.98, opacity: 0 }}
animate={{ scale: 1, opacity: 1 }}
transition={{ duration: 0.6 }}
>
{/* use an image or gradient placeholder */}
<div className={styles.imagePlaceholder} role="img" aria-label="project preview">
<svg viewBox="0 0 200 140" xmlns="http://www.w3.org/2000/svg" />
</div>
</motion.div>
</div>
</section>
)
}