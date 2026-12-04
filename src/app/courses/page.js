"use client";

import { phoneHref, phoneNumber } from '@/lib/contact';
import Link from 'next/link';
import { GraduationCap, BookOpen, Clock, Euro, CheckCircle, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function CoursesPage() {
  const curriculum = [
    { year: 'Year 1', stipend: '~EUR 1,100/month', topics: ['Fundamentals of Nursing', 'Anatomy & Physiology', 'Hygiene & Infection Control', 'Basic Patient Care', 'Medical Terminology in German'] },
    { year: 'Year 2', stipend: '~EUR 1,200/month', topics: ['Internal Medicine Nursing', 'Surgical Nursing', 'Pediatric Care', 'Psychiatry & Mental Health', 'Pharmacology'] },
    { year: 'Year 3', stipend: '~EUR 1,300–1,400/month', topics: ['Intensive & Emergency Care', 'Geriatric Nursing', 'Oncology Basics', 'Palliative Care', 'Final State Examination'] }
  ];

  const requirements = [
    { title: '12 Years of Schooling', desc: '10+2 certificate (any stream). Science background preferred but not mandatory.' },
    { title: 'German Language B1/B2', desc: 'We provide structured coaching from A1 to B2. Most programs require B1 at minimum.' },
    { title: 'Age 18–35 Years', desc: 'Most training institutes prefer candidates within this age range.' },
    { title: 'Medical Fitness', desc: 'A medical certificate proving physical and mental fitness for nursing work.' },
    { title: 'Clean Record', desc: 'Police clearance certificate from your home country is required.' },
    { title: 'Valid Passport', desc: 'A passport with at least 12 months validity remaining.' }
  ];

  return (
    <main>
      {/* Hero */}
      <section className="page-hero">
        <div className="container">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="label-red">NURSING AUSBILDUNG</div>
            <h1 style={{ marginBottom: '15px' }}>3-Year Nursing Training in Germany</h1>
            <p>Tuition-free vocational training with a monthly stipend. Graduate with an EU-recognized nursing qualification.</p>
          </motion.div>
        </div>
      </section>

      {/* What Is It */}
      <section className="section">
        <div className="container grid-2 page-story">
          <div>
            <div className="label-red">WHAT IS AUSBILDUNG?</div>
            <h2 style={{ fontSize: '36px', marginBottom: '20px' }}>Earn While You Learn in Germany</h2>
            <p style={{ color: 'var(--text-gray)', lineHeight: '1.8', marginBottom: '20px' }}>
              Nursing Ausbildung is Germany&apos;s renowned vocational training system. Unlike traditional university education, the Ausbildung combines classroom learning with hands-on clinical training at a hospital — and you get paid for it.
            </p>
            <p style={{ color: 'var(--text-gray)', lineHeight: '1.8', marginBottom: '25px' }}>
              The program lasts 3 years and covers 4,600+ hours of training. Upon completion, you receive a state-recognized nursing certificate that is valid across the entire European Union.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '20px' }}>
              {[
                { label: 'Duration', value: '3 Years' },
                { label: 'Tuition', value: 'FREE' },
                { label: 'Stipend', value: 'EUR 1,000–1,400/mo' },
                { label: 'Recognition', value: 'EU-Wide' }
              ].map((item, i) => (
                <div key={i} className="page-stat">
                  <span style={{ fontSize: '12px', color: 'var(--text-gray)', textTransform: 'uppercase', letterSpacing: '1px' }}>{item.label}</span>
                  <p style={{ fontSize: '18px', fontWeight: '700', color: 'var(--brand-primary)', marginTop: '5px' }}>{item.value}</p>
                </div>
              ))}
            </div>
          </div>
          <div>
            <img src="/images/redesign/trainee.webp" alt="Nursing Ausbildung in Germany" className="page-story-image" />
          </div>
        </div>
      </section>

      {/* Curriculum */}
      <section className="section page-section-tint">
        <div className="container">
          <div className="page-heading">
            <div className="label-red">CURRICULUM OVERVIEW</div>
            <h2>What You Will Learn Each Year</h2>
          </div>
          <div className="page-grid">
            {curriculum.map((year, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15 }}
                className="page-card">
                <div className="page-card-title-row">
                  <h3 style={{ fontSize: '22px', color: 'var(--brand-primary)' }}>{year.year}</h3>
                  <span className="page-pill">{year.stipend}</span>
                </div>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {year.topics.map((topic, j) => (
                    <li key={j} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '14px' }}>
                      <CheckCircle size={16} color="var(--brand-secondary)" /> {topic}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Requirements */}
      <section className="section">
        <div className="container">
          <div className="page-heading">
            <div className="label-red">ELIGIBILITY</div>
            <h2>Requirements for Nursing Ausbildung</h2>
          </div>
          <div className="page-grid page-grid-narrow">
            {requirements.map((req, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                className="page-card page-card-row">
                <div className="page-icon">
                  {i + 1}
                </div>
                <div>
                  <h4 style={{ fontSize: '16px', marginBottom: '5px' }}>{req.title}</h4>
                  <p style={{ fontSize: '14px', color: 'var(--text-gray)', lineHeight: '1.6' }}>{req.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="page-cta">
        <div className="container">
          <h2 style={{ fontSize: '36px', marginBottom: '15px' }}>Start Your Nursing Ausbildung Journey</h2>
          <p style={{ opacity: 0.85, marginBottom: '30px', fontSize: '16px' }}>Book a free eligibility assessment. We will evaluate your profile and guide you to the right pathway.</p>
          <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/contact" className="btn-primary">BOOK FREE CONSULTATION ↗</Link>
            <a href={phoneHref} className="btn-primary btn-outline">CALL {phoneNumber}</a>
          </div>
        </div>
      </section>
    </main>
  );
}
