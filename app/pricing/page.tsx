'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { pricingPlans } from '@/lib/data';

const fadeUp    = { hidden:{opacity:0,y:28}, show:{opacity:1,y:0} };
const container = { hidden:{}, show:{ transition:{ staggerChildren:0.12 } } };

const FAQS = [
  {
    q: 'What is included in the ₹50,000 Professional plan?',
    a: 'A complete Playwright TypeScript framework from scratch, 100 automated test cases, full CI/CD pipeline setup, custom utilities, advanced Allure reporting, QA team training, and 3 months of priority support.',
  },
  {
    q: 'How long does the framework delivery take?',
    a: 'Typically 3–4 weeks for the Professional plan. Enterprise projects vary by scope. We provide weekly demos so you always see progress.',
  },
  {
    q: 'Can you work with any tech stack?',
    a: 'Yes. Our frameworks work with any web application regardless of frontend framework — React, Angular, Vue, plain HTML, or any server-side stack.',
  },
  {
    q: 'What if I already have some tests written?',
    a: 'We review your existing tests and either migrate, enhance, or integrate them into the new framework. Nothing is wasted.',
  },
  {
    q: 'Do you provide support after delivery?',
    a: 'All plans include post-delivery support. The Professional plan includes 3 months, and the Enterprise plan includes 12 months with a dedicated engineer.',
  },
  {
    q: 'Is training included for the whole team?',
    a: "Yes — the Professional and Enterprise plans include comprehensive team training. We'll conduct live sessions, provide recordings, and documentation.",
  },
];

