'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { trainingModules } from '@/lib/data';

const fadeUp    = { hidden:{opacity:0,y:28}, show:{opacity:1,y:0} };
const container = { hidden:{}, show:{ transition:{ staggerChildren:0.1 } } };

const HIGHLIGHTS = [
  { icon:'fas fa-video',       color:'#6c63ff', title:'Live Sessions',      desc:'Interactive live training with screen sharing and real-time Q&A.' },
  { icon:'fas fa-book-open',   color:'#00d4ff', title:'Full Documentation', desc:'Written guides, cheat sheets, and annotated framework code.' },
  { icon:'fas fa-film',        color:'#ff6b9d', title:'Session Recordings',  desc:'All sessions recorded — re-watch anytime, forever.' },
  { icon:'fas fa-tasks',       color:'#ffbe0b', title:'Hands-on Labs',       desc:'Real exercises on actual Playwright frameworks, not toy demos.' },
  { icon:'fas fa-users',       color:'#06ffa5', title:'Team-Sized Batches',  desc:'Small group sessions (max 10) so every person gets attention.' },
  { icon:'fas fa-certificate', color:'#ff8c42', title:'Completion Certificate', desc:'Official QA Elite certificate on successful module completion.' },
];

const CODE_LINES = [
  { cls:'ck', txt:"import " },
  { cls:'cb', txt:"{ test, expect }" },
  { cls:'ck', txt:" from " },
  { cls:'cs', txt:"'@playwright/test'" },
  { cls:'cp', txt:";" },
  { txt:'' },
  { cls:'cc', txt:"// Page Object" },
  { txt:'' },
  { cls:'ck', txt:"test" },
  { cls:'cb', txt:"(" },
  { cls:'cs', txt:"'login flow'" },
  { cls:'cp', txt:", async (" },
  { cls:'cb', txt:"{ page }" },
  { cls:'cp', txt:") => {" },
  { cls:'i1 cp', txt:"  const loginPage = " },
  { cls:'i1', txt:" new " },
  { cls:'cn', txt:"LoginPage" },
  { cls:'cp', txt:"(page);" },
  { txt:'' },
  { cls:'i1 cc', txt:"  // Navigate & fill" },
  { cls:'i1', txt:"  await loginPage." },
  { cls:'cn', txt:"goto" },
  { cls:'cp', txt:"();" },
  { cls:'i1', txt:"  await loginPage." },
  { cls:'cn', txt:"login" },
  { cls:'cp', txt:"(" },
  { cls:'cs', txt:"'user@test.com'" },
  { cls:'cp', txt:", " },
  { cls:'cs', txt:"'password'" },
  { cls:'cp', txt:");" },
  { txt:'' },
  { cls:'i1 cc', txt:"  // Assert" },
  { cls:'i1', txt:"  await " },
  { cls:'cn', txt:"expect" },
  { cls:'cp', txt:"(page).toHaveURL(" },
  { cls:'cs', txt:"'/dashboard'" },
  { cls:'cp', txt:");" },
  { cls:'cp', txt:"});" },
];

