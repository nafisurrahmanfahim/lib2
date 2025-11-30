import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import Projects from './components/Projects'
import Team from './components/Team'
import Footer from './components/Footer'
import About from './components/About'
import Buyers from './components/Buyesrs'
import Email from './components/Email'
import Contact from './components/Contact'

export default function App(){
  return (
    <div className="min-h-screen font-sans">
      <Navbar />
      <main className="space-y-24">
        <Hero />
        <About/>
        {/* <Services /> */}
        <Projects />
        {/* <Team /> */}
        <Buyers/>
        {/* <Email/> */}
        <Contact/>
      </main>
      <Footer />
    </div>
  )
}
