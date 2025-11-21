import React from 'react'
import { motion } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Projects from './components/Projects'
import Footer from './components/Footer'
import styles from './styles/App.module.css'


export default function App() {
return (
<div className={styles.app}>
<Navbar />
<main className={styles.main}>
<Hero />
<Projects />
</main>
<Footer />
{/* subtle floating gradient blobs for depth */}
<motion.div
aria-hidden
className={styles.blob1}
animate={{ y: [0, -10, 0] }}
transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
/>
<motion.div
aria-hidden
className={styles.blob2}
animate={{ y: [0, 8, 0] }}
transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
/>
</div>
)
}