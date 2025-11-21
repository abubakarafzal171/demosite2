import React from 'react'
import { motion } from 'framer-motion'
import styles from '../styles/ProjectCard.module.css'


export default function ProjectCard({ project, index = 0 }) {
return (
<motion.article
className={styles.card}
initial={{ y: 12, opacity: 0 }}
whileInView={{ y: 0, opacity: 1 }}
viewport={{ once: true, amount: 0.2 }}
transition={{ delay: index * 0.12, duration: 0.6 }}
>
<div className={styles.header}>
<div className={styles.badge}>Case study</div>
<h3 className={styles.title}>{project.title}</h3>
</div>
<p className={styles.desc}>{project.desc}</p>
<div className={styles.tagRow}>
{project.tags.map((t) => (
<span key={t} className={styles.tag}>{t}</span>
))}
</div>
<a className={styles.link} href="#">View case</a>
</motion.article>
)
}