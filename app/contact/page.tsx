'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

const fadeUp = { hidden:{opacity:0,y:28}, show:{opacity:1,y:0} };

const CONTACT_ITEMS = [
  { icon:'fas fa-envelope',   color:'var(--grad-1)',
    label:'Email Us',  value:'hello@qaelite.in' },
  { icon:'fas fa-phone-alt',  color:'var(--grad-1)',
    label:'Call Us',   value:'+91 98765 43210' },
  { icon:'fab fa-whatsapp',   color:'linear-gradient(135deg,#25D366,#128C7E)',
    label:'WhatsApp',  value:'+91 98765 43210' },
  { icon:'fab fa-instagram',  color:'linear-gradient(135deg,#f09433,#dc2743)',
    label:'Instagram', value:'@qaelite.in' },
  { icon:'fab fa-linkedin-in',color:'linear-gradient(135deg,#0077b5,#00a0dc)',
    label:'LinkedIn',  value:'linkedin.com/company/qaelite' },
];

const SERVICES_OPTIONS = [
  'Playwright Framework from Scratch',
  'Selenium to Playwright Migration',
  'CI/CD Pipeline Setup',
  'Custom Utilities & Helpers',
  'Mobile Automation (Appium + WebdriverIO)',
  'Performance Testing (JMeter / k6)',
  'QA Team Training',
  'Complete Package — All Services',
];

