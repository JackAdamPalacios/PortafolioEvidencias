import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Indice from './components/Indice'
import Introduccion from './components/Introduccion'
import Objetivos from './components/Objetivos'
import Evidencias from './components/Evidencias'
import ReflexionFinal from './components/ReflexionFinal'
import Conclusion from './components/Conclusion'
import Anexos from './components/Anexos'
import Footer from './components/Footer'
import BackToTop from './components/BackToTop'
import './App.css'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Indice />
        <Introduccion />
        <Objetivos />
        <Evidencias />
        <ReflexionFinal />
        <Conclusion />
        <Anexos />
      </main>
      <Footer />
      <BackToTop />
    </>
  )
}