export default function PricingPage() {
  return (
    <>
      {/* Hero */}
      <section className="page-hero">
        <div className="max-w-3xl mx-auto px-6">
          <motion.div initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.6 }}>
            <span className="section-tag mb-4">Pricing</span>
            <h1 className="text-4xl sm:text-6xl font-black mt-4 mb-5">
              Transparent <span className="gradient-text">Pricing</span>
            </h1>
            <p className="text-qa-text2 text-base sm:text-lg leading-relaxed max-w-xl mx-auto">
              Industry-leading quality at the most competitive rates in the market — no hidden fees, ever.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            variants={container} initial="hidden" whileInView="show"
            viewport={{ once:true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center"
          >
            {pricingPlans.map(plan => (
              <motion.div
                key={plan.id} variants={fadeUp}
                className={`relative flex flex-col rounded-3xl p-8 transition-all duration-300 hover:-translate-y-2 ${
                  plan.featured
                    ? 'border scale-[1.04] z-10'
                    : 'glass-card'
                }`}
                style={plan.featured ? {
                  background:'linear-gradient(145deg, rgba(108,99,255,0.12) 0%, rgba(0,212,255,0.05) 100%)',
                  border:'1px solid rgba(108,99,255,0.45)',
                  boxShadow:'0 0 60px rgba(108,99,255,0.12)',
                } : {}}
              >
                {plan.featured && (
                  <div className="absolute -top-px right-8 text-white text-xs font-bold px-4 py-1.5 rounded-b-xl"
                    style={{ background:'var(--grad-1)' }}>
                    ⭐ Most Popular
                  </div>
                )}

                {/* Icon */}
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl mb-5 ${
                  plan.featured ? 'text-white' : 'text-qa-primary'
                }`}
                style={ plan.featured
                  ? { background:'var(--grad-1)', boxShadow:'0 4px 20px rgba(108,99,255,0.45)' }
                  : { background:'rgba(108,99,255,0.15)' }
                }>
                  <i className={plan.icon}/>
                </div>

                <h2 className="text-2xl font-black text-qa-text mb-1">{plan.name}</h2>
                <p className="text-sm text-qa-text3 mb-6">{plan.tagline}</p>

                <div className="flex items-baseline gap-1 mb-1">
                  <span className="text-xl font-bold gradient-text">{plan.currency}</span>
                  <span className="font-black gradient-text" style={{ fontSize: plan.price === 'Custom' ? '2.2rem' : '3rem', lineHeight:1 }}>
                    {plan.price}
                  </span>
                </div>
                <p className="text-xs text-qa-text3 mb-7 pb-7 border-b" style={{ borderColor:'var(--border)' }}>{plan.unit}</p>

                <ul className="flex flex-col gap-3 flex-1 mb-8">
                  {plan.features.map(f => (
                    <li key={f.label} className={`flex items-center gap-3 text-sm ${f.yes ? 'text-qa-text2' : 'text-qa-text3'}`}>
                      <i className={`text-xs flex-shrink-0 ${f.yes ? 'fas fa-check text-qa-secondary' : 'fas fa-times text-qa-text3'}`}/>
                      {f.label}
                    </li>
                  ))}
                </ul>

                <Link href="/contact"
                  className={`flex items-center justify-center py-3 rounded-full font-bold text-sm transition-all hover:-translate-y-1 ${
                    plan.featured ? 'text-white' : 'text-qa-text border hover:border-qa-primary hover:text-qa-primary'
                  }`}
                  style={plan.featured
                    ? { background:'var(--grad-1)', boxShadow:'0 4px 20px rgba(108,99,255,0.45)' }
                    : { borderColor:'var(--border)', background:'transparent' }
                  }>
                  {plan.cta}
                </Link>
              </motion.div>
            ))}
          </motion.div>

          {/* Money-back note */}
          <motion.p
            initial={{ opacity:0 }} whileInView={{ opacity:1 }}
            viewport={{ once:true }} transition={{ duration:0.5, delay:0.3 }}
            className="text-center text-qa-text3 text-sm mt-10"
          >
            <i className="fas fa-shield-alt text-qa-green mr-2"/>
            All plans include a satisfaction guarantee — if we don&apos;t meet agreed deliverables, you don&apos;t pay.
          </motion.p>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24" style={{ background:'linear-gradient(180deg,var(--bg) 0%,var(--bg-2) 50%,var(--bg) 100%)' }}>
        <div className="max-w-3xl mx-auto px-6">
          <motion.div
            initial={{ opacity:0, y:24 }} whileInView={{ opacity:1, y:0 }}
            viewport={{ once:true }} transition={{ duration:0.6 }}
            className="text-center mb-12"
          >
            <span className="section-tag mb-4">FAQ</span>
            <h2 className="text-4xl font-black mt-4">Frequently Asked <span className="gradient-text">Questions</span></h2>
          </motion.div>
          <div className="flex flex-col gap-4">
            {FAQS.map((faq, i) => (
              <motion.details
                key={i}
                initial={{ opacity:0, y:16 }} whileInView={{ opacity:1, y:0 }}
                viewport={{ once:true }} transition={{ duration:0.4, delay: i * 0.06 }}
                className="glass-card rounded-2xl p-6 group"
              >
                <summary className="font-semibold text-qa-text cursor-pointer list-none flex items-center justify-between gap-4">
                  {faq.q}
                  <i className="fas fa-chevron-down text-qa-primary text-sm transition-transform group-open:rotate-180"/>
                </summary>
                <p className="mt-4 text-sm text-qa-text2 leading-relaxed">{faq.a}</p>
              </motion.details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 text-center">
        <div className="max-w-2xl mx-auto px-6">
          <h2 className="text-3xl sm:text-4xl font-black mb-4">Still Have <span className="gradient-text">Questions</span>?</h2>
          <p className="text-qa-text2 leading-relaxed mb-8">Talk directly to one of our QA experts — free, no obligation.</p>
          <Link href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-white font-bold transition-all hover:-translate-y-1"
            style={{ background:'var(--grad-1)', boxShadow:'0 6px 28px rgba(108,99,255,0.45)' }}>
            Contact Us <i className="fas fa-arrow-right"/>
          </Link>
        </div>
      </section>
    </>
  );
}