export default function ContactPage() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSent(true);
      setTimeout(() => setSent(false), 4500);
      (e.target as HTMLFormElement).reset();
    }, 1500);
  };

  return (
    <>
      {/* Hero */}
      <section className="page-hero">
        <div className="max-w-3xl mx-auto px-6">
          <motion.div initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.6 }}>
            <span className="section-tag mb-4">Contact Us</span>
            <h1 className="text-4xl sm:text-6xl font-black mt-4 mb-5">
              Start Your <span className="gradient-text">QA Journey</span>
            </h1>
            <p className="text-qa-text2 text-base sm:text-lg leading-relaxed max-w-xl mx-auto">
              Tell us about your project — we&apos;ll respond within 24 hours with a detailed proposal.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.6fr] gap-10">

            {/* Left — contact info */}
            <motion.div
              initial={{ opacity:0, x:-30 }} whileInView={{ opacity:1, x:0 }}
              viewport={{ once:true }} transition={{ duration:0.7 }}
            >
              <div className="glass-card rounded-3xl p-8">
                <h2 className="text-xl font-black text-qa-text mb-2">Let&apos;s Build Something Great</h2>
                <p className="text-sm text-qa-text2 leading-relaxed mb-7">
                  Ready to transform your QA process? Reach out via any channel — we&apos;re here to help.
                </p>

                <div className="flex flex-col gap-4">
                  {CONTACT_ITEMS.map(item => (
                    <div key={item.label}
                      className="flex items-center gap-4 p-4 rounded-xl border transition-all hover:border-qa-primary/30"
                      style={{ background:'rgba(255,255,255,0.03)', borderColor:'rgba(255,255,255,0.08)' }}>
                      <div className="w-11 h-11 rounded-xl flex items-center justify-center text-white text-lg flex-shrink-0"
                        style={{ background: item.color }}>
                        <i className={item.icon}/>
                      </div>
                      <div>
                        <div className="text-[10px] text-qa-text3 font-semibold uppercase tracking-wider">{item.label}</div>
                        <div className="text-sm text-qa-text font-semibold">{item.value}</div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Working hours */}
                <div className="mt-7 p-4 rounded-xl" style={{ background:'rgba(108,99,255,0.08)', border:'1px solid rgba(108,99,255,0.2)' }}>
                  <div className="flex items-center gap-2 text-qa-primary text-sm font-semibold mb-2">
                    <i className="fas fa-clock"/>
                    Business Hours
                  </div>
                  <p className="text-xs text-qa-text2 leading-relaxed">
                    Mon – Sat: 9:00 AM – 7:00 PM IST<br/>
                    Response time: within 24 hours<br/>
                    Emergency support: 24/7 for active projects
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Right — form */}
            <motion.div
              initial={{ opacity:0, x:30 }} whileInView={{ opacity:1, x:0 }}
              viewport={{ once:true }} transition={{ duration:0.7 }}
            >
              <form onSubmit={handleSubmit}
                className="glass-card rounded-3xl p-8 flex flex-col gap-5">

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-semibold text-qa-text2 mb-1.5 tracking-wide">
                      Your Name <span className="text-qa-accent">*</span>
                    </label>
                    <input type="text" placeholder="John Doe" required className="qa-input"/>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-qa-text2 mb-1.5 tracking-wide">
                      Email Address <span className="text-qa-accent">*</span>
                    </label>
                    <input type="email" placeholder="john@company.com" required className="qa-input"/>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-qa-text2 mb-1.5 tracking-wide">Company Name</label>
                  <input type="text" placeholder="Your Company Pvt. Ltd." className="qa-input"/>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-qa-text2 mb-1.5 tracking-wide">Phone / WhatsApp</label>
                  <input type="tel" placeholder="+91 98765 43210" className="qa-input"/>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-qa-text2 mb-1.5 tracking-wide">Service Required</label>
                  <select className="qa-input" defaultValue="">
                    <option value="" disabled>Select a service…</option>
                    {SERVICES_OPTIONS.map(o => (
                      <option key={o} value={o}>{o}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-qa-text2 mb-1.5 tracking-wide">
                    Project Details <span className="text-qa-accent">*</span>
                  </label>
                  <textarea
                    rows={5}
                    placeholder="Tell us about your project scope, tech stack, number of test cases needed, timeline, and any specific requirements…"
                    required
                    className="qa-input resize-y"
                    style={{ minHeight:130 }}
                  />
                </div>

                <motion.button
                  type="submit"
                  whileHover={{ y:-2 }}
                  whileTap={{ scale:0.97 }}
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-3 py-3.5 rounded-full text-white font-bold text-sm transition-all"
                  style={{ background:'var(--grad-1)', boxShadow:'0 4px 20px rgba(108,99,255,0.45)',
                    opacity: loading ? 0.7 : 1 }}
                >
                  {loading ? (
                    <><i className="fas fa-circle-notch fa-spin"/>Sending…</>
                  ) : sent ? (
                    <><i className="fas fa-check-circle"/>Message Sent! We&apos;ll be in touch.</>
                  ) : (
                    <><span>Send Message</span><i className="fas fa-paper-plane"/></>
                  )}
                </motion.button>

              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map placeholder / office vibe */}
      <section className="py-20" style={{ background:'linear-gradient(180deg,var(--bg) 0%,var(--bg-2) 100%)' }}>
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity:0, y:24 }} whileInView={{ opacity:1, y:0 }}
            viewport={{ once:true }} transition={{ duration:0.6 }}
          >
            <div className="rounded-3xl p-12 glass-card"
              style={{ background:'linear-gradient(135deg,rgba(108,99,255,0.08) 0%,rgba(0,212,255,0.05) 100%)' }}>
              <i className="fas fa-map-marker-alt text-4xl mb-4" style={{ color:'var(--primary)' }}/>
              <h3 className="text-xl font-black text-qa-text mb-2">Remote-First, India-Based</h3>
              <p className="text-qa-text2 text-sm leading-relaxed max-w-md mx-auto">
                We work with clients globally but are based in India. All projects are delivered remotely with regular video calls, demos, and Slack communication.
              </p>
              <div className="flex flex-wrap justify-center gap-3 mt-6">
                {['🇮🇳 India','🌍 Global Clients','🕘 IST Timezone','📹 Remote Delivery'].map(tag => (
                  <span key={tag} className="text-xs px-4 py-1.5 rounded-full text-qa-text2"
                    style={{ background:'rgba(255,255,255,0.06)', border:'1px solid rgba(255,255,255,0.1)' }}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
