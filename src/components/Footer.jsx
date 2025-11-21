import React from 'react'
import styles from '../styles/Footer.module.css'


export default function Footer() {
return (
<footer className={styles.footer} id="contact">
<div className={styles.inner}>
<div>
<strong>Your Name</strong>
<p>Designer & front-end engineer — crafting fast accessible experiences.</p>
</div>
<div className={styles.links}>
<a href="#">Email</a>
<a href="#">LinkedIn</a>
<a href="#">Github</a>
</div>
</div>
<div className={styles.copy}>© {new Date().getFullYear()} Your Name — Built with ❤️</div>
</footer>
)
}