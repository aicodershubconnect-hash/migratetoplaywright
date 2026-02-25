'use client';

import Link from 'next/link';
import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { services, whyUsReasons, techStack, stats } from '@/lib/data';

/* Lazy-load canvas components (browser-only) */
const ParticleCanvas   = dynamic(() => import('@/components/ParticleCanvas'),   { ssr: false });
const TestingAnimation = dynamic(() => import('@/components/TestingAnimation'), { ssr: false });

/* ── Framer variants ── */
const fadeUp   = { hidden: { opacity: 0, y: 28 }, show: { opacity: 1, y: 0 } };
const fadeDown = { hidden: { opacity: 0, y: -20 }, show: { opacity: 1, y: 0 } };
const zoomIn   = { hidden: { opacity: 0, scale: 0.88 }, show: { opacity: 1, scale: 1 } };
const container = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } };

/* ── Typing hook ── */
function useTyping(words: string[], startDelay = 1600) {
  const [text, setText] = useState(words[0]);
  useEffect(() => {
    let wordIdx = 0, charIdx = words[0].length, isDeleting = false;
    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      const cur = words[wordIdx];
      if (isDeleting) { charIdx--; } else { charIdx++; }
      setText(cur.slice(0, charIdx));
      let delay = isDeleting ? 55 : 85;
      if (!isDeleting && charIdx === cur.length) { delay = 2200; isDeleting = true; }
      else if (isDeleting && charIdx === 0) {
        isDeleting = false;
        wordIdx = (wordIdx + 1) % words.length;
        delay = 400;
      }
      timer = setTimeout(tick, delay);
    };
    const start = setTimeout(tick, startDelay);
    return () => { clearTimeout(start); clearTimeout(timer); };
  }, []); // eslint-disable-line
  return text;
}

/* ── Animated counter ── */
function Counter({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      if (!entries[0].isIntersecting) return;
      observer.disconnect();
      let start = 0;
      const step = target / 80;
      const timer = setInterval(() => {
        start += step;
        if (start >= target) { setCount(target); clearInterval(timer); }
        else setCount(Math.floor(start));
      }, 20);
    }, { threshold: 0.4 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);
  return <span ref={ref} className="stat-counter">{count}{suffix}</span>;
}

const TYPING_WORDS = ['Automation Testing', 'QA Frameworks', 'CI/CD Pipelines', 'Mobile Testing', 'Performance Testing'];

const SERVICE_ICONS_COLOR = ['#6c63ff','#00d4ff','#ff6b9d','#ffbe0b','#06ffa5','#ff8c42'];

