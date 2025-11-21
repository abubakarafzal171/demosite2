import React from 'react'
import styles from '../styles/Projects.module.css'
import ProjectCard from './ProjectCard'


const projects = [
{
id: 1,
title: 'FinTrack — Finance dashboard',
tags: ['React', 'D3', 'Vite'],
desc: 'An interactive dashboard with real-time charts, responsive layout, and data-driven animations.'
},
{
id: 2,
title: 'StudioSite — Agency site',
tags: ['Next.js', 'CMS', 'Animations'],
desc: 'Pixel-perfect marketing site with CMS-driven content and LCP-focused images.'
},
{
id: 3,
title: 'HabitFlow — Productivity app',
tags: ['React Native', 'Sync', 'Offline'],
desc: 'Cross-platform app with offline-first syncing, delightful onboarding flows.'
}
]


export default function Projects() {
return (
<section id="projects" className={styles.projects}>
<h2 className={styles.heading}>Selected projects</h2>
<p className={styles.lead}>Work that highlights craft, performance, and UX thinking.</p>


<div className={styles.grid}>
{projects.map((p, i) => (
<ProjectCard key={p.id} project={p} index={i} />
))}
</div>
</section>
)
}