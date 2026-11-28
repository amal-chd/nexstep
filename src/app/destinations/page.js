"use client";

import Link from 'next/link';
import { CheckCircle, MapPin, Building, Users, Euro, Heart, Shield, GraduationCap } from 'lucide-react';
import { motion } from 'framer-motion';

export default function DestinationsPage() {
  const whyGermany = [
    { icon: <Building size={28} />, title: '36,000+ Open Nursing Positions', desc: 'Germany has one of Europe\'s most severe nursing shortages, creating unprecedented demand for international nurses every year.' },
    { icon: <Euro size={28} />, title: 'Competitive Salaries', desc: 'Earn EUR 2,800–4,200/month with additional pay for night shifts, weekends, and holidays. Annual bonuses at many hospitals.' },
    { icon: <Shield size={28} />, title: 'Social Security & Healthcare', desc: 'Comprehensive coverage including health insurance, pension, unemployment protection, and long-term care for you and your family.' },
    { icon: <Heart size={28} />, title: 'Family Benefits', desc: 'EUR 250/child monthly benefits, free education, paid parental leave, and spousal work permits. Germany is one of the most family-friendly countries.' },
    { icon: <GraduationCap size={28} />, title: 'Career Growth', desc: 'Specialize in ICU, oncology, geriatrics, or pediatrics. Continuous professional development with salary increases for specializations.' },
    { icon: <Users size={28} />, title: 'Permanent Residency Pathway', desc: 'After 2–5 years of working, apply for permanent residency. Full citizenship is available after 6–8 years in Germany.' }
  ];

  const cities = [
    { name: 'Berlin', desc: 'Capital city with 80+ hospitals. Charite is one of Europe\'s largest university hospitals.', openings: '5,000+' },
    { name: 'Munich', desc: 'Bavaria\'s capital with world-class healthcare facilities and the highest nursing salaries in Germany.', openings: '3,500+' },
    { name: 'Hamburg', desc: 'Germany\'s second largest city with a strong healthcare sector and multicultural environment.', openings: '2,800+' },
    { name: 'Frankfurt', desc: 'Financial hub with excellent international connectivity and modern hospital infrastructure.', openings: '2,200+' },
    { name: 'Stuttgart', desc: 'Industrial powerhouse with well-funded hospitals and strong demand for geriatric care nurses.', openings: '1,800+' },
    { name: 'Dusseldorf', desc: 'Rhineland city known for high quality of life and a growing healthcare sector.', openings: '1,500+' }
  ];

  return (
    <main>
      {/* Hero */}
      <section className="page-hero">
        <div className="container">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="label-red">DESTINATION</div>
            <h1 style={{ marginBottom: '15px' }}>Nursing Careers in Germany</h1>
            <p>Discover why Germany is the #1 destination for international nurses — with 36,000+ open positions, competitive salaries, and a clear path to permanent residency.</p>
          </motion.div>
        </div>
      </section>

      {/* Key Stats */}
      <section className="destination-stats">
        <div className="container page-grid">
          {[
            { stat: '36,000+', label: 'Open Nursing Jobs/Year' },
            { stat: 'EUR 3,500+', label: 'Avg. Monthly Salary' },
            { stat: '30 Days', label: 'Annual Paid Leave' },
            { stat: '98%', label: 'Visa Approval Rate' }
          ].map((item, i) => (
            <div key={i} className="page-card destination-stat">
              <h3>{item.stat}</h3>
              <p>{item.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Why Germany */}
      <section className="section">
        <div className="container">
          <div className="page-heading">
            <div className="label-red">WHY GERMANY?</div>
            <h2>Why Nurses Choose Germany</h2>
          </div>
          <div className="page-grid">
            {whyGermany.map((item, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                className="page-card page-card-row">
                <div className="page-icon">
                  {item.icon}
                </div>
                <div>
                  <h3 style={{ fontSize: '18px', marginBottom: '8px' }}>{item.title}</h3>
                  <p style={{ color: 'var(--text-gray)', fontSize: '14px', lineHeight: '1.7' }}>{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Top Cities */}
      <section className="section page-section-tint">
        <div className="container">
          <div className="page-heading">
            <div className="label-red">TOP CITIES</div>
            <h2>Where Nurses Work in Germany</h2>
          </div>
          <div className="page-grid">
            {cities.map((city, i) => (
              <motion.div key={i} initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }}
                className="page-card">
                <div className="page-card-title-row">
                  <h3 style={{ fontSize: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <MapPin size={18} color="var(--brand-secondary)" /> {city.name}
                  </h3>
                  <span className="page-pill">
                    {city.openings} jobs
                  </span>
                </div>
                <p style={{ color: 'var(--text-gray)', fontSize: '14px', lineHeight: '1.7' }}>{city.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Two Pathways */}
      <section className="section">
        <div className="container">
          <div className="page-heading">
            <div className="label-red">YOUR OPTIONS</div>
            <h2>Two Pathways to Germany</h2>
          </div>
          <div className="page-grid page-grid-narrow">
            <div className="page-card">
              <h3 style={{ fontSize: '22px', color: 'var(--brand-primary)', marginBottom: '15px' }}>Nursing Ausbildung</h3>
              <p style={{ fontSize: '14px', color: 'var(--text-gray)', marginBottom: '20px' }}>3-year training program for fresh graduates (10+2).</p>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '25px' }}>
                {['No tuition fees', 'EUR 1,000–1,400/month stipend', 'EU-recognized qualification', 'No prior nursing degree needed'].map((item, i) => (
                  <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px' }}>
                    <CheckCircle size={16} color="var(--brand-secondary)" /> {item}
                  </li>
                ))}
              </ul>
              <Link href="/courses" className="btn-primary" style={{ display: 'inline-flex' }}>LEARN MORE ↗</Link>
            </div>
            <div className="page-card">
              <h3 style={{ fontSize: '22px', color: 'var(--brand-secondary)', marginBottom: '15px' }}>Nurse Recruitment</h3>
              <p style={{ fontSize: '14px', color: 'var(--text-gray)', marginBottom: '20px' }}>Direct placement for qualified nurses (GNM/BSc/MSc).</p>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '25px' }}>
                {['EUR 2,800–4,200/month salary', 'Qualification recognition support', 'Family relocation assistance', 'Permanent residency pathway'].map((item, i) => (
                  <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px' }}>
                    <CheckCircle size={16} color="var(--brand-secondary)" /> {item}
                  </li>
                ))}
              </ul>
              <Link href="/services" className="btn-primary">LEARN MORE ↗</Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="page-cta">
        <div className="container">
          <h2 style={{ fontSize: '36px', marginBottom: '15px' }}>Ready to Start Your Career in Germany?</h2>
          <p style={{ opacity: 0.85, marginBottom: '30px', fontSize: '16px' }}>Book a free consultation and get your personalized pathway assessment within 24 hours.</p>
          <Link href="/contact" className="btn-primary">BOOK FREE CONSULTATION ↗</Link>
        </div>
      </section>
    </main>
  );
}
