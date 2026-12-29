import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Download, Menu, X } from 'lucide-react';
import { profile } from '../data/portfolio';

const navLinks = [
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'achievements', label: 'Background' },
  { id: 'skills', label: 'Skills' },
  { id: 'repositories', label: 'Repositories' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({ activeSection }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 280,
    damping: 36,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-250 ${
        scrolled || mobileOpen ? 'nav-header-scrolled' : 'bg-transparent border-b border-transparent'
      }`}
    >
      {/* Subtle hairline scroll progress bar */}
      <motion.div
        style={{ scaleX: smoothProgress, transformOrigin: '0% 50%' }}
        className="h-[2px] w-full bg-[#1b2a4a]/80"
      />

      <nav
        aria-label="Primary navigation"
        className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4"
      >
        {/* Wordmark */}
        <a
          href="#home"
          id="nav-brand"
          className="flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1b2a4a]/30 rounded-md"
        >
          <span className="w-8 h-8 rounded-lg bg-[#1b2a4a] text-white font-display font-bold text-xs tracking-tight flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-[1.03]">
            {profile.monogram}
          </span>
          <span className="font-display font-bold text-[15px] tracking-tight text-[#14171f] whitespace-nowrap">
            {profile.name}
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-1">
          {navLinks.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                id={`nav-link-${item.id}`}
                className={`relative px-3.5 py-2 text-[13.5px] font-medium transition-colors rounded-md ${
                  isActive
                    ? 'text-[#14171f]'
                    : 'text-[#5b6373] hover:text-[#14171f]'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="activeNavIndicator"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute inset-x-3.5 -bottom-0.5 h-[1.5px] bg-[#1b2a4a] rounded-full"
                  />
                )}
              </a>
            );
          })}
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2.5">
          <a
            href={profile.resumeUrl}
            download="Manav_Patel_Resume.pdf"
            id="nav-resume-btn"
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg btn-secondary text-[13px] font-medium whitespace-nowrap"
          >
            <Download size={14} strokeWidth={2} />
            Resume
          </a>

          <button
            type="button"
            id="nav-mobile-toggle"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded-lg border border-[#e4e2da] bg-white text-[#14171f] hover:bg-[#f3f2ed] transition-colors"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden overflow-hidden border-t border-[#e4e2da] bg-[#fafaf8]"
          >
            <div className="px-5 py-4 flex flex-col gap-1">
              {navLinks.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => setMobileOpen(false)}
                    className={`px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#1b2a4a] text-white'
                        : 'text-[#424957] hover:bg-[#f3f2ed] hover:text-[#14171f]'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
              <a
                href={profile.resumeUrl}
                download="Manav_Patel_Resume.pdf"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg btn-secondary text-sm font-medium"
              >
                <Download size={15} />
                Download Resume
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
