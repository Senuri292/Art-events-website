import Image from 'next/image';
import React, { useState, useEffect } from "react";
import Link from "next/link";

{/* Navbar */}
const Navbar = () => {
    //const [current, setCurrent] = useState(0);
    const [showMenu, setShowMenu] = useState(false);
    const [isClient, setIsClient] = useState(false); 
    const [isMobile, setIsMobile] = useState(false);
  
   
    // Detect mobile screen
      useEffect(() => {
  // Detect client rendering
  setIsClient(true);
  
  // Detect mobile screen
  const handleResize = () => {
    setIsMobile(window.innerWidth <= 768);
  };

  handleResize(); // initial check
  window.addEventListener("resize", handleResize);

  return () => window.removeEventListener("resize", handleResize);
}, []);


  return (
    <nav>
      <div className="fixed top-0 left-0 right-0 z-50 absolute top-0 left-0 w-full px-6 md:px-20 py-6 flex justify-between items-center z-20">
          <Link href="/">
            <Image src="/logo.png" alt="logo" width={80} height={80} />
          </Link>
          <h2 className="text-cyan-800 text-xl font-bold justify-center"></h2>
          <div className="hidden md:flex space-x-20 text-white font-bold">
            <Link href="/">HOME</Link>
            <Link href="/about">ABOUT US</Link>
            <Link href="/gallery">GALLERY</Link>
            <Link href="/contact">CONTACT</Link>
          </div>
        </div>

          {/* Mobile Menu Button (top-right ☰ icon) */}
          {isClient && isMobile && !showMenu && (
          <button
            className="md:hidden text-cyan-500 text-2xl z-50 fixed top-6 right-6"
            onClick={() => setShowMenu(true)}
          >
            ☰
          </button>
        )}

          {/* Mobile Menu Overlay + Slide-in Menu */}
          {showMenu && (
            <>
              {/* Blur & Dimmed Background */}
              <div
                className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40"
                onClick={() => setShowMenu(false)}
              />

              {/* Slide-in Menu from Right */}
              <div className="fixed top-0 right-0 w-2/3 h-full bg-black/20 z-50 shadow-lg transition-transform duration-300 transform translate-x-0">
                {/* Close Button */}
                <button
                  className="absolute top-4 right-4 text-cyan-500 text-2xl"
                  onClick={() => setShowMenu(false)}
                >
                  ✕
                </button>

                {/* Menu Links */}
                <div className="flex flex-col items-end px-6 py-20 space-y-6 text-right text-cyan-500 font-bold text-lg">
                  <Link href="/">HOME</Link>
                  <Link href="/about">ABOUT US</Link>
                  <Link href="/gallery">GALLERY</Link>
                  <Link href="/contact">CONTACT</Link>
                </div>
              </div>
             </>
          )}  
    </nav>
  );
};

export default Navbar; 