export default function Home() {
  const typed = useTyping(TYPING_WORDS);

  return (
    <>
      {/* ══ HERO ══ */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden"
        style={{ paddingTop: 'calc(var(--nav-h) + 2rem)', paddingBottom: '5rem' }}>

        {/* Animated glows */}
        <div className="absolute rounded-full pointer-events-none animate-glow-float1"
          style={{ width:600, height:600, top:-100, left:-150,
            background:'radial-gradient(circle, rgba(108,99,255,0.16) 0%, transparent 70%)',
            filter:'blur(80px)', zIndex:0 }}/>
        <div className="absolute rounded-full pointer-events-none animate-glow-float2"
          style={{ width:500, height:500, bottom:-80, right:-100,
            background:'radial-gradient(circle, rgba(0,212,255,0.13) 0%, transparent 70%)',
            filter:'blur(80px)', zIndex:0 }}/>

        {/* Particle layer (z-0) */}
        <ParticleCanvas />
        {/* Testing animation layer (z-1) */}
        <TestingAnimation />

        {/* Hero content (z-10) */}
        <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
          <motion.div
            variants={fadeDown} initial="hidden" animate="show"
            transition={{ duration: 0.6, delay: 0.1 }}
            className="inline-flex items-center gap-3 px-5 py-2 rounded-full text-sm font-medium text-qa-text2 mb-8"
            style={{ background:'rgba(108,99,255,0.1)', border:'1px solid rgba(108,99,255,0.3)', backdropFilter:'blur(8px)' }}
          >
            <span className="w-2 h-2 rounded-full bg-qa-secondary animate-pulse-dot"/>
            🚀 &nbsp;Professional Automation Testing
          </motion.div>

          <motion.h1
            variants={fadeUp} initial="hidden" animate="show"
            transition={{ duration: 0.7, delay: 0.2 }}
            className="font-black leading-[1.07] tracking-tight mb-6"
            style={{ fontSize:'clamp(2.8rem,7vw,5.5rem)' }}
          >
            <span className="block text-qa-text">World-Class</span>
            <span className="gradient-text-3 block py-1" style={{ minHeight:'1.15em' }}>
              {typed}<span className="term-cursor"/>
            </span>
            <span className="block text-qa-text">Frameworks</span>
          </motion.h1>

          <motion.p
            variants={fadeUp} initial="hidden" animate="show"
            transition={{ duration: 0.7, delay: 0.32 }}
            className="text-qa-text2 leading-relaxed mb-10 mx-auto"
            style={{ fontSize:'clamp(1rem,2vw,1.18rem)', maxWidth:680 }}
          >
            From Selenium migration to cutting-edge <strong className="text-qa-text">Playwright + TypeScript</strong> frameworks,
            CI/CD pipelines, mobile automation with Appium, and performance testing with JMeter &amp; k6 —
            complete QA solutions at unbeatable prices.
          </motion.p>

          <motion.div
            variants={fadeUp} initial="hidden" animate="show"
            transition={{ duration: 0.6, delay: 0.44 }}
            className="flex flex-wrap items-center justify-center gap-4 mb-14"
          >
            <Link href="/pricing"
              className="btn-glow inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold text-white transition-all duration-300 hover:-translate-y-1"
              style={{ background:'var(--grad-1)', boxShadow:'0 4px 24px rgba(108,99,255,0.45)' }}>
              Complete Framework at ₹50K <i className="fas fa-arrow-right text-sm"/>
            </Link>
            <Link href="/services"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold text-qa-text transition-all duration-300 hover:-translate-y-1 hover:border-qa-primary"
              style={{ background:'rgba(255,255,255,0.06)', border:'1px solid rgba(255,255,255,0.1)', backdropFilter:'blur(8px)' }}>
              Explore Services <i className="fas fa-chevron-down text-xs"/>
            </Link>
          </motion.div>

          {/* Stats bar */}
          <motion.div
            variants={fadeUp} initial="hidden" animate="show"
            transition={{ duration: 0.6, delay: 0.56 }}
            className="flex flex-wrap justify-center gap-0 rounded-2xl p-6 mx-auto"
            style={{ background:'rgba(255,255,255,0.04)', border:'1px solid rgba(255,255,255,0.08)',
              backdropFilter:'blur(12px)', maxWidth:700 }}
          >
            {[
              { num:'7+',   label:'Years Experience' },
              { num:'150+', label:'Projects Delivered' },
              { num:'500+', label:'QAs Trained' },
              { num:'98%',  label:'Satisfaction' },
            ].map((s, i, arr) => (
              <div key={s.label} className="flex items-center">
                <div className="flex flex-col items-center px-6 sm:px-8">
                  <span className="gradient-text font-black" style={{ fontSize:'1.9rem', lineHeight:1 }}>{s.num}</span>
                  <span className="text-qa-text3 text-xs font-medium mt-1 tracking-wide">{s.label}</span>
                </div>
                {i < arr.length - 1 && (
                  <div className="w-px h-10 hidden sm:block" style={{ background:'rgba(255,255,255,0.08)' }}/>
                )}
              </div>
            ))}
          </motion.div>
        </div>

        {/* Scroll hint */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-qa-text3 z-10" style={{ fontSize:'0.72rem', letterSpacing:'0.06em' }}>
          <div className="scroll-mouse"><div className="scroll-wheel"/></div>
          <span>Scroll to explore</span>
        </div>
      </section>

      {/* ══ TICKER ══ */}
      <div className="overflow-hidden border-y py-3"
        style={{ borderColor:'var(--border)',
          background:'linear-gradient(90deg,transparent,rgba(108,99,255,0.07) 20%,rgba(108,99,255,0.07) 80%,transparent)',
          maskImage:'linear-gradient(90deg,transparent 0%,black 8%,black 92%,transparent 100%)' }}>
        <div className="ticker-track text-sm font-medium text-qa-text2 tracking-wider">
          {['Playwright','Cypress','TypeScript','Selenium Migration','CI/CD','Appium',
            'WebdriverIO','JMeter','k6','GitHub Actions','Jenkins','Docker','Allure',
            'Playwright','Cypress','TypeScript','Selenium Migration','CI/CD','Appium',
            'WebdriverIO','JMeter','k6','GitHub Actions','Jenkins','Docker','Allure'].map((item, i) => (
            <span key={i} className={item === 'Playwright' || item === 'Cypress' ? 'text-qa-primary' : ''}>
              {item}{i % 13 < 12 ? <span className="mx-3 text-qa-primary text-xs">✦</span> : null}
            </span>
          ))}
        </div>
      </div>

      {/* ══ SERVICES OVERVIEW ══ */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity:0, y:24 }} whileInView={{ opacity:1, y:0 }}
            viewport={{ once:true }} transition={{ duration:0.6 }}
            className="text-center mb-14"
          >
            <span className="section-tag mb-4">What We Do</span>
            <h2 className="text-4xl sm:text-5xl font-black mt-4 mb-4">
              Complete <span className="gradient-text">QA Solutions</span>
            </h2>
            <p className="text-qa-text2 max-w-xl mx-auto text-base leading-relaxed">
              End-to-end automation testing services tailored for modern software teams
            </p>
          </motion.div>

          <motion.div
            variants={container} initial="hidden" whileInView="show"
            viewport={{ once:true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {services.map((s, i) => (
              <motion.div key={s.id} variants={fadeUp}
                whileHover={{ y:-8, boxShadow:'0 20px 60px rgba(108,99,255,0.15)' }}
                className="group relative glass-card rounded-3xl p-7 cursor-default flex flex-col transition-all duration-300 hover:border-qa-primary/40"
              >
                {/* top gradient accent on hover */}
                <div className="absolute top-0 inset-x-0 h-0.5 rounded-t-3xl opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{ background:'var(--grad-1)' }}/>

                <div className="flex items-start justify-between mb-5">
                  <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-xl"
                    style={{ background:`${SERVICE_ICONS_COLOR[i]}22`, color:SERVICE_ICONS_COLOR[i] }}>
                    <i className={s.icon}/>
                  </div>
                  {s.badge && (
                    <span className="text-xs font-bold px-3 py-1 rounded-full text-black"
                      style={{ background:'linear-gradient(135deg,#ffbe0b,#ff8c42)' }}>
                      {s.badge}
                    </span>
                  )}
                </div>
                <h3 className="text-base font-bold text-qa-text mb-2 leading-snug">{s.title}</h3>
                <p className="text-sm text-qa-text2 leading-relaxed mb-5 flex-1">{s.short}</p>
                <Link href={`/services#${s.id}`}
                  className="inline-flex items-center gap-2 text-sm font-semibold transition-all duration-200 group-hover:gap-3"
                  style={{ color: SERVICE_ICONS_COLOR[i] }}>
                  Learn More <i className="fas fa-arrow-right text-xs"/>
                </Link>
              </motion.div>
            ))}
          </motion.div>

          <div className="text-center mt-10">
            <Link href="/services"
              className="inline-flex items-center gap-2 px-7 py-3 rounded-full text-sm font-semibold text-qa-text transition-all hover:-translate-y-1"
              style={{ background:'rgba(255,255,255,0.06)', border:'1px solid rgba(255,255,255,0.1)' }}>
              View All Services <i className="fas fa-arrow-right"/>
            </Link>
          </div>
        </div>
      </section>

      {/* ══ STATS ══ */}
      <section className="py-20" style={{ background:'linear-gradient(180deg,var(--bg) 0%,var(--bg-2) 50%,var(--bg) 100%)' }}>
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            variants={container} initial="hidden" whileInView="show"
            viewport={{ once:true }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-5"
          >
            {stats.map(s => (
              <motion.div key={s.label} variants={zoomIn}
                whileHover={{ y:-5 }}
                className="glass-card rounded-2xl p-8 text-center relative overflow-hidden group transition-all duration-300"
              >
                <div className="absolute bottom-0 left-0 right-0 h-0.5 rounded-b-2xl scale-x-0 group-hover:scale-x-100 transition-transform"
                  style={{ background:'var(--grad-1)' }}/>
                <div className="w-11 h-11 rounded-xl flex items-center justify-center text-lg mx-auto mb-4"
                  style={{ background:'rgba(108,99,255,0.15)', color:'var(--primary)' }}>
                  <i className={s.icon}/>
                </div>
                <div className="flex items-baseline justify-center gap-0.5 mb-2">
                  <Counter target={s.num} suffix={s.suffix}/>
                </div>
                <div className="text-xs text-qa-text3 font-medium">{s.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ══ WHY US TEASER ══ */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity:0, y:24 }} whileInView={{ opacity:1, y:0 }}
            viewport={{ once:true }} transition={{ duration:0.6 }}
            className="text-center mb-14"
          >
            <span className="section-tag mb-4">Why Choose Us</span>
            <h2 className="text-4xl sm:text-5xl font-black mt-4 mb-4">
              The <span className="gradient-text">QA Elite</span> Advantage
            </h2>
            <p className="text-qa-text2 max-w-xl mx-auto text-base leading-relaxed">
              We don&apos;t just write tests — we engineer quality into your software DNA
            </p>
          </motion.div>

          <motion.div
            variants={container} initial="hidden" whileInView="show"
            viewport={{ once:true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {whyUsReasons.map((w, i) => (
              <motion.div key={w.title} variants={fadeUp}
                whileHover={{ y:-5, borderColor:'rgba(108,99,255,0.35)' }}
                className="glass-card rounded-2xl p-7 transition-all duration-300"
              >
                <div className="w-13 h-13 w-12 h-12 rounded-2xl flex items-center justify-center text-xl mb-5"
                  style={{ background:`${w.color}22`, color:w.color }}>
                  <i className={w.icon}/>
                </div>
                <h3 className="text-base font-bold text-qa-text mb-2">{w.title}</h3>
                <p className="text-sm text-qa-text2 leading-relaxed">{w.desc}</p>
              </motion.div>
            ))}
          </motion.div>

          <div className="text-center mt-10">
            <Link href="/about"
              className="inline-flex items-center gap-2 px-7 py-3 rounded-full text-sm font-semibold text-white"
              style={{ background:'var(--grad-1)', boxShadow:'0 4px 20px rgba(108,99,255,0.4)' }}>
              More About Us <i className="fas fa-arrow-right"/>
            </Link>
          </div>
        </div>
      </section>

      {/* ══ TECH STACK ══ */}
      <section className="py-24" style={{ background:'linear-gradient(180deg,var(--bg) 0%,var(--bg-2) 50%,var(--bg) 100%)' }}>
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity:0, y:24 }} whileInView={{ opacity:1, y:0 }}
            viewport={{ once:true }} transition={{ duration:0.6 }}
            className="text-center mb-14"
          >
            <span className="section-tag mb-4">Technologies</span>
            <h2 className="text-4xl sm:text-5xl font-black mt-4">Our <span className="gradient-text">Tech Arsenal</span></h2>
          </motion.div>
          <motion.div
            variants={container} initial="hidden" whileInView="show"
            viewport={{ once:true }}
            className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-4"
          >
            {techStack.map(t => (
              <motion.div key={t.name} variants={zoomIn}
                whileHover={{ y:-5, borderColor:'rgba(108,99,255,0.4)', boxShadow:'0 12px 30px rgba(108,99,255,0.1)' }}
                className="glass-card rounded-2xl p-4 flex flex-col items-center gap-2 transition-all duration-300 cursor-default"
              >
                <div className="w-12 h-12 rounded-xl flex items-center justify-center font-black text-sm"
                  style={{ background:`${t.color}22`, color:t.color }}>
                  {t.icon ? <i className={t.icon} style={{ fontSize:'1.2rem' }}/> : t.abbr}
                </div>
                <span className="text-xs font-bold text-qa-text text-center">{t.name}</span>
                <span className="text-[10px] text-qa-text3 text-center">{t.tag}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ══ PRICING TEASER ══ */}
      <section className="py-24">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity:0, y:24 }} whileInView={{ opacity:1, y:0 }}
            viewport={{ once:true }} transition={{ duration:0.6 }}
          >
            <span className="section-tag mb-4">Pricing</span>
            <h2 className="text-4xl sm:text-5xl font-black mt-4 mb-6">
              Complete Framework at <span className="gradient-text">₹50,000</span>
            </h2>
            <p className="text-qa-text2 leading-relaxed mb-8 text-base">
              100 test cases · Full Playwright TS Framework · CI/CD Pipeline · Custom Utilities · Team Training · 3 Months Support. No hidden fees. Ever.
            </p>
            <Link href="/pricing"
              className="inline-flex items-center gap-3 px-8 py-4 rounded-full text-white font-bold text-lg transition-all hover:-translate-y-1"
              style={{ background:'var(--grad-1)', boxShadow:'0 6px 30px rgba(108,99,255,0.5)' }}>
              View All Plans <i className="fas fa-arrow-right"/>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ══ CTA BANNER ══ */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none"
          style={{ background:'linear-gradient(135deg, rgba(108,99,255,0.12) 0%, rgba(0,212,255,0.08) 100%)' }}/>
        <div className="absolute inset-0 pointer-events-none border-y" style={{ borderColor:'rgba(108,99,255,0.2)' }}/>
        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity:0, y:24 }} whileInView={{ opacity:1, y:0 }}
            viewport={{ once:true }} transition={{ duration:0.6 }}
          >
            <h2 className="text-3xl sm:text-5xl font-black mb-4">
              Ready to <span className="gradient-text">Transform</span> Your QA?
            </h2>
            <p className="text-qa-text2 text-base leading-relaxed mb-8 max-w-xl mx-auto">
              Get a free consultation call with our experts. We&apos;ll assess your current setup and propose the best strategy.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-white font-semibold transition-all hover:-translate-y-1"
                style={{ background:'var(--grad-1)', boxShadow:'0 4px 20px rgba(108,99,255,0.4)' }}>
                Book Free Consultation <i className="fas fa-calendar-check"/>
              </Link>
              <Link href="/training"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-qa-text font-semibold transition-all hover:-translate-y-1"
                style={{ background:'rgba(255,255,255,0.06)', border:'1px solid rgba(255,255,255,0.1)' }}>
                Explore Training <i className="fas fa-graduation-cap"/>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
