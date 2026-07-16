import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Sun, Moon, Menu, X } from 'lucide-react';
import { useTheme } from '../../hooks/useTheme';

// Importing her actual logo!
import brandLogo from '../../assets/images/logo-landscape.png';

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);

  const navLinks =[
    { name: 'Home', path: '/' },
    { name: 'Projects', path: '/projects' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <div className="fixed top-8 left-0 w-full z-[100] px-4 md:px-0">
      <div className="mx-auto max-w-5xl relative">
        <motion.nav 
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="flex items-center justify-between rounded-full bg-white/80 dark:bg-[#1A1A1A]/90 backdrop-blur-xl px-6 md:px-10 py-5 text-black dark:text-white shadow-2xl border border-black/5 dark:border-white/5"
        >
          {/* HER BRAND LOGO */}
          <NavLink to="/" className="shrink-0 flex items-center">
            <img 
              src={brandLogo} 
              alt="Debbie Reigns Lens" 
              // Assuming the logo is BLACK. dark:invert makes it white in Dark Mode!
              // (If the logo is originally WHITE, change this class to: invert dark:invert-0)
              className="h-6 md:h-8 w-auto object-contain dark:invert transition-all duration-500" 
            />
          </NavLink>

          <ul className="hidden md:flex items-center gap-8 text-sm font-bold tracking-tight">
            {navLinks.map((link) => (
              <li key={link.name}>
                <NavLink
                  to={link.path}
                  className={({ isActive }) => `relative transition-colors ${isActive ? 'text-accent' : 'text-foreground/60 hover:text-foreground'}`}
                >
                  {({ isActive }) => (
                    <>
                      {link.name}
                      {isActive && <motion.div layoutId="nav-underline" className="absolute -bottom-1 left-0 w-full h-0.5 bg-accent" />}
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-4">
            <button onClick={toggleTheme} className="p-2 rounded-full bg-foreground/5 hover:bg-accent hover:text-white transition-all">
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button onClick={() => setIsOpen(!isOpen)} className="md:hidden p-2 text-accent">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </motion.nav>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 10 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute top-full left-0 w-full bg-white dark:bg-[#1A1A1A] rounded-[2rem] p-8 border border-black/5 dark:border-white/10 shadow-2xl md:hidden flex flex-col gap-6"
            >
              {navLinks.map((link) => (
                <NavLink key={link.name} to={link.path} onClick={() => setIsOpen(false)} className="text-2xl font-black text-foreground/40 hover:text-accent transition-colors">
                  {link.name}
                </NavLink>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}