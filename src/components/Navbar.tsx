import { useState, useEffect } from 'react';
import { motion, useScroll, useMotionValueEvent } from 'motion/react';

export function Navbar() {
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 50);
  });

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'Services', href: '#services' },
    { name: 'About', href: '#experience' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Reviews', href: '#reviews' },
  ];

  return (
    <motion.nav
      className={`fixed top-0 left-0 w-full z-50 transition-colors duration-500 ${
        isScrolled ? 'bg-cream/95 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <a href="#" className="font-serif text-2xl tracking-wider text-espresso">
          BOULEVARD
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`text-sm tracking-widest uppercase transition-colors duration-300 hover:text-terracotta ${
                isScrolled ? 'text-espresso' : 'text-espresso/90'
              }`}
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* CTA */}
        <button className="hidden md:block bg-espresso text-cream px-8 py-3 text-sm tracking-widest uppercase hover:bg-terracotta transition-colors duration-300">
          Book Appointment
        </button>

        {/* Mobile Toggle */}
        <button className="md:hidden flex flex-col gap-1.5 z-50">
          <span className="w-6 h-0.5 bg-espresso block"></span>
          <span className="w-6 h-0.5 bg-espresso block"></span>
        </button>
      </div>
    </motion.nav>
  );
}