export default function TrainingPage() {
  return (
    <>
      {/* Hero */}
      <section className="page-hero">
        <div className="max-w-3xl mx-auto px-6">
          <motion.div initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.6 }}>
            <span className="section-tag mb-4">Training Program</span>
            <h1 className="text-4xl sm:text-6xl font-black mt-4 mb-5">
              Empower Your <span className="gradient-text">QA Team</span>
            </h1>
            <p className="text-qa-text2 text-base sm:text-lg leading-relaxed max-w-xl mx-auto">
              Hands-on, practical training that transforms manual testers into confident automation engineers.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content: Modules + Terminal */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-start">

            {/* Modules */}
            <motion.div
              initial={{ opacity:0, x:-30 }} whileInView={{ opacity:1, x:0 }}
              viewport={{ once:true }} transition={{ duration:0.7 }}
            >
              <span className="section-tag mb-4">Curriculum</span>
              <h2 className="text-3xl sm:text-4xl font-black mt-4 mb-6">
                5 Comprehensive <span className="gradient-text">Modules</span>
              </h2>
              <p className="text-qa-text2 leading-relaxed mb-8">
                Each module is self-contained with theory, demo, and hands-on labs. Progress at your team&apos;s pace.
              </p>

              <div className="flex flex-col gap-4">
                {trainingModules.map((m, i) => (
                  <motion.div
                    key={m.num}
                    initial={{ opacity:0, x:-20 }} whileInView={{ opacity:1, x:0 }}
                    viewport={{ once:true }} transition={{ duration:0.4, delay: i * 0.08 }}
                    whileHover={{ x:5 }}
                    className="flex gap-4 items-start p-5 rounded-2xl glass-card transition-all duration-300 hover:border-qa-primary/30"
                  >
                    <div className="text-2xl font-black gradient-text flex-shrink-0 w-10">{m.num}</div>
                    <div>
                      <h3 className="font-bold text-qa-text mb-1">{m.title}</h3>
                      <p className="text-sm text-qa-text2">{m.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              <Link href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-white font-semibold mt-8 transition-all hover:-translate-y-1"
                style={{ background:'var(--grad-1)', boxShadow:'0 4px 20px rgba(108,99,255,0.4)' }}>
                Request Training <i className="fas fa-arrow-right"/>
              </Link>
            </motion.div>

            {/* Terminal */}
            <motion.div
              initial={{ opacity:0, x:30 }} whileInView={{ opacity:1, x:0 }}
              viewport={{ once:true }} transition={{ duration:0.7 }}
              className="relative"
            >
              <div className="rounded-2xl overflow-hidden"
                style={{ background:'#0e0e1a', border:'1px solid rgba(108,99,255,0.3)',
                  boxShadow:'0 20px 60px rgba(0,0,0,0.5), 0 0 40px rgba(108,99,255,0.1)' }}>
                {/* Header */}
                <div className="flex items-center gap-3 px-5 py-3.5 border-b"
                  style={{ background:'rgba(255,255,255,0.04)', borderColor:'rgba(255,255,255,0.08)' }}>
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-[#ff5f57]"/>
                    <div className="w-3 h-3 rounded-full bg-[#febc2e]"/>
                    <div className="w-3 h-3 rounded-full bg-[#28c840]"/>
                  </div>
                  <span className="ml-auto text-xs text-qa-text3 font-mono">login.spec.ts</span>
                </div>
                {/* Code body */}
                <div className="p-6 font-mono text-[0.8rem] leading-7" style={{ minHeight:380 }}>
                  <p><span style={{color:'#c792ea'}}>import </span><span style={{color:'#89ddff'}}>{'{'}</span><span style={{color:'#82aaff'}}> test, expect </span><span style={{color:'#89ddff'}}>{'}'}</span><span style={{color:'#c792ea'}}> from </span><span style={{color:'#c3e88d'}}>&apos;@playwright/test&apos;</span>;</p>
                  <br/>
                  <p><span style={{color:'#5a5a7a'}}>// ✅ Real Playwright test — what we train your team to write</span></p>
                  <br/>
                  <p><span style={{color:'#c792ea'}}>test</span><span style={{color:'#89ddff'}}>(</span><span style={{color:'#c3e88d'}}>&apos;user login flow&apos;</span>, <span style={{color:'#c792ea'}}>async</span> (<span style={{color:'#89ddff'}}>{'{'}</span> <span style={{color:'#82aaff'}}>page</span> <span style={{color:'#89ddff'}}>{'}'}</span>) <span style={{color:'#c792ea'}}>=&gt;</span> <span style={{color:'#89ddff'}}>{'{'}</span></p>
                  <p className="pl-6"><span style={{color:'#c792ea'}}>const</span> <span style={{color:'#82aaff'}}>loginPage</span> = <span style={{color:'#c792ea'}}>new</span> <span style={{color:'#f78c6c'}}>LoginPage</span>(page);</p>
                  <br/>
                  <p className="pl-6"><span style={{color:'#5a5a7a'}}>// Navigate to login</span></p>
                  <p className="pl-6"><span style={{color:'#c792ea'}}>await</span> loginPage.<span style={{color:'#f78c6c'}}>goto</span>();</p>
                  <br/>
                  <p className="pl-6"><span style={{color:'#5a5a7a'}}>// Fill credentials</span></p>
                  <p className="pl-6"><span style={{color:'#c792ea'}}>await</span> loginPage.<span style={{color:'#f78c6c'}}>login</span>(<span style={{color:'#c3e88d'}}>&apos;user@test.com&apos;</span>, <span style={{color:'#c3e88d'}}>&apos;pass&apos;</span>);</p>
                  <br/>
                  <p className="pl-6"><span style={{color:'#5a5a7a'}}>// Assert dashboard</span></p>
                  <p className="pl-6"><span style={{color:'#c792ea'}}>await</span> <span style={{color:'#f78c6c'}}>expect</span>(page).<span style={{color:'#f78c6c'}}>toHaveURL</span>(<span style={{color:'#c3e88d'}}>&apos;/dashboard&apos;</span>);</p>
                  <p className="pl-6"><span style={{color:'#c792ea'}}>await</span> <span style={{color:'#f78c6c'}}>expect</span>(page.<span style={{color:'#82aaff'}}>locator</span>(<span style={{color:'#c3e88d'}}>&apos;h1&apos;</span>)).<span style={{color:'#f78c6c'}}>toHaveText</span>(<span style={{color:'#c3e88d'}}>&apos;Welcome back&apos;</span>);</p>
                  <p><span style={{color:'#89ddff'}}>{'}'}</span>);</p>
                  <br/>
                  <p><span style={{color:'#06ffa5'}}>// ✓ login flow  1.3s</span></p>
                  <span className="term-cursor"/>
                </div>
              </div>
              {/* Glow */}
              <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-4/5 h-16 pointer-events-none"
                style={{ background:'radial-gradient(ellipse,rgba(108,99,255,0.25) 0%,transparent 70%)', filter:'blur(20px)' }}/>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="py-24" style={{ background:'linear-gradient(180deg,var(--bg) 0%,var(--bg-2) 50%,var(--bg) 100%)' }}>
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity:0, y:24 }} whileInView={{ opacity:1, y:0 }}
            viewport={{ once:true }} transition={{ duration:0.6 }}
            className="text-center mb-14"
          >
            <h2 className="text-4xl font-black">What Makes Our Training <span className="gradient-text">Different</span></h2>
          </motion.div>
          <motion.div
            variants={container} initial="hidden" whileInView="show"
            viewport={{ once:true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {HIGHLIGHTS.map(h => (
              <motion.div key={h.title} variants={fadeUp}
                whileHover={{ y:-5 }}
                className="glass-card rounded-2xl p-6 transition-all duration-300 hover:border-qa-primary/30"
              >
                <div className="w-11 h-11 rounded-xl flex items-center justify-center text-lg mb-4"
                  style={{ background:`${h.color}22`, color:h.color }}>
                  <i className={h.icon}/>
                </div>
                <h3 className="font-bold text-qa-text mb-1">{h.title}</h3>
                <p className="text-sm text-qa-text2 leading-relaxed">{h.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 text-center">
        <div className="max-w-2xl mx-auto px-6">
          <h2 className="text-3xl sm:text-4xl font-black mb-4">Book a <span className="gradient-text">Training Session</span></h2>
          <p className="text-qa-text2 leading-relaxed mb-8">Available on-site or remote. Custom schedule to fit your team&apos;s availability.</p>
          <Link href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-white font-bold transition-all hover:-translate-y-1"
            style={{ background:'var(--grad-1)', boxShadow:'0 6px 28px rgba(108,99,255,0.45)' }}>
            Schedule Training <i className="fas fa-graduation-cap"/>
          </Link>
        </div>
      </section>
    </>
  );
}
