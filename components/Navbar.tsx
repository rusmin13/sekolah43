
import React, { useState } from 'react';

interface NavbarProps {
  isScrolled: boolean;
}

const Navbar: React.FC<NavbarProps> = ({ isScrolled }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Beranda', href: '#beranda' },
    { label: 'Akademik', href: '#akademik' },
    { label: 'Berita', href: '#berita' },
    { label: 'Testimoni', href: '#testimoni' },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'glass-effect shadow-md py-3' : 'bg-transparent py-5'}`}>
      <div className="container mx-auto px-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center">
            <i className="fas fa-graduation-cap text-white text-xl"></i>
          </div>
          <span className={`text-xl font-bold tracking-tight ${isScrolled ? 'text-indigo-900' : 'text-white md:text-indigo-900 lg:text-white'}`}>
            Sekolah<span className="text-indigo-500">Hebat</span>
          </span>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.label} 
              href={link.href} 
              className={`font-medium transition-colors hover:text-indigo-500 ${isScrolled ? 'text-gray-700' : 'text-white'}`}
            >
              {link.label}
            </a>
          ))}
          <button className="bg-indigo-600 text-white px-6 py-2 rounded-full font-semibold hover:bg-indigo-700 transition-all shadow-lg hover:shadow-indigo-200">
            Pendaftaran
          </button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-2xl focus:outline-none" 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <i className={`fas ${isMenuOpen ? 'fa-times' : 'fa-bars'} ${isScrolled ? 'text-gray-900' : 'text-white'}`}></i>
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden glass-effect absolute top-full left-0 w-full p-4 flex flex-col gap-4 shadow-xl">
          {navLinks.map((link) => (
            <a 
              key={link.label} 
              href={link.href} 
              className="text-gray-800 font-medium py-2 border-b border-gray-100"
              onClick={() => setIsMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <button className="bg-indigo-600 text-white px-6 py-3 rounded-xl font-semibold">
            Pendaftaran Online
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
