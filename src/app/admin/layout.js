"use client";

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { LayoutDashboard, MessageSquareText, BookOpen, LogOut, Menu, X, ExternalLink, Loader2 } from 'lucide-react';
import { useState, useEffect } from 'react';
import { signOut } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { useAuth } from '@/context/AuthContext';
import Logo from '@/components/Logo';
import '@/app/globals.css';

export default function AdminLayout({ children }) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, loading } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isLoginPage = pathname === '/admin/login';

  useEffect(() => {
    if (!loading) {
      if (!user && !isLoginPage) {
        router.replace('/admin/login');
      } else if (user && !user.isAdmin && !isLoginPage) {
        router.replace('/');
      } else if (user && user.isAdmin && isLoginPage) {
        router.replace('/admin/dashboard');
      }
    }
  }, [user, loading, pathname, router, isLoginPage]);

  // Close the mobile drawer whenever the route changes
  useEffect(() => { setMobileOpen(false); }, [pathname]);

  const menuItems = [
    { name: 'Dashboard', icon: <LayoutDashboard size={20} />, path: '/admin/dashboard' },
    { name: 'Inquiries', icon: <MessageSquareText size={20} />, path: '/admin/inquiries' },
    { name: 'Blogs', icon: <BookOpen size={20} />, path: '/admin/blogs' },
  ];

  const pageTitle = menuItems.find((m) => pathname.startsWith(m.path))?.name || 'Admin';

  if (isLoginPage) {
    if (user && user.isAdmin) return null; // Avoid flicker during redirect
    return <>{children}</>;
  }

  if (loading || !user || !user.isAdmin) {
    return (
      <div style={{ height: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '20px', background: '#F4F6FB' }}>
        <Loader2 size={40} className="animate-spin" color="var(--brand-primary)" />
        <p style={{ color: 'var(--text-gray)', fontWeight: '500' }}>Checking permissions…</p>
      </div>
    );
  }

  return (
    <div className="admin-shell">
      {/* Backdrop (mobile) */}
      <div className={`admin-backdrop ${mobileOpen ? 'is-open' : ''}`} onClick={() => setMobileOpen(false)} />

      {/* Sidebar */}
      <aside className={`admin-sidebar ${mobileOpen ? 'is-open' : ''}`} style={{ width: '260px' }}>
        <div style={{ padding: '1.4rem 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
          <Logo variant="dark" size={34} />
          <button
            onClick={() => setMobileOpen(false)}
            className="admin-menu-btn"
            aria-label="Close menu"
            style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.7)', cursor: 'pointer' }}
          >
            <X size={22} />
          </button>
        </div>

        <nav style={{ flex: 1, padding: '1.25rem 0', display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
          {menuItems.map((item) => {
            const isActive = pathname === item.path || (pathname.startsWith(item.path) && item.path !== '/admin/dashboard');
            return (
              <Link key={item.path} href={item.path} className={`admin-nav-link ${isActive ? 'active' : ''}`}>
                <span style={{ color: isActive ? 'var(--brand-secondary)' : 'inherit', display: 'flex', alignItems: 'center' }}>{item.icon}</span>
                <span style={{ fontWeight: isActive ? 600 : 500 }}>{item.name}</span>
              </Link>
            );
          })}

          <a href="/" target="_blank" rel="noopener noreferrer" className="admin-nav-link" style={{ marginTop: '0.4rem' }}>
            <ExternalLink size={20} />
            <span style={{ fontWeight: 500 }}>View Live Site</span>
          </a>
        </nav>

        <div style={{ padding: '1.25rem 1.5rem', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
          <button
            onClick={async () => {
              localStorage.removeItem('admin_bypass');
              if (auth) await signOut(auth);
              window.location.href = '/admin/login';
            }}
            style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', width: '100%', background: 'rgba(239,68,68,0.12)', border: '1px solid rgba(239,68,68,0.25)', color: '#fca5a5', cursor: 'pointer', padding: '0.7rem 1rem', borderRadius: '10px', fontWeight: 600, fontSize: '0.9rem' }}
          >
            <LogOut size={18} /> Log out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        {/* Top Header */}
        <header style={{ height: '68px', borderBottom: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 clamp(1.25rem, 4vw, 2rem)', backgroundColor: 'rgba(255,255,255,0.85)', backdropFilter: 'blur(10px)', position: 'sticky', top: 0, zIndex: 10 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <button
              onClick={() => setMobileOpen(true)}
              className="admin-menu-btn"
              aria-label="Open menu"
              style={{ background: 'none', border: '1px solid var(--border-color)', borderRadius: '8px', padding: '8px', color: 'var(--brand-primary)', cursor: 'pointer' }}
            >
              <Menu size={20} />
            </button>
            <h1 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--brand-primary)' }}>{pageTitle}</h1>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
            <a href="/" target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-gray)', fontSize: '0.85rem', fontWeight: 600, textDecoration: 'none' }}>
              <ExternalLink size={16} /> <span className="hide-mobile">View site</span>
            </a>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem' }}>
              <div style={{ width: '38px', height: '38px', borderRadius: '50%', background: 'linear-gradient(135deg, var(--brand-primary), var(--brand-navy))', color: 'var(--brand-cream)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700 }}>
                {user?.email?.[0]?.toUpperCase() || 'A'}
              </div>
              <div className="hide-mobile" style={{ fontSize: '0.85rem', lineHeight: 1.3 }}>
                <div style={{ fontWeight: 700, color: 'var(--brand-primary)' }}>{user?.email?.split('@')[0] || 'Admin'}</div>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>Super Admin</div>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="admin-content" style={{ flex: 1, padding: '2rem', overflowY: 'auto' }}>
          {children}
        </div>
      </main>
    </div>
  );
}
