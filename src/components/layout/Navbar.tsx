import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS } from '../../config/navigation';
import { Button, Container, ShieldSparkLogo } from '../ui';

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const menuButtonRef = React.useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header className="sticky top-0 z-50 h-16 sm:h-[68px] border-b border-white/10 bg-black/92 backdrop-blur-md">
      <Container className="h-full flex items-center justify-between gap-8">
        {/* Zone 1: Brand logo (compact icon on mobile, full lockup on desktop) */}
        <Link
          to="/"
          className="inline-flex items-center rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F26522] focus-visible:ring-offset-2 focus-visible:ring-offset-black"
          aria-label="ShieldSpark Home"
        >
          <ShieldSparkLogo variant="responsive" />
        </Link>

        {/* Zone 2: Desktop Navigation Links */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-6">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `relative py-1.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F26522] rounded-sm ${
                  isActive
                    ? 'text-[#FF8A4C]'
                    : 'text-zinc-300 hover:text-[#FF8A4C]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>{item.label}</span>
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-[#F26522] to-[#FF8A4C] transition-opacity duration-150 ${
                      isActive ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: Primary Action & Mobile Hamburger */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="hidden lg:block">
            <Button to="/contact" variant="primary" size="sm">
              Join Community
            </Button>
          </div>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-menu"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-white/15 bg-[#111114] text-zinc-200 hover:text-[#FF8A4C] hover:border-[#F26522]/50 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F26522] cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </Container>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation-menu"
          className="lg:hidden border-b border-white/10 bg-[#0A0A0C]/98 backdrop-blur-lg shadow-2xl"
        >
          <Container className="py-4 flex flex-col gap-1">
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `min-h-[44px] px-3.5 py-2.5 rounded-lg text-sm font-medium flex items-center justify-between transition-colors duration-150 ${
                      isActive
                        ? 'bg-[#F26522]/15 text-[#FF8A4C] border border-[#F26522]/35'
                        : 'text-zinc-300 hover:bg-white/5 hover:text-white border border-transparent'
                    }`
                  }
                >
                  <span>{item.label}</span>
                </NavLink>
              ))}
            </nav>
            <div className="pt-3 mt-2 border-t border-white/10">
              <Button
                to="/contact"
                variant="primary"
                size="md"
                className="w-full"
                onClick={() => setMobileMenuOpen(false)}
              >
                Join Community
              </Button>
            </div>
          </Container>
        </div>
      )}
    </header>
  );
};
