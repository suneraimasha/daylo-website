'use client';

import { useEffect, useState } from 'react';
import { latestApi, latestPage, officialRelease } from './release';
import { supportEmail } from './support';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDownToLine, BookOpen, CalendarCheck, Wallet, Menu, X, ShieldCheck, Cloud, FileText, Smartphone, ArrowUpRight, Mail } from 'lucide-react';

const features = [
  { icon: BookOpen, title: 'Personal diary', text: 'Capture your thoughts, memories, and everyday moments.', color: 'lilac' },
  { icon: CalendarCheck, title: 'Daily planner', text: 'Stay organized with tasks, reminders, and schedules.', color: 'peach' },
  { icon: Wallet, title: 'Money tracker', text: 'Manage your income, expenses, budgets, and bills with ease.', color: 'mint' },
];
const more = [
  { icon: ShieldCheck, title: 'Your private space', text: 'Protect your journal with an app lock and auto-lock settings.' },
  { icon: Cloud, title: 'Backup when you need it', text: 'Keep a backup of your data with optional Google Drive backup.' },
  { icon: FileText, title: 'Reports that go with you', text: 'Review your finances and export reports as PDFs.' },
];
function safeUrl(value?: string) {
  if (!value) return '';
  try { const url = new URL(value); return url.protocol === 'https:' ? url.href : ''; } catch { return ''; }
}
const override = process.env.NEXT_PUBLIC_APK_URL?.trim();
const nav = [{ title: 'Features', href: '#features' }, { title: 'Privacy', href: '/privacy/' }, { title: 'Terms', href: '/terms/' }, { title: 'Contact', href: '#contact' }];

function Brand() { return <Link href="/" className="brand" aria-label="Daylo home"><span className="brand-icon"><BookOpen size={36} strokeWidth={1.8}/><i/></span>Daylo</Link>; }
export default function Home() {
  const [menu, setMenu] = useState(false);
  const [release, setRelease] = useState<ReturnType<typeof officialRelease>>(null);
  useEffect(() => {
    if (override) return;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 8000);
    fetch(latestApi, { signal: controller.signal, credentials: 'omit', referrerPolicy: 'no-referrer' })
      .then(response => response.ok ? response.json() : null)
      .then(data => { if (!controller.signal.aborted) setRelease(officialRelease(data)); })
      .catch(() => { /* The latest release page works even when the API is unavailable. */ })
      .finally(() => clearTimeout(timer));
    return () => { controller.abort(); clearTimeout(timer); };
  }, []);
  const apk = override ? safeUrl(override) : release?.url || latestPage;
  const reduceMotion = useReducedMotion();
  const fade = reduceMotion ? {} : { initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 }, transition: { duration: .55 } };
  return <>
    <div className="top">
      <header className="header">
        <Brand/>
        <nav className="desktop-nav" aria-label="Main navigation">{nav.map(n => <a key={n.title} href={n.href}>{n.title}</a>)}</nav>
        <a className="header-download" href={apk || '#download'}><ArrowDownToLine size={20}/> Download APK</a>
        <button className="menu-toggle" aria-label={menu ? 'Close menu' : 'Open menu'} aria-expanded={menu} aria-controls="mobile-nav" onClick={() => setMenu(!menu)}>{menu ? <X/> : <Menu/>}</button>
        {menu && <nav id="mobile-nav" className="mobile-nav" aria-label="Mobile navigation">{nav.map(n => <a onClick={() => setMenu(false)} key={n.title} href={n.href}>{n.title}</a>)}<a onClick={() => setMenu(false)} href={apk || '#download'}>Download APK</a></nav>}
      </header>
      <main>
        <section className="hero wrap" aria-labelledby="hero-title">
          <motion.div className="hero-copy" {...fade}>
            <h1 id="hero-title">Your day,<br/><span>all in one place.</span></h1>
            <p>Write your diary, plan your tasks, and<br className="desktop-break"/> track your money with Daylo.</p>
            <a className="primary-button" href={apk || '#download'}><Smartphone size={26} strokeWidth={2.4}/> Download for Android</a>
            <div className="release-meta">{release ? `${release.tag} · ${release.size} MB · Android 7+` : 'Android 7+'}</div>
          </motion.div>
          <motion.div className="device-stage" {...fade} aria-label="Daylo Home and Finance app design previews">
            <div className="device finance-device"><Image src="/images/finance-preview.png" alt="Finance design preview with income, expenses, budgets and reports" fill sizes="(max-width: 700px) 42vw, 24vw" priority/></div>
            <div className="device home-device"><div className="screen-home" role="img" aria-label="Home design preview, with mood tracker, tasks and memories"/></div>
          </motion.div>
        </section>
        <section id="features" className="feature-strip wrap" aria-label="Daylo features">
          {features.map(f => <article key={f.title} className="feature"><f.icon className={f.color} size={56} strokeWidth={1.8}/><div><h2>{f.title}</h2><p>{f.text}</p></div></article>)}
        </section>
      </main>
    </div>
    <section className="details wrap" aria-labelledby="details-title">
      <div className="eyebrow">MAKE ROOM FOR WHAT MATTERS</div>
      <h2 id="details-title">A little more peace of mind.</h2>
      <div className="detail-grid">{more.map(f => <article className="detail-card" key={f.title}><f.icon size={28}/><h3>{f.title}</h3><p>{f.text}</p></article>)}</div>
      <figure className="preview-figure"><Image src="/images/daylo-screens.png" alt="Illustrative Home, Diary, Planner and Settings app screens" width={1774} height={887} sizes="(max-width: 768px) 95vw, 1000px"/><figcaption>Daylo app design previews; actual screens may differ.</figcaption></figure>
    </section>
    <section id="download" className="download-section wrap">
      <div><h2>Bring your day together.</h2><p>Daylo for Android · Android 7 or later</p><p className="availability">{!override ? <a href={release?.notes || latestPage}>Release notes and SHA-256 checksum ↗</a> : apk ? 'Download the APK from the official release link.' : 'Downloads are temporarily unavailable.'}</p>
        {release && <details className="checksum"><summary>Show APK SHA-256</summary><code>{release.sha}</code></details>}
      </div>
      {apk ? <a href={apk} className="primary-button"><ArrowDownToLine/> Download APK</a> : <span className="unavailable" aria-live="polite"><ArrowDownToLine size={20}/> Download coming soon</span>}
    </section>
    <section id="contact" className="contact wrap"><Mail size={30} className="lilac"/><div><h2>Contact & support</h2><p>Questions, feedback or help with Daylo?</p><a href={'mailto:'+supportEmail}>{supportEmail} <ArrowUpRight size={16}/></a></div></section>
    <footer className="footer wrap"><Brand/><p>© {new Date().getFullYear()} Daylo</p><div><a href="/privacy/">Privacy</a><a href="/terms/">Terms</a></div></footer>
  </>;
}
