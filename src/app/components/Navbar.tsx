import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router';
import { Logo } from './Logo';
import { Button } from './ui/button';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  // Pages whose hero is dark — navbar text goes white until scrolled
  const darkHeroRoutes = ['/facereading'];
  const isDarkHero = darkHeroRoutes.includes(location.pathname) && !isScrolled;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Hypnotherapy', path: '/hypnosis' },
    { label: 'Reiki Healing', path: '/reiki' },
    { label: 'Face Reading', path: '/facereading' },
    { label: 'Spiritual Healing', path: '/spiritual' },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 overflow-visible bg-white/95 backdrop-blur-md shadow-sm shadow-[#2D6B68]/8"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 overflow-visible">
        <div className="flex items-center justify-between h-20 overflow-visible">
          {/* Logo — allowed to overflow the slim navbar */}
          <Link to="/" className="flex items-center group relative">
            <Logo size="large" />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-[#1A3A38] hover:text-[#2D6B68] transition-colors relative group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-[#2D6B68] to-[#C4897A] group-hover:w-full transition-all duration-300" />
              </Link>
            ))}
            <Button
              asChild
              className="bg-gradient-to-r from-[#2D6B68] to-[#7DB5B2] hover:shadow-lg hover:shadow-[#2D6B68]/30 transition-all"
            >
              <Link to="/contact">Contact Us</Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-[#2D6B68]"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white/98 backdrop-blur-md border-t border-[#2D6B68]/10"
          >
            <div className="px-4 py-6 space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block w-full text-left py-2 text-[#1A3A38] hover:text-[#2D6B68] transition-colors"
                >
                  {link.label}
                </Link>
              ))}
              <Button
                asChild
                className="w-full bg-gradient-to-r from-[#2D6B68] to-[#7DB5B2]"
              >
                <Link to="/contact" onClick={() => setIsMobileMenuOpen(false)}>Contact Us</Link>
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
