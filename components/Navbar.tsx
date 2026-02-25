'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

const NAV_LINKS = [
  { href: '/',          label: 'Home'       },
  { href: '/services',  label: 'Services'   },
  { href: '/pricing',   label: 'Pricing'    },
  { href: '/about',     label: 'About'      },
  { href: '/training',  label: 'Training'   },
];

export default function Navbar() {
  const pathname   = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open,     setOpen]     = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [pathname]);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 flex items-center transition-all duration-300 ${
        scrolled ? 'bg-qa-bg/90 backdrop-blur-xl shadow-[0_1px_0_rgba(255,255,255,0.08)]' : ''
      }`}
      style={{ height: 'var(--nav-h)' }}
    >
      <div className="max-w-6xl mx-auto px-6 w-full flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none" className="group-hover:rotate-[30deg] transition-transform duration-300">
            <polygon points="14,2 26,8 26,20 14,26 2,20 2,8" stroke="url(#ng)" strokeWidth="2" fill="none"/>
            <polygon points="14,7 21,11 21,17 14,21 7,17 7,11" fill="url(#ng)" opacity="0.3"/>
            <circle cx="14" cy="14" r="3" fill="url(#ng)"/>
            <defs>
              <linearGradient id="ng" x1="2" y1="2" x2="26" y2="26">
                <stop offset="0%" stopColor="#6c63ff"/>
                <stop offset="100%" stopColor="#00d4ff"/>
              </linearGradient>
            </defs>
          </svg>
          <span className="text-2xl font-black tracking-tight text-qa-text">
            QA<span className="text-qa-primary">Elite</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <ul className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map(l => (
            <li key={l.href}>
              <Link
                href={l.href}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  pathname === l.href
                    ? 'text-qa-text bg-white/10'
                    : 'text-qa-text2 hover:text-qa-text hover:bg-white/[0.06]'
                }`}
              >
                {l.label}
              </Link>
            </li>
          ))}
          <li>
            <Link
              href="/contact"
              className="ml-3 inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm font-semibold text-white transition-all duration-300"
              style={{ background: 'var(--grad-1)', boxShadow: '0 4px 16px rgba(108,99,255,0.4)' }}
            >
              Get Started <i className="fas fa-arrow-right text-xs"/>
            </Link>
          </li>
        </ul>

        {/* Hamburger */}
        <button
          className="md:hidden flex flex-col gap-[5px] p-2"
          onClick={() => setOpen(v => !v)}
          aria-label="Toggle navigation"
        >
          <span className={`block w-6 h-0.5 bg-qa-text rounded transition-all duration-300 ${open ? 'translate-y-[7px] rotate-45' : ''}`}/>
          <span className={`block w-6 h-0.5 bg-qa-text rounded transition-all duration-300 ${open ? 'opacity-0' : ''}`}/>
          <span className={`block w-6 h-0.5 bg-qa-text rounded transition-all duration-300 ${open ? '-translate-y-[7px] -rotate-45' : ''}`}/>
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`nav-links-mobile absolute flex flex-col gap-1 md:hidden ${open ? 'open' : ''}`}
        style={{ top: 'var(--nav-h)' }}
      >
        {NAV_LINKS.map(l => (
          <Link
            key={l.href}
            href={l.href}
            className={`px-4 py-3 rounded-xl text-sm font-medium transition-all ${
              pathname === l.href ? 'text-qa-text bg-white/10' : 'text-qa-text2 hover:text-qa-text hover:bg-white/[0.06]'
            }`}
          >
            {l.label}
          </Link>
        ))}
        <Link
          href="/contact"
          className="mt-2 flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-white"
          style={{ background: 'var(--grad-1)' }}
        >
          Get Started <i className="fas fa-arrow-right text-xs"/>
        </Link>
      </div>
    </nav>
  );
}
