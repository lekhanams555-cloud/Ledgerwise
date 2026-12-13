import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { PublicRoute } from '../types/finance';

interface PublicHeaderProps {
  currentRoute: PublicRoute;
  onNavigate: (route: PublicRoute) => void;
}

export function PublicHeader({ currentRoute, onNavigate }: PublicHeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLink = (route: PublicRoute, sectionId?: string) => {
    setMobileOpen(false);
    onNavigate(route);
    if (sectionId && route === 'landing') {
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 40);
    }
  };

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-6 py-4">
        {/* Zone 1: Single text element wordmark */}
        <button
          type="button"
          onClick={() => handleLink('landing')}
          className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
        >
          Ledgerwise
        </button>

        {/* Zone 2: 4 concise single-line nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
        >
          <button
            type="button"
            onClick={() => handleLink('landing')}
            className={`whitespace-nowrap shrink-0 transition-colors hover:text-slate-900 hover:underline underline-offset-4 ${
              currentRoute === 'landing' ? 'text-slate-900 underline underline-offset-4' : ''
            }`}
          >
            Overview
          </button>
          <button
            type="button"
            onClick={() => handleLink('landing', 'planner-capabilities')}
            className="whitespace-nowrap shrink-0 transition-colors hover:text-slate-900 hover:underline underline-offset-4"
          >
            Planner
          </button>
          <button
            type="button"
            onClick={() => handleLink('concepts')}
            className={`whitespace-nowrap shrink-0 transition-colors hover:text-slate-900 hover:underline underline-offset-4 ${
              currentRoute === 'concepts' ? 'text-slate-900 underline underline-offset-4' : ''
            }`}
          >
            Learn Concepts
          </button>
          <button
            type="button"
            onClick={() => handleLink('login')}
            className={`whitespace-nowrap shrink-0 transition-colors hover:text-slate-900 hover:underline underline-offset-4 ${
              currentRoute === 'login' ? 'text-slate-900 underline underline-offset-4' : ''
            }`}
          >
            Sign In
          </button>
        </nav>

        {/* Zone 3: 1 primary CTA */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleLink('register')}
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-teal-700 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-teal-800 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
          >
            Create Account
          </button>
          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex md:hidden items-center justify-center rounded-lg border border-slate-200 p-2 text-slate-700 hover:bg-slate-100 min-h-[40px] min-w-[40px]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-6 py-4 md:hidden">
          <div className="flex flex-col gap-3 text-sm font-medium text-slate-700">
            <button
              type="button"
              onClick={() => handleLink('landing')}
              className="py-2 text-left hover:text-slate-900"
            >
              Overview
            </button>
            <button
              type="button"
              onClick={() => handleLink('landing', 'planner-capabilities')}
              className="py-2 text-left hover:text-slate-900"
            >
              Planner
            </button>
            <button
              type="button"
              onClick={() => handleLink('concepts')}
              className="py-2 text-left hover:text-slate-900"
            >
              Learn Concepts
            </button>
            <button
              type="button"
              onClick={() => handleLink('login')}
              className="py-2 text-left hover:text-slate-900"
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => handleLink('register')}
              className="mt-1 inline-flex items-center justify-center rounded-lg bg-teal-700 px-4 py-2.5 text-sm font-medium text-white hover:bg-teal-800"
            >
              Create Account
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
