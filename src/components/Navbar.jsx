import React from 'react'
import styles from '../styles/Navbar.module.css'
import { motion } from 'framer-motion'


const links = [
{ label: 'Home', href: '#' },
{ label: 'Projects', href: '#projects' },
{ label: 'About', href: '#about' },
{ label: 'Contact', href: '#contact' }
]


export default function Navbar() {
return (
<motion.header
initial={{ y: -30, opacity: 0 }}
animate={{ y: 0, opacity: 1 }}
transition={{ duration: 0.6 }}
className={styles.nav}
>
<div className={styles.brand}>YourName</div>
<nav className={styles.links}>
{links.map((l) => (
<a key={l.href} href={l.href} className={styles.link}>
{l.label}
</a>
))}
</nav>
<a className={styles.cta} href="#contact">Hire me</a>
</motion.header>
)
}