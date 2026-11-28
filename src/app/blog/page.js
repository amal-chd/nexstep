"use client";
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { db } from '@/lib/firebase';
import { collection, query, orderBy, getDocs } from 'firebase/firestore';
import { Search, Loader2 } from 'lucide-react';

export default function BlogPage() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  const staticArticles = [
    {
      date: 'MAR 20, 2025',
      title: 'Why Germany Needs 36,000+ Nurses Every Year',
      excerpt: 'Germany is facing one of Europe\'s most severe nursing shortages. With an aging population and expanding healthcare infrastructure, over 36,000 nursing positions remain unfilled annually — creating unprecedented opportunities for international nurses.',
      img: '/images/blog_1.png',
      tag: 'Industry Insights'
    },
    {
      date: 'MAR 15, 2025',
      title: 'Nursing Ausbildung vs. Direct Recruitment — Which Path Is Right for You?',
      excerpt: 'Two pathways, one destination. The Nursing Ausbildung is a 3-year training program ideal for fresh graduates, while Direct Recruitment suits experienced nurses. Here is a detailed comparison to help you decide.',
      img: '/images/blog_2.png',
      tag: 'Career Guide'
    },
    {
      date: 'MAR 10, 2025',
      title: 'Life as an Indian Nurse in Germany: Salary, Benefits & Culture',
      excerpt: 'What does daily life look like for Indian nurses working in Germany? From competitive salaries EUR 2,800–4,200/month to 30 days paid leave and family benefits — discover what awaits you.',
      img: '/images/blog_3.png',
      tag: 'Nurse Stories'
    }
  ];

  useEffect(() => {
    const fetchBlogs = async () => {
      if (!db) { setArticles(staticArticles); setLoading(false); return; } // Firebase not configured
      try {
        const q = query(collection(db, 'blogs'), orderBy('createdAt', 'desc'));
        const querySnapshot = await getDocs(q);
        const dynamicBlogs = querySnapshot.docs.map(doc => ({
          ...doc.data(),
          id: doc.id,
          date: doc.data().createdAt?.toDate ? new Intl.DateTimeFormat('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }).format(doc.data().createdAt.toDate()).toUpperCase() : 'RECENTLY POSTED',
          tag: 'New Insight'
        }));
        setArticles([...staticArticles, ...dynamicBlogs]);
      } catch (err) {
        console.error("Error fetching blogs:", err);
        setArticles(staticArticles);
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();
  }, []);

  const filteredArticles = articles.filter(a => 
    a.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    a.excerpt.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <main>
      {/* Hero */}
      <section className="page-hero">
        <div className="container">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="label-red">INSIGHTS & GUIDES</div>
            <h1 style={{ marginBottom: '15px' }}>Blog & Resources</h1>
            <p style={{ fontSize: '18px', opacity: 0.85, maxWidth: '600px', margin: '0 auto', marginBottom: '30px' }}>Expert guides, real stories, and essential information for your nursing career in Germany.</p>
            
            <div className="blog-search">
              <Search size={20} color="var(--text-muted)" />
              <input 
                type="text" 
                placeholder="Search articles..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                aria-label="Search articles"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="section">
        <div className="container">
          {loading ? (
            <div style={{ textAlign: 'center', padding: '100px 0' }}>
              <Loader2 size={40} className="animate-spin" color="var(--brand-primary)" />
              <p style={{ marginTop: '20px', color: 'var(--text-gray)' }}>Loading newest insights...</p>
            </div>
          ) : (
            <div className="page-grid">
              {filteredArticles.map((a, i) => (
                <motion.div key={a.id || i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                  className="article-card">
                  <div style={{ position: 'relative' }}>
                    <img src={a.img || a.image} alt={a.title} className="article-image" />
                    <div className="page-pill article-tag">
                      {a.tag}
                    </div>
                    <div className="page-pill article-date">
                      {a.date}
                    </div>
                  </div>
                  <div style={{ padding: '25px 20px' }}>
                    <h3 style={{ fontSize: '18px', marginBottom: '12px', lineHeight: '1.4' }}>{a.title}</h3>
                    <p style={{ fontSize: '14px', color: 'var(--text-gray)', lineHeight: '1.7', marginBottom: '15px' }}>{a.excerpt}</p>
                    <span style={{ color: 'var(--brand-secondary)', fontWeight: '600', fontSize: '14px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>READ MORE ▶</span>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
          {!loading && filteredArticles.length === 0 && (
            <div style={{ textAlign: 'center', padding: '100px 0', background: 'var(--bg-secondary)', borderRadius: '12px' }}>
              <h3>No articles found matching &quot;{searchTerm}&quot;</h3>
              <button onClick={() => setSearchTerm('')} className="btn-primary" style={{ marginTop: '20px' }}>View All Articles</button>
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="page-cta">
        <div className="container">
          <h2 style={{ fontSize: '32px', marginBottom: '15px' }}>Ready to Start Your Journey?</h2>
          <p style={{ color: 'var(--text-gray)', marginBottom: '30px' }}>Book a free consultation and get personalized guidance for your nursing career in Germany.</p>
          <Link href="/contact" className="btn-primary">BOOK FREE CONSULTATION ↗</Link>
        </div>
      </section>
    </main>
  );
}
