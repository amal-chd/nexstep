"use client";

import { phoneHref, phoneNumber } from '@/lib/contact';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';
import { usePathname } from 'next/navigation';
import Logo from './Logo';

const navLinks = [
  { href: '/', label: 'HOME' },
  { href: '/courses', label: 'NURSING AUSBILDUNG' },
  { href: '/services', label: 'NURSE RECRUITMENT' },
  { href: '/destinations', label: 'GERMANY' },
  { href: '/leadership', label: 'LEADERSHIP' },
  { href: '/blog', label: 'BLOG' },
];

export default function Navbar() {
  const pathname = usePathname();
  const menuRef = useRef(null);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    if (!isMobileOpen) return;
    const menu = menuRef.current;
    const mobile = window.matchMedia('(max-width: 1120px)');
    const closeOnDesktop = (event) => {
      if (!event.matches) menu?.close();
    };

    document.body.classList.add('nav-open');
    mobile.addEventListener('change', closeOnDesktop);

    return () => {
      document.body.classList.remove('nav-open');
      mobile.removeEventListener('change', closeOnDesktop);
    };
  }, [isMobileOpen]);

  function openMenu() {
    menuRef.current.showModal();
    setIsMobileOpen(true);
  }

  function closeMenu() {
    menuRef.current?.close();
  }

  if (pathname?.startsWith('/admin')) return null;

  return (
    <nav className="navbar" aria-label="Main navigation">
      <div className="container nav-container">
        <Link href="/" className="nav-logo" aria-label="NexStep Europe — Home">
          <Logo size={46} />
        </Link>

        <div className="nav-menu">
          {navLinks.map(({ href, label }) => (
            <Link key={href} href={href} className="nav-item" aria-current={pathname === href ? 'page' : undefined}>
              {label}
              {href === '/destinations' && <ChevronDown size={14} aria-hidden="true" />}
            </Link>
          ))}
        </div>

        <div className="nav-actions">
          <a href={phoneHref} className="nav-phone">{phoneNumber}</a>
          <Link href="/contact" className="btn-primary">BOOK CONSULTATION ↗</Link>
        </div>

        <button
          type="button"
          className="hamburger"
          onClick={openMenu}
          aria-label="Open Menu"
          aria-controls="mobile-navigation"
          aria-expanded={isMobileOpen}
        >
          <Menu size={24} aria-hidden="true" />
        </button>
      </div>

      <dialog
        ref={menuRef}
        id="mobile-navigation"
        className="mobile-dropdown"
        aria-label="Mobile menu"
        onClose={() => setIsMobileOpen(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget && event.clientX < event.currentTarget.getBoundingClientRect().left) {
            closeMenu();
          }
        }}
      >
        <div className="mobile-menu-content">
          <div className="mobile-menu-header">
            <Logo size={38} />
            <button type="button" className="mobile-menu-close" onClick={closeMenu} aria-label="Close Menu">
              <X size={23} aria-hidden="true" />
            </button>
          </div>

          <div className="mobile-menu-links">
            {navLinks.map(({ href, label }) => (
              <Link key={href} href={href} className="nav-item" aria-current={pathname === href ? 'page' : undefined} onClick={closeMenu}>
                {label}
              </Link>
            ))}
          </div>

          <div className="mobile-menu-actions">
            <div className="mobile-menu-label">Get in touch</div>
            <a href={phoneHref} className="nav-phone">{phoneNumber}</a>
            <Link href="/contact" className="btn-primary" onClick={closeMenu}>FREE CONSULTATION ↗</Link>
          </div>
        </div>
      </dialog>
    </nav>
  );
}
