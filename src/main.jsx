import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './styles/App.module.css' // global-ish resets are inside


createRoot(document.getElementById('root')).render(<App />)