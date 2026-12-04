"use client";

import { phoneHref, phoneNumber } from '@/lib/contact';
import Link from 'next/link';
import { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle2, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { db } from '@/lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    service: '',
    qualification: '',
    languageLevel: '',
    message: ''
  });

  const [status, setStatus] = useState({ loading: false, success: false, error: null });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.fullName || !formData.phone || !formData.service || !formData.qualification) {
      setStatus({ ...status, error: 'Please fill in all required fields (*).' });
      return;
    }

    if (!db) {
      setStatus({ loading: false, success: false, error: `Online submissions are temporarily unavailable. Please email karriere@nexstepeurope.de or call ${phoneNumber}.` });
      return;
    }

    setStatus({ loading: true, success: false, error: null });

    try {
      await addDoc(collection(db, 'inquiries'), {
        ...formData,
        createdAt: serverTimestamp(),
        status: 'new'
      });
      setStatus({ loading: false, success: true, error: null });
      setFormData({
        fullName: '',
        phone: '',
        email: '',
        service: '',
        qualification: '',
        languageLevel: '',
        message: ''
      });
    } catch (err) {
      console.error("Submission Error:", err);
      setStatus({ loading: false, success: false, error: 'Failed to submit. Please try again later.' });
    }
  };

  return (
    <main>
      {/* Hero */}
      <section className="page-hero">
        <div className="container">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="label-red">GET IN TOUCH</div>
            <h1 className="responsive-title" style={{ marginBottom: '15px' }}>Book Your Free Consultation</h1>
            <p style={{ fontSize: 'min(18px, 4.5vw)', opacity: 0.85, maxWidth: '600px', margin: '0 auto', lineHeight: '1.6' }}>Take the first step toward your nursing career in Germany. Our expert counsellors are here to help.</p>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="section">
        <div className="container grid-2 contact-layout">

          {/* Contact Form */}
          <div className="page-card consultation-card">
            <h2 className="responsive-subtitle" style={{ marginBottom: '25px' }}>Send Us a Message</h2>
            
            <AnimatePresence mode="wait">
              {status.success ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  style={{ textAlign: 'center', padding: '40px 0' }}
                >
                  <div style={{ background: '#ecfdf5', color: '#10b981', width: '64px', height: '64px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
                    <CheckCircle2 size={32} />
                  </div>
                  <h3 style={{ marginBottom: '10px', color: 'var(--brand-primary)' }}>Thank you for reaching out!</h3>
                  <p style={{ color: 'var(--text-gray)', marginBottom: '25px' }}>Your inquiry has been received. Our counsellors will contact you within 24 hours.</p>
                  <button 
                    onClick={() => setStatus({ ...status, success: false })}
                    className="btn-primary" 
                    style={{ margin: '0 auto' }}
                  >
                    SEND ANOTHER MESSAGE
                  </button>
                </motion.div>
              ) : (
                <motion.form 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit} 
                  style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}
                >
                  <input type="text" name="fullName" value={formData.fullName} onChange={handleChange} placeholder="Full Name *" className="form-field" />
                  <input type="tel" name="phone" value={formData.phone} onChange={handleChange} placeholder="Phone / WhatsApp *" className="form-field" />
                  <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Email Address" className="form-field" />
                  
                  <select name="service" value={formData.service} onChange={handleChange} className="form-field">
                    <option value="">Select Service *</option>
                    <option value="ausbildung">Nursing Ausbildung</option>
                    <option value="recruitment">Nurse Recruitment</option>
                  </select>

                  <select name="qualification" value={formData.qualification} onChange={handleChange} className="form-field">
                    <option value="">Qualification *</option>
                    <option value="plus2">10+2 (Plus Two)</option>
                    <option value="gnm">GNM Nursing</option>
                    <option value="bsc">BSc Nursing</option>
                    <option value="msc">MSc Nursing</option>
                    <option value="other">Other</option>
                  </select>

                  <select name="languageLevel" value={formData.languageLevel} onChange={handleChange} className="form-field">
                    <option value="">German Language Level</option>
                    <option value="none">No German</option>
                    <option value="a1">A1</option>
                    <option value="a2">A2</option>
                    <option value="b1">B1</option>
                    <option value="b2">B2 or higher</option>
                  </select>

                  <textarea name="message" value={formData.message} onChange={handleChange} placeholder="Your Message (optional)" rows={4} className="form-field"></textarea>
                  
                  {status.error && (
                    <p style={{ color: '#ef4444', fontSize: '14px', textAlign: 'center' }}>{status.error}</p>
                  )}

                  <button 
                    type="submit" 
                    disabled={status.loading}
                    className="btn-primary" 
                    style={{ padding: '18px', fontSize: '16px', width: '100%', justifyContent: 'center', opacity: status.loading ? 0.7 : 1 }}
                  >
                    {status.loading ? <Loader2 className="animate-spin" size={20} /> : 'BOOK FREE CONSULTATION ↗'}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>

          {/* Contact Info */}
          <div className="contact-details">
            <h2 className="responsive-subtitle" style={{ marginBottom: '15px' }}>Let&apos;s Talk About Your Future</h2>
            <p style={{ color: 'var(--text-gray)', marginBottom: '40px', lineHeight: '1.8' }}>
              Whether you are a fresh 10+2 graduate looking at Nursing Ausbildung or an experienced nurse seeking direct recruitment to Germany — we have the perfect pathway for you. Reach out and we will assess your eligibility for free.
            </p>

            <div className="contact-methods">
              <div className="page-card page-card-row">
                <div className="page-icon">
                  <Phone size={22} />
                </div>
                <div>
                  <h4 style={{ marginBottom: '5px' }}>Call / WhatsApp</h4>
                  <a href={phoneHref} style={{ color: 'var(--brand-primary)', fontWeight: '700', fontSize: '20px' }}>{phoneNumber}</a>
                </div>
              </div>

              <div className="page-card page-card-row">
                <div className="page-icon">
                  <Mail size={22} />
                </div>
                <div>
                  <h4 style={{ marginBottom: '5px' }}>Email Us</h4>
                  <a href="mailto:karriere@nexstepeurope.de" style={{ color: 'var(--brand-primary)', fontWeight: '700' }}>karriere@nexstepeurope.de</a>
                </div>
              </div>

              <div className="page-card page-card-row">
                <div className="page-icon">
                  <MapPin size={22} />
                </div>
                <div>
                  <h4 style={{ marginBottom: '5px' }}>Our Office</h4>
                  <p style={{ color: 'var(--text-gray)', fontWeight: '500' }}>Kerala, India</p>
                </div>
              </div>

              <div className="page-card page-card-row">
                <div className="page-icon">
                  <Clock size={22} />
                </div>
                <div>
                  <h4 style={{ marginBottom: '5px' }}>Working Hours</h4>
                  <p style={{ color: 'var(--text-gray)', fontWeight: '500' }}>Mon – Sat: 9:00 AM – 6:00 PM IST</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>
    </main>
  );
}
