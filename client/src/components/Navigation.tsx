import React, { useState } from 'react';
import { Instagram, Menu, X } from 'lucide-react';
import { Link, useLocation } from 'wouter';

export function Navigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [location, navigate] = useLocation();

  const scrollToSection = (anchor: string) => {
    setIsMobileMenuOpen(false);
    const isHome = location === '/' || location === '';
    if (isHome) {
      const element = document.querySelector(anchor);
      if (element) element.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate('/');
      setTimeout(() => {
        const element = document.querySelector(anchor);
        if (element) element.scrollIntoView({ behavior: 'smooth' });
      }, 300);
    }
  };

  return (
    <header className="w-full font-sans fixed top-0 z-50 bg-white">
      {/* Franja Superior */}
      <div className="w-full bg-[#B5C7D3] py-2 text-center">
        <p className="text-[10px] md:text-xs font-bold tracking-widest text-[#1a1a1a]">
          BUSCAMOS MARCAS DISPUESTAS 
          <span className="ml-1 bg-[#A34343] text-white px-3 py-1 rounded-full italic inline-block">
            A EXPLOTAR SU POTENCIAL 
          </span>
        </p>
      </div>

      {/* Navegación Principal */}
      <nav className="flex items-center justify-between px-6 md:px-12 py-4 bg-white border-b border-gray-100">

        {/* Logo */}
        <div className="cursor-pointer" onClick={() => scrollToSection('#home')}>
          <img 
            src="/menta-logo.png" 
            alt="Menta - Pensamos distinto, creamos mejor." 
            className="h-12 md:h-14 w-auto object-contain"
          />
        </div>

        {/* Menú Desktop */}
        <ul className="hidden lg:flex items-center gap-8 text-[12px] font-bold text-[#2d2d2d] tracking-wider">
          <li onClick={() => scrollToSection('#home')} className="cursor-pointer hover:text-gray-500 transition-colors">HOME</li>
          <li onClick={() => scrollToSection('#planes')} className="cursor-pointer hover:text-gray-500 transition-colors">PLANES</li>
          <li onClick={() => scrollToSection('#servicios')} className="cursor-pointer hover:text-gray-500 transition-colors">SERVICIOS</li>
          <li onClick={() => scrollToSection('#nosotros')} className="cursor-pointer hover:text-gray-500 transition-colors">NOSOTROS</li>
          <li onClick={() => scrollToSection('#contacto')} className="cursor-pointer hover:text-[#A34343] transition-colors border-b-2 border-transparent hover:border-[#1a1a1a]">
            TRABAJEMOS JUNTOS
          </li>
          <li>
            <Link href="/blog" className="cursor-pointer hover:text-gray-500 transition-colors">BLOG</Link>
          </li>
        </ul>

        {/* Redes Sociales e Icono Mobile */}
        <div className="flex items-center gap-4">
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-black hover:opacity-70 transition-opacity">
            <Instagram size={24} strokeWidth={1.5} />
          </a>
          <button className="lg:hidden" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>

      {/* Menú Mobile */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white w-full py-4 px-6 border-b shadow-lg animate-in slide-in-from-top">
          <ul className="flex flex-col gap-4 text-sm font-bold tracking-widest text-[#2d2d2d]">
            <li onClick={() => scrollToSection('#home')}>HOME</li>
            <li onClick={() => scrollToSection('#planes')}>PLANES</li>
            <li onClick={() => scrollToSection('#servicios')}>SERVICIOS</li>
            <li onClick={() => scrollToSection('#nosotros')}>NOSOTROS</li>
            <li onClick={() => scrollToSection('#contacto')}>TRABAJEMOS JUNTOS</li>
            <li onClick={() => setIsMobileMenuOpen(false)}>
              <Link href="/blog">BLOG</Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
