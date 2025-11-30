import React from 'react'
import logo from '../assets/logo.png'
import { FaFacebook } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";


export default function Navbar() {
  return (
    <header className="py-6 bg-white/60 backdrop-blur-md sticky top-0 z-40">
      <div className="container mx-auto px-6 flex items-center justify-between">
        <div className="text-2xl font-display font-semibold text-tealDark">
          <img src={logo} alt="" />
        </div>
        <nav className="hidden md:flex gap-8 text-sm text-gray-600">
          <a className="hover:text-tealDark" href="#home">Home</a>
          <a className="hover:text-tealDark" href="#services">About Us</a>
          <a className="hover:text-tealDark" href="#projects">Projects</a>
          <a className="hover:text-tealDark" href="#team">Other Units</a>
          <a className="hover:text-tealDark" href="#contact">HR Compliance</a>
          <a className="hover:text-tealDark" href="#contact">Utility</a>
          <a className="hover:text-tealDark" href="#contact">LIB CSR</a>
        </nav>
        <div className="flex gap-4">
          <FaFacebook />
          <FaTwitter />
          <FaYoutube />
        </div>
      </div>
    </header>
  )
}
