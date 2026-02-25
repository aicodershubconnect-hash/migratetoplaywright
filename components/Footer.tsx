'use client';

import Link from 'next/link';

const SERVICES_LINKS = [
  { href: '/services#playwright', label: 'Playwright Framework' },
  { href: '/services#migration',  label: 'Selenium Migration'   },
  { href: '/services#cicd',       label: 'CI/CD Setup'          },
  { href: '/services#mobile',     label: 'Mobile Automation'    },
  { href: '/services#performance',label: 'Performance Testing'  },
];

const COMPANY_LINKS = [
  { href: '/about',    label: 'About Us'   },
  { href: '/training', label: 'Training'   },
  { href: '/pricing',  label: 'Pricing'    },
  { href: '/contact',  label: 'Contact'    },
];

export default function Footer() {
  return (
    <footer className="border-t pt-20 pb-0" style={{ background: 'var(--bg-2)', borderColor: 'var(--border)' }}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-12">

          {/* Brand */}
          <div>
            <Link href="/" className="inline-flex items-center gap-3 mb-4">
              <svg width="26" height="26" viewBox="0 0 28 28" fill="none">
                <polygon points="14,2 26,8 26,20 14,26 2,20 2,8" stroke="url(#fg)" strokeWidth="2" fill="none"/>
                <polygon points="14,7 21,11 21,17 14,21 7,17 7,11" fill="url(#fg)" opacity="0.3"/>
                <circle cx="14" cy="14" r="3" fill="url(#fg)"/>
                <defs>
                  <linearGradient id="fg" x1="2" y1="2" x2="26" y2="26">
                    <stop offset="0%" stopColor="#6c63ff"/>
                    <stop offset="100%" stopColor="#00d4ff"/>
                  </linearGradient>
                </defs>
              </svg>
              <span className="text-xl font-black text-qa-text">QA<span className="text-qa-primary">Elite</span></span>
            </Link>
            <p className="text-sm text-qa-text2 leading-relaxed mb-5 max-w-[260px]">
              Professional automation testing services — frameworks that scale, migrations that work, and training that transforms teams.
            </p>
            <div className="flex gap-3">
              {[
                { icon: 'fab fa-linkedin-in',  href: '#', label: 'LinkedIn' },
                { icon: 'fab fa-github',        href: '#', label: 'GitHub'   },
                { icon: 'fab fa-twitter',       href: '#', label: 'Twitter'  },
                { icon: 'fab fa-youtube',       href: '#', label: 'YouTube'  },
              ].map(s => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="w-9 h-9 rounded-xl flex items-center justify-center text-sm text-qa-text2 border transition-all duration-300 hover:text-white hover:border-transparent hover:-translate-y-1"
                  style={{ borderColor: 'var(--border)', background: 'rgba(255,255,255,0.04)' }}
                  onMouseEnter={e => (e.currentTarget.style.background = 'var(--grad-1)')}
                  onMouseLeave={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.04)')}
                >
                  <i className={s.icon}/>
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-sm font-bold text-qa-text tracking-wide mb-4">Services</h4>
            <ul className="flex flex-col gap-2.5">
              {SERVICES_LINKS.map(l => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-qa-text3 hover:text-qa-primary transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-sm font-bold text-qa-text tracking-wide mb-4">Company</h4>
            <ul className="flex flex-col gap-2.5">
              {COMPANY_LINKS.map(l => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-qa-text3 hover:text-qa-primary transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-sm font-bold text-qa-text tracking-wide mb-3">Stay Updated</h4>
            <p className="text-sm text-qa-text3 leading-relaxed mb-4">
              Get automation tips, framework updates, and testing insights.
            </p>
            <div className="flex overflow-hidden rounded-xl border" style={{ borderColor: 'var(--border)' }}>
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 px-4 py-2.5 text-sm text-qa-text bg-white/[0.04] outline-none placeholder:text-qa-text3"
              />
              <button
                className="px-4 text-white text-sm transition-opacity hover:opacity-80"
                style={{ background: 'var(--grad-1)' }}
              >
                <i className="fas fa-arrow-right"/>
              </button>
            </div>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="border-t py-6 flex flex-col sm:flex-row items-center justify-between gap-3" style={{ borderColor: 'var(--border)' }}>
          <p className="text-xs text-qa-text3">© 2026 QA Elite. All rights reserved. Built with ❤️ for QA excellence.</p>
          <div className="flex gap-5">
            <a href="#" className="text-xs text-qa-text3 hover:text-qa-primary transition-colors">Privacy Policy</a>
            <a href="#" className="text-xs text-qa-text3 hover:text-qa-primary transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
