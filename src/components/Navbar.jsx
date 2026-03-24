import React, { useState } from 'react'
import TesteNest from '../assets/Navbar_img/TesteNest.png'
import Container from '../assets/Navbar_img/Container.png'
import lines from '../assets/Navbar_img/lines.png'

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav className="w-full px-4 md:px-10 py-4 ">
      
      {/* Top Bar */}
      <div className="flex items-center justify-between">
        
        {/* Logo */}
        <img src={TesteNest} alt="logo" className="h-10" />

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-8 font-bold">
          <li><a href="#">Home</a></li>
          <li><a href="#">About</a></li>
          <li><a href="#">Shop</a></li>
          <li><a href="#">Blog</a></li>
          <li><a href="#">Pages</a></li>
          <li><a href="#">Contact</a></li>
        </ul>

        {/* Right Section */}
        <div className="hidden md:flex items-center gap-4">
          <img src={Container} alt="cart" className="h-8" />
          <button className="px-4 py-2 rounded-lg bg-[#FFC222] text-white">
            Contact Us
          </button>
        </div>

        {/* Mobile Menu Button */}
        <img
          src={lines}
          alt="menu"
          className="h-8 md:hidden cursor-pointer"
          onClick={() => setMenuOpen(!menuOpen)}
        />
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="mt-4 flex flex-col gap-4 md:hidden font-semibold">
          <a href="#">Home</a>
          <a href="#">About</a>
          <a href="#">Shop</a>
          <a href="#">Blog</a>
          <a href="#">Pages</a>
          <a href="#">Contact</a>

          <div className="flex items-center gap-4 mt-2">
            <img src={Container} alt="cart" className="h-8" />
            <button className="px-4 py-2 rounded-lg bg-[#FFC222] text-white">
              Contact Us
            </button>
          </div>
        </div>
      )}
    </nav>
  )
}

export default Navbar