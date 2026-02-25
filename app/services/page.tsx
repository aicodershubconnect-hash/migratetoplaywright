'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { services } from '@/lib/data';

const fadeUp  = { hidden:{opacity:0,y:28}, show:{opacity:1,y:0} };
const container = { hidden:{}, show:{ transition:{ staggerChildren:0.1 } } };
const COLORS   = ['#6c63ff','#00d4ff','#ff6b9d','#ffbe0b','#06ffa5','#ff8c42'];

const PROCESS_STEPS = [
  { icon:'fas fa-search',       title:'Discovery Call',        desc:'We understand your tech stack, current challenges, and goals in a free 30-min call.' },
  { icon:'fas fa-file-alt',     title:'Proposal & Scope',      desc:'Detailed proposal with timeline, deliverables, test case breakdown, and fixed pricing.' },
  { icon:'fas fa-code',         title:'Framework Development', desc:'Rapid, structured development with weekly demos — you see progress from day one.' },
  { icon:'fas fa-vial',         title:'Review & Handover',     desc:'Full code review, documentation, and a live demo session before final delivery.' },
  { icon:'fas fa-graduation-cap', title:'Team Training',       desc:'Hands-on training sessions so your QA team can confidently own the framework.' },
  { icon:'fas fa-headset',      title:'Ongoing Support',       desc:'Dedicated post-delivery support channel, bug fixes, and quarterly health checks.' },
];

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="page-hero">
        <div className="max-w-3xl mx-auto px-6">
          <motion.div initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.6 }}>
            <span className="section-tag mb-4">Services</span>
            <h1 className="text-4xl sm:text-6xl font-black mt-4 mb-5">
              Complete <span className="gradient-text">QA Solutions</span>
            </h1>
            <p className="text-qa-text2 text-base sm:text-lg leading-relaxed max-w-xl mx-auto">
              From a single framework build to a full QA department transformation — we have a service for every need.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Detail Cards */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col gap-16">
            {services.map((s, i) => (
              <motion.div
                key={s.id}
                id={s.id}
                initial={{ opacity:0, y:32 }} whileInView={{ opacity:1, y:0 }}
                viewport={{ once:true }} transition={{ duration:0.6 }}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-10 items-start ${i % 2 === 1 ? 'lg:[direction:rtl]' : ''}`}
              >
                {/* Left content */}
                <div className={i % 2 === 1 ? 'lg:[direction:ltr]' : ''}>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-xl"
                      style={{ background:`${COLORS[i]}22`, color:COLORS[i] }}>
                      <i className={s.icon}/>
                    </div>
                    {s.badge && (
                      <span className="text-xs font-bold px-3 py-1 rounded-full text-black"
                        style={{ background:'linear-gradient(135deg,#ffbe0b,#ff8c42)' }}>
                        {s.badge}
                      </span>
                    )}
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-black text-qa-text mb-4">{s.title}</h2>
                  <p className="text-qa-text2 leading-relaxed mb-6">{s.description}</p>
                  <Link href="/contact"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-white font-semibold text-sm transition-all hover:-translate-y-1"
                    style={{ background:'var(--grad-1)', boxShadow:'0 4px 16px rgba(108,99,255,0.4)' }}>
                    Get Started <i className="fas fa-arrow-right"/>
                  </Link>
                </div>

                {/* Feature list */}
                <div className={`glass-card rounded-3xl p-7 ${i % 2 === 1 ? 'lg:[direction:ltr]' : ''}`}>
                  <h3 className="text-sm font-bold text-qa-text2 uppercase tracking-wider mb-5">What&apos;s Included</h3>
                  <ul className="flex flex-col gap-3">
                    {s.features.map(f => (
                      <li key={f} className="flex items-center gap-3 text-sm text-qa-text2">
                        <i className="fas fa-check-circle text-xs flex-shrink-0" style={{ color:COLORS[i] }}/>
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-24" style={{ background:'linear-gradient(180deg,var(--bg) 0%,var(--bg-2) 50%,var(--bg) 100%)' }}>
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity:0, y:24 }} whileInView={{ opacity:1, y:0 }}
            viewport={{ once:true }} transition={{ duration:0.6 }}
            className="text-center mb-14"
          >
            <span className="section-tag mb-4">How It Works</span>
            <h2 className="text-4xl font-black mt-4">Our <span className="gradient-text">Process</span></h2>
          </motion.div>
          <motion.div
            variants={container} initial="hidden" whileInView="show"
            viewport={{ once:true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {PROCESS_STEPS.map((step, i) => (
              <motion.div key={step.title} variants={fadeUp}
                className="glass-card rounded-2xl p-6 relative overflow-hidden group transition-all duration-300 hover:-translate-y-2 hover:border-qa-primary/30"
              >
                <div className="text-4xl font-black mb-4 gradient-text opacity-20">{String(i+1).padStart(2,'0')}</div>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center text-base mb-4"
                  style={{ background:'rgba(108,99,255,0.15)', color:'var(--primary)' }}>
                  <i className={step.icon}/>
                </div>
                <h3 className="font-bold text-qa-text mb-2">{step.title}</h3>
                <p className="text-sm text-qa-text2 leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 text-center">
        <div className="max-w-2xl mx-auto px-6">
          <h2 className="text-3xl sm:text-4xl font-black mb-4">Ready to <span className="gradient-text">Begin</span>?</h2>
          <p className="text-qa-text2 leading-relaxed mb-8">Book a free 30-minute discovery call — no commitment required.</p>
          <Link href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-white font-bold transition-all hover:-translate-y-1"
            style={{ background:'var(--grad-1)', boxShadow:'0 6px 28px rgba(108,99,255,0.45)' }}>
            Book Free Call <i className="fas fa-phone"/>
          </Link>
        </div>
      </section>
    </>
  );
}
