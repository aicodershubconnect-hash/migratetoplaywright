'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { whyUsReasons } from '@/lib/data';

const fadeUp    = { hidden:{opacity:0,y:28}, show:{opacity:1,y:0} };
const container = { hidden:{}, show:{ transition:{ staggerChildren:0.1 } } };

const TEAM = [
  {
    name: 'Aaqib Abbas',
    role: 'Lead Automation Architect',
    exp: '8+ Years',
    skills: ['Playwright', 'Cypress', 'TypeScript', 'CI/CD'],
    color: '#6c63ff',
  },
  {
    name: 'Senior QA Engineer',
    role: 'Mobile & Performance Lead',
    exp: '7+ Years',
    skills: ['Appium', 'WebdriverIO', 'k6', 'JMeter'],
    color: '#00d4ff',
  },
  {
    name: 'Framework Specialist',
    role: 'Selenium Migration Expert',
    exp: '7+ Years',
    skills: ['Selenium', 'Playwright', 'DevOps', 'Docker'],
    color: '#ff6b9d',
  },
];

const MILESTONES = [
  { year:'2017', event:'Founded with a mission to make automation accessible to every team.' },
  { year:'2019', event:'Delivered 50+ frameworks across fintech, e-commerce, and healthtech.' },
  { year:'2021', event:'Became early Playwright adopters — built 30+ PW frameworks in Year 1.' },
  { year:'2023', event:'Expanded to mobile automation and performance testing verticals.' },
  { year:'2025', event:'500+ QA engineers trained across 50+ companies nationwide.' },
  { year:'2026', event:'Launched the ₹50K complete framework offer — making world-class QA affordable.' },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="page-hero">
        <div className="max-w-3xl mx-auto px-6">
          <motion.div initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.6 }}>
            <span className="section-tag mb-4">About Us</span>
            <h1 className="text-4xl sm:text-6xl font-black mt-4 mb-5">
              We Are <span className="gradient-text">QA Elite</span>
            </h1>
            <p className="text-qa-text2 text-base sm:text-lg leading-relaxed max-w-xl mx-auto">
              A team of senior automation engineers on a mission to make world-class QA accessible, affordable, and transformative.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            <motion.div
              initial={{ opacity:0, x:-30 }} whileInView={{ opacity:1, x:0 }}
              viewport={{ once:true }} transition={{ duration:0.7 }}
            >
              <span className="section-tag mb-4">Our Story</span>
              <h2 className="text-3xl sm:text-4xl font-black mt-4 mb-6">
                Born From <span className="gradient-text">Frustration</span> With Broken QA
              </h2>
              <p className="text-qa-text2 leading-relaxed mb-4">
                We started QA Elite after watching talented development teams ship bugs to production — not because they lacked talent, but because their test automation was brittle, slow, or simply non-existent.
              </p>
              <p className="text-qa-text2 leading-relaxed mb-4">
                Our founding engineers had accumulated 7+ years each in enterprise QA — building frameworks for banks, e-commerce giants, and healthcare platforms. We saw the same problems everywhere: outdated Selenium frameworks, no CI/CD integration, no team knowledge transfer.
              </p>
              <p className="text-qa-text2 leading-relaxed">
                So we built QA Elite to solve exactly that — complete automation solutions at prices that actually make business sense, delivered by people who&apos;ve been in the trenches.
              </p>
            </motion.div>

            {/* Timeline */}
            <motion.div
              initial={{ opacity:0, x:30 }} whileInView={{ opacity:1, x:0 }}
              viewport={{ once:true }} transition={{ duration:0.7 }}
              className="flex flex-col gap-0"
            >
              {MILESTONES.map((m, i) => (
                <div key={m.year} className="flex gap-5 relative">
                  {/* Connector line */}
                  {i < MILESTONES.length - 1 && (
                    <div className="absolute left-[19px] top-10 bottom-0 w-px"
                      style={{ background:'var(--border)' }}/>
                  )}
                  <div className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center text-xs font-black border z-10"
                    style={{ background:'var(--bg-2)', borderColor:'rgba(108,99,255,0.4)', color:'var(--primary)' }}>
                    {m.year.slice(2)}
                  </div>
                  <div className="pb-8">
                    <div className="text-sm font-bold gradient-text mb-1">{m.year}</div>
                    <p className="text-sm text-qa-text2 leading-relaxed">{m.event}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24" style={{ background:'linear-gradient(180deg,var(--bg) 0%,var(--bg-2) 50%,var(--bg) 100%)' }}>
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity:0, y:24 }} whileInView={{ opacity:1, y:0 }}
            viewport={{ once:true }} transition={{ duration:0.6 }}
            className="text-center mb-14"
          >
            <span className="section-tag mb-4">Why Choose Us</span>
            <h2 className="text-4xl font-black mt-4">The <span className="gradient-text">QA Elite</span> Advantage</h2>
          </motion.div>
          <motion.div
            variants={container} initial="hidden" whileInView="show"
            viewport={{ once:true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {whyUsReasons.map(w => (
              <motion.div key={w.title} variants={fadeUp}
                whileHover={{ y:-5 }}
                className="glass-card rounded-2xl p-7 transition-all duration-300 hover:border-qa-primary/30"
              >
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-xl mb-5"
                  style={{ background:`${w.color}22`, color:w.color }}>
                  <i className={w.icon}/>
                </div>
                <h3 className="font-bold text-qa-text mb-2">{w.title}</h3>
                <p className="text-sm text-qa-text2 leading-relaxed">{w.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity:0, y:24 }} whileInView={{ opacity:1, y:0 }}
            viewport={{ once:true }} transition={{ duration:0.6 }}
            className="text-center mb-14"
          >
            <span className="section-tag mb-4">The Team</span>
            <h2 className="text-4xl font-black mt-4">Meet Your <span className="gradient-text">QA Experts</span></h2>
            <p className="text-qa-text2 mt-3 max-w-lg mx-auto text-sm">All professionals — 7+ years experience, no juniors on your project.</p>
          </motion.div>
          <motion.div
            variants={container} initial="hidden" whileInView="show"
            viewport={{ once:true }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-6"
          >
            {TEAM.map(member => (
              <motion.div key={member.name} variants={fadeUp}
                whileHover={{ y:-6 }}
                className="glass-card rounded-3xl p-8 text-center transition-all duration-300 hover:border-qa-primary/30"
              >
                {/* Avatar placeholder */}
                <div className="w-20 h-20 rounded-full mx-auto mb-5 flex items-center justify-center text-2xl font-black"
                  style={{ background:`${member.color}22`, color:member.color, border:`2px solid ${member.color}44` }}>
                  {member.name[0]}
                </div>
                <h3 className="font-black text-qa-text mb-1">{member.name}</h3>
                <p className="text-xs text-qa-text3 mb-2">{member.role}</p>
                <span className="text-xs font-bold px-3 py-1 rounded-full mb-4 inline-block"
                  style={{ background:`${member.color}20`, color:member.color }}>
                  {member.exp} Experience
                </span>
                <div className="flex flex-wrap gap-2 justify-center mt-3">
                  {member.skills.map(sk => (
                    <span key={sk} className="text-xs px-2.5 py-1 rounded-full text-qa-text2"
                      style={{ background:'rgba(255,255,255,0.06)', border:'1px solid rgba(255,255,255,0.08)' }}>
                      {sk}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 text-center" style={{ background:'linear-gradient(180deg,var(--bg) 0%,var(--bg-2) 100%)' }}>
        <div className="max-w-2xl mx-auto px-6">
          <h2 className="text-3xl sm:text-4xl font-black mb-4">Ready to Work <span className="gradient-text">Together</span>?</h2>
          <p className="text-qa-text2 leading-relaxed mb-8">Let&apos;s talk about your project. Free consultation, no commitment.</p>
          <Link href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-white font-bold transition-all hover:-translate-y-1"
            style={{ background:'var(--grad-1)', boxShadow:'0 6px 28px rgba(108,99,255,0.45)' }}>
            Get In Touch <i className="fas fa-arrow-right"/>
          </Link>
        </div>
      </section>
    </>
  );
}
