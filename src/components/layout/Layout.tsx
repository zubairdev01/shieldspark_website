import React, { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Footer } from './Footer';
import { Navbar } from './Navbar';

export const Layout: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-black text-zinc-100 relative overflow-x-clip">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2.5 focus:rounded-lg focus:bg-[#F26522] focus:text-black focus:font-semibold focus:text-sm focus:shadow-lg"
      >
        Skip to main content
      </a>

      {/* Subtle atmospheric black & burnt-orange backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 cyber-grid-bg opacity-55"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -top-44 left-1/2 -translate-x-1/2 w-[720px] h-[420px] rounded-full bg-[#F26522]/12 blur-[130px]"
      />

      <Navbar />

      <main id="main-content" tabIndex={-1} className="relative z-10 flex-1 flex flex-col outline-none">
        <Outlet />
      </main>

      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  );
};
