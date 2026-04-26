import React, { useEffect, useMemo, useRef, useState } from 'react'
import { Helmet, HelmetProvider } from 'react-helmet-async'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import {
  assets,
  contact,
  locales,
  partners,
  portfolio,
  services,
  type Locale,
  whatsappUrl,
} from './content/site'

import { useReducedMotion } from './hooks/useReducedMotion'

gsap.registerPlugin(ScrollTrigger)

// ─── SVG Icons ───────────────────────────────────────────────

function ArrowRight() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path d="M2.5 11.5L11.5 2.5M6 2.5h5.5V8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: string }) {
  const icons: Record<string, React.ReactElement> = {
    arch: (
      <svg viewBox="0 0 40 40" fill="none" aria-hidden="true">
        <path d="M8 32 C8 20 14 10 20 10 C26 10 32 20 32 32" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M4 32 H36" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <circle cx="20" cy="8" r="3" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M14 18 Q20 14 26 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    building: (
      <svg viewBox="0 0 40 40" fill="none" aria-hidden="true">
        <rect x="8" y="12" width="24" height="22" rx="1" stroke="currentColor" strokeWidth="2"/>
        <path d="M8 12 L20 4 L32 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <rect x="14" y="20" width="4" height="4" stroke="currentColor" strokeWidth="1.5"/>
        <rect x="22" y="20" width="4" height="4" stroke="currentColor" strokeWidth="1.5"/>
        <rect x="16" y="28" width="8" height="6" stroke="currentColor" strokeWidth="1.5"/>
      </svg>
    ),
    gift: (
      <svg viewBox="0 0 40 40" fill="none" aria-hidden="true">
        <rect x="6" y="16" width="28" height="18" rx="2" stroke="currentColor" strokeWidth="2"/>
        <rect x="6" y="10" width="28" height="7" rx="1" stroke="currentColor" strokeWidth="2"/>
        <path d="M20 10 V34" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M20 10 C20 10 14 6 14 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M20 10 C20 10 26 6 26 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    palette: (
      <svg viewBox="0 0 40 40" fill="none" aria-hidden="true">
        <path d="M20 6 C12 6 6 12 6 20 C6 28 12 34 20 34 C24 34 24 30 22 28 C20 26 24 22 28 24 C32 26 34 22 34 20 C34 12 28 6 20 6Z" stroke="currentColor" strokeWidth="2"/>
        <circle cx="14" cy="16" r="2" fill="currentColor"/>
        <circle cx="20" cy="12" r="2" fill="currentColor"/>
        <circle cx="26" cy="16" r="2" fill="currentColor"/>
      </svg>
    ),
  }
  return <div className="service-icon">{icons[name] ?? icons.gift}</div>
}


// ─── App ──────────────────────────────────────────────────────

export default function App() {
  const [locale, setLocale] = useState<Locale>('en')
  const [menuOpen, setMenuOpen] = useState(false)
  const [form, setForm] = useState({ name: '', occasion: '', budget: '', phone: '', notes: '' })
  const reducedMotion = useReducedMotion()
  const preloaderRef = useRef<HTMLDivElement>(null)
  const text = locales[locale]
  const dir = locale === 'ar' ? 'rtl' : 'ltr'

  const generalWhatsapp = useMemo(
    () => whatsappUrl(
      locale === 'ar'
        ? 'مرحبًا نجلا، أرغب في الاستفسار عن طلب.'
        : 'Hello Najla Flowers, I would like to inquire about an order.',
    ),
    [locale],
  )

  // ── Preloader ────────────────────────────────────────────────
  useEffect(() => {
    const el = preloaderRef.current
    if (!el) return

    const MIN_MS = reducedMotion ? 0 : 2600
    const start = Date.now()

    if (!reducedMotion) {
      // Draw the infinity stroke
      gsap.fromTo('.pl-path',
        { strokeDashoffset: 1, strokeDasharray: 1 },
        { strokeDashoffset: 0, duration: 1.9, ease: 'power2.inOut', delay: 0.1 },
      )
      // Brand name rises in
      gsap.fromTo('.pl-name',
        { autoAlpha: 0, y: 14 },
        { autoAlpha: 1, y: 0, duration: 0.8, ease: 'power3.out', delay: 1.0 },
      )
      // Dots pulse
      gsap.to('.pl-dot', {
        scaleY: 0.35, repeat: -1, yoyo: true,
        duration: 0.52, ease: 'power1.inOut', stagger: 0.17,
      })
    }

    const dismiss = () => {
      const wait = Math.max(0, MIN_MS - (Date.now() - start))
      setTimeout(() => {
        gsap.to(el, {
          autoAlpha: 0, scale: 1.03, duration: 0.7, ease: 'power2.inOut',
          onComplete: () => { el.style.display = 'none' },
        })
      }, wait)
    }

    if (document.readyState === 'complete') { dismiss() }
    else { window.addEventListener('load', dismiss, { once: true }) }

    // Hard fallback — never block longer than 6s
    const fallback = setTimeout(dismiss, 6000)
    return () => clearTimeout(fallback)
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    document.documentElement.lang = locale
    document.documentElement.dir = dir
  }, [dir, locale])

  useEffect(() => {
    if (reducedMotion) return

    const cursor = document.getElementById('cursor')
    const lenis = new Lenis({ lerp: 0.075, smoothWheel: true, wheelMultiplier: 0.82 })
    let rafId = 0
    const raf = (time: number) => { lenis.raf(time); rafId = requestAnimationFrame(raf) }
    rafId = requestAnimationFrame(raf)
    lenis.on('scroll', ScrollTrigger.update)

    const onMouseMove = (e: MouseEvent) => {
      if (cursor) gsap.to(cursor, { x: e.clientX, y: e.clientY, duration: 0.15, ease: 'power2.out' })
    }
    window.addEventListener('mousemove', onMouseMove)

    const tiltCleanups: (() => void)[] = []

    const ctx = gsap.context(() => {

      // ── Scroll progress bar ────────────────────────────────────
      gsap.to('#scroll-progress', {
        scaleX: 1, ease: 'none',
        scrollTrigger: { start: 'top top', end: 'bottom bottom', scrub: 0.15 },
      })

      // ── Generic data-reveal elements ───────────────────────────
      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
        if (el.closest('#hero')) return
        gsap.fromTo(el,
          { autoAlpha: 0, y: 28 },
          { autoAlpha: 1, y: 0, duration: 0.9, ease: 'power4.out',
            scrollTrigger: { trigger: el, start: 'top 87%', once: true } },
        )
      })

      // ── data-parallax depth layers ─────────────────────────────
      gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((el) => {
        const depth = Number(el.dataset.parallax || 8)
        gsap.to(el, {
          yPercent: -depth, ease: 'none',
          scrollTrigger: { trigger: el.closest('section') || el, start: 'top bottom', end: 'bottom top', scrub: 1 },
        })
      })

      // ── Hero: text floats up on scroll ─────────────────────────
      gsap.to('.hero-copy', {
        yPercent: 28, autoAlpha: 0, ease: 'none',
        scrollTrigger: { trigger: '#hero', start: 'top top', end: '70% top', scrub: 1.2 },
      })
      gsap.to('.hero-overlay', {
        opacity: 0.92, ease: 'none',
        scrollTrigger: { trigger: '#hero', start: 'top top', end: '50% top', scrub: 1 },
      })

      // ── Hero entrance ─────────────────────────────────────────
      gsap.fromTo(
        ['.hero-h1', '.hero-sub', '.hero-actions'],
        { autoAlpha: 0, y: 36 },
        { autoAlpha: 1, y: 0, duration: 1.05, ease: 'power4.out', stagger: 0.14, delay: 0.25 },
      )
      gsap.fromTo(
        '.hero-underline path',
        { strokeDashoffset: 300, strokeDasharray: 300 },
        { strokeDashoffset: 0, duration: 1.4, ease: 'power2.out', delay: 0.85 },
      )

      // ── About images: different depth parallax ─────────────────
      gsap.to('.about-img-1', {
        yPercent: -14, ease: 'none',
        scrollTrigger: { trigger: '#about', start: 'top bottom', end: 'bottom top', scrub: 1 },
      })
      gsap.to('.about-img-2', {
        yPercent: -6, ease: 'none',
        scrollTrigger: { trigger: '#about', start: 'top bottom', end: 'bottom top', scrub: 1.6 },
      })

      // ── Service cards: stagger fade-up only (tilt handles 3D separately) ──
      gsap.utils.toArray<HTMLElement>('.service-card').forEach((card, i) => {
        gsap.fromTo(card,
          { autoAlpha: 0, y: 48 },
          { autoAlpha: 1, y: 0, duration: 0.85, ease: 'power3.out',
            scrollTrigger: { trigger: card, start: 'top 93%', once: true },
            delay: i * 0.1,
            clearProps: 'y' },   // clear y after reveal so tilt has clean slate
        )
      })

      // ── Portfolio items: stagger scale-up ─────────────────────
      gsap.utils.toArray<HTMLElement>('.portfolio-item').forEach((item, i) => {
        gsap.fromTo(item,
          { autoAlpha: 0, y: 44, scale: 0.93 },
          { autoAlpha: 1, y: 0, scale: 1, duration: 0.9, ease: 'power3.out',
            scrollTrigger: { trigger: item, start: 'top 92%', once: true },
            delay: (i % 3) * 0.11 },
        )
      })

      // ── Partners: stagger fade-in (no x to avoid conflict with scroll) ─
      gsap.utils.toArray<HTMLElement>('.partner-card').forEach((card, i) => {
        if (i >= 8) return
        gsap.fromTo(card,
          { autoAlpha: 0, y: 20 },
          { autoAlpha: 1, y: 0, duration: 0.6, ease: 'power3.out', clearProps: 'y',
            scrollTrigger: { trigger: '.partners-section', start: 'top 85%', once: true },
            delay: i * 0.07 },
        )
      })

      // ── Section headings glide up (h2 only, not containers) ───
      gsap.utils.toArray<HTMLElement>('section:not(#hero) h2').forEach((el) => {
        if (el.closest('[data-reveal]')) return   // already handled by data-reveal
        gsap.fromTo(el,
          { y: 24 },
          { y: 0, ease: 'power2.out', clearProps: 'y',
            scrollTrigger: { trigger: el, start: 'top 88%', end: 'top 60%', scrub: 0.5, once: true } },
        )
      })

      // ── Marquee speed up on scroll ─────────────────────────────
      ScrollTrigger.create({
        trigger: '.marquee-section',
        start: 'top bottom', end: 'bottom top',
        onUpdate: (self) => {
          const track = document.querySelector('.marquee-track') as HTMLElement | null
          if (track) {
            const spd = 28 + self.getVelocity() * 0.01
            track.style.animationDuration = `${Math.max(10, Math.min(40, 38 - Math.abs(spd * 0.2)))}s`
          }
        },
      })

      // ── Nav: deepen shadow on scroll ──────────────────────────
      ScrollTrigger.create({
        start: 'top -60px',
        onUpdate: (self) => {
          const nav = document.querySelector('.floating-nav') as HTMLElement | null
          if (!nav) return
          nav.style.boxShadow = self.progress > 0
            ? '0 8px 40px rgba(74,21,75,0.18)'
            : ''
        },
      })

      // ── Magnetic buttons ───────────────────────────────────────
      document.querySelectorAll<HTMLElement>('[data-magnetic]').forEach((el) => {
        el.addEventListener('mousemove', (e) => {
          const rect = el.getBoundingClientRect()
          gsap.to(el, { x: (e.clientX - rect.left - rect.width / 2) * 0.3, y: (e.clientY - rect.top - rect.height / 2) * 0.3, duration: 0.4, ease: 'power2.out' })
        })
        el.addEventListener('mouseleave', () => gsap.to(el, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1, 0.3)' }))
      })
    })

    // ── Counter animation for about values ─────────────────────
    gsap.utils.toArray<HTMLElement>('[data-count]').forEach((el) => {
      const raw = el.dataset.count || '0'
      const num = parseInt(raw.replace(/\D/g, ''))
      if (!num) return
      const prefix = raw.startsWith('+') ? '+' : ''
      const suffix = raw.endsWith('+') ? '+' : raw.endsWith('%') ? '%' : ''
      const counter = { n: 0 }
      ScrollTrigger.create({
        trigger: el, start: 'top 88%', once: true,
        onEnter: () => {
          gsap.to(counter, {
            n: num, duration: 2, ease: 'power2.out',
            onUpdate: () => { el.textContent = prefix + Math.round(counter.n) + suffix },
          })
        },
      })
    })

    // 3D Tilt on service cards — overwrite prevents conflict with scroll reveal
    document.querySelectorAll<HTMLElement>('.service-card').forEach((card) => {
      const onMove = (e: MouseEvent) => {
        const rect = card.getBoundingClientRect()
        const x = (e.clientX - rect.left) / rect.width - 0.5
        const y = (e.clientY - rect.top) / rect.height - 0.5
        gsap.to(card, { rotateY: x * 12, rotateX: -y * 12, transformPerspective: 1000, duration: 0.45, ease: 'power2.out', overwrite: 'auto' })
      }
      const onLeave = () => gsap.to(card, { rotateX: 0, rotateY: 0, duration: 0.75, ease: 'elastic.out(1, 0.35)', overwrite: 'auto' })
      card.addEventListener('mousemove', onMove)
      card.addEventListener('mouseleave', onLeave)
      tiltCleanups.push(() => { card.removeEventListener('mousemove', onMove); card.removeEventListener('mouseleave', onLeave) })
    })

    return () => {
      ctx.revert()
      lenis.destroy()
      cancelAnimationFrame(rafId)
      window.removeEventListener('mousemove', onMouseMove)
      ScrollTrigger.getAll().forEach((t) => t.kill())
      tiltCleanups.forEach((fn) => fn())
    }
  }, [locale, reducedMotion])

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' })
    setMenuOpen(false)
  }

  const navLinks = [
    { id: 'about',    label: text.nav.about },
    { id: 'services', label: text.nav.services },
    { id: 'work',     label: text.nav.work },
    { id: 'contact',  label: text.nav.contact },
  ]

  const handleInquiry = (e: React.FormEvent) => {
    e.preventDefault()
    const t = text.contact.form
    const msg = locale === 'ar'
      ? `*استفسار من موقع نجلا للورود*\n\n${t.name}: ${form.name}\n${t.occasion}: ${form.occasion}\n${t.budget}: ${form.budget}\n${t.phone}: ${form.phone}\n${t.notes}: ${form.notes}`
      : `*Inquiry from Najla Flowers website*\n\n${t.name}: ${form.name}\n${t.occasion}: ${form.occasion}\n${t.budget}: ${form.budget}\n${t.phone}: ${form.phone}\n${t.notes}: ${form.notes}`
    window.open(whatsappUrl(msg), '_blank')
  }

  return (
    <HelmetProvider>
      <Helmet>
        <title>{text.seo.title}</title>
        <meta name="description" content={text.seo.description} />
        <meta name="theme-color" content="#3D1140" />
        <link rel="canonical" href="https://najlaflowers.com/" />
        <meta property="og:title" content={text.seo.title} />
        <meta property="og:description" content={text.seo.description} />
        <meta property="og:type" content="website" />
        <meta property="og:locale" content={locale === 'ar' ? 'ar_SA' : 'en_US'} />
      </Helmet>

      <div id="scroll-progress" aria-hidden="true" />
      <div id="cursor" aria-hidden="true" />

      {/* ── PRELOADER ──────────────────────────────────────── */}
      <div className="preloader" ref={preloaderRef} aria-label="Loading" role="status">
        <div className="pl-inner">
          <svg className="pl-infinity" viewBox="0 0 200 96" fill="none" aria-hidden="true">
            <defs>
              <linearGradient id="plGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%"   stopColor="#E6D7FF" />
                <stop offset="45%"  stopColor="#AB47BC" />
                <stop offset="100%" stopColor="#4A154B" />
              </linearGradient>
            </defs>
            <path
              className="pl-path"
              pathLength="1"
              d="M100,48 C110,20 138,4 159,4 C183,4 198,24 198,48 C198,72 183,92 159,92 C138,92 110,76 100,48 C90,20 62,4 41,4 C17,4 2,24 2,48 C2,72 17,92 41,92 C62,92 90,76 100,48 Z"
              stroke="url(#plGrad)"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
          </svg>

          <p className="pl-name" aria-live="polite">
            <span className="pl-name-ar">ورد نجلاء</span>
            <span className="pl-name-en">Najla Flowers</span>
          </p>

          <div className="pl-dots" aria-hidden="true">
            <span className="pl-dot" />
            <span className="pl-dot" />
            <span className="pl-dot" />
          </div>
        </div>
      </div>

      <div className="site-shell" dir={dir}>

        {/* ── NAV ─────────────────────────────────────────── */}
        <header className="floating-nav" aria-label="Primary navigation">
          <button className="brand-lockup" type="button" onClick={() => scrollTo('hero')} aria-label="ورد نجلاء Najla Flowers home">
            <img src={assets.logo} alt="ورد نجلاء" className="nav-logo-img" onError={(e) => { (e.target as HTMLImageElement).style.display = 'none' }} />
            <span className="brand-text">
              <strong>ورد نجلاء</strong>
              <small>Najla Flowers</small>
            </span>
          </button>

          <nav className="desktop-links" aria-label="Site sections">
            {navLinks.map((link) => (
              <button key={link.id} type="button" onClick={() => scrollTo(link.id)}>{link.label}</button>
            ))}
          </nav>

          <div className="nav-actions">
            <a className="nav-cta" href={generalWhatsapp} target="_blank" rel="noreferrer" data-magnetic>
              {text.hero.primaryCta}
            </a>
            <button className="lang-toggle" type="button" onClick={() => setLocale((c) => (c === 'en' ? 'ar' : 'en'))} aria-label="Toggle language">
              {locale === 'en' ? 'عربي' : 'EN'}
            </button>
            <button className={`menu-toggle ${menuOpen ? 'is-open' : ''}`} type="button" onClick={() => setMenuOpen((v) => !v)} aria-expanded={menuOpen} aria-label="Toggle menu">
              <span /><span />
            </button>
          </div>
        </header>

        {/* ── MOBILE MENU ──────────────────────────────────── */}
        <div className={`mobile-menu ${menuOpen ? 'is-open' : ''}`} aria-hidden={!menuOpen}>
          {navLinks.map((link, i) => (
            <button key={link.id} type="button" onClick={() => scrollTo(link.id)} style={{ transitionDelay: `${i * 70 + 80}ms` }}>
              {link.label}
            </button>
          ))}
        </div>

        <main>

          {/* ── 1. HERO ──────────────────────────────────────── */}
          <section id="hero" className="hero-section">
            <div className="hero-video-wrap" aria-hidden="true">
              <iframe
                src="https://www.youtube.com/embed/gOIrAvrynVk?autoplay=1&mute=1&controls=0&loop=1&playlist=gOIrAvrynVk&playsinline=1&rel=0&showinfo=0"
                className="hero-video-iframe"
                allow="autoplay; encrypted-media"
                title=""
              />
            </div>
            <div className="hero-overlay" aria-hidden="true" />
            <div className="hero-copy">
              <h1 className="hero-h1">
                {text.hero.headline1}{' '}
                <span className="hero-h1-highlighted">
                  {text.hero.headline2}
                  <svg className="hero-underline" viewBox="0 0 200 12" preserveAspectRatio="none" aria-hidden="true">
                    <path d="M2 8 C40 4, 80 10, 120 6 C160 2, 180 9, 198 6" />
                  </svg>
                </span>
              </h1>
              <p className="hero-sub">{text.hero.subheadline}</p>
              <div className="hero-actions">
                <a className="btn-primary" href={generalWhatsapp} target="_blank" rel="noreferrer" data-magnetic>
                  <span>{text.hero.primaryCta}</span>
                  <ArrowRight />
                </a>
                <button className="btn-outline-light" type="button" onClick={() => scrollTo('work')}>
                  {text.hero.secondaryCta}
                </button>
              </div>
            </div>
          </section>

          {/* ── 2. ABOUT ─────────────────────────────────────── */}
          <section id="about" className="about-section">
            <div className="section-container">
              <div className="about-grid">
                <div className="about-copy">
                  <p className="eyebrow eyebrow-light" data-reveal>{text.about.eyebrow}</p>
                  <h2 className="about-h2" data-reveal>{text.about.title}</h2>
                  <p className="about-body" data-reveal>{text.about.body}</p>
                  <div className="about-values" data-reveal>
                    {([text.about.value1, text.about.value2, text.about.value3] as { num: string; label: string }[]).map((v) => (
                      <div className="about-value-item" key={v.label}>
                        <strong data-count={v.num}>{v.num}</strong>
                        <span>{v.label}</span>
                      </div>
                    ))}
                  </div>
                  <a className="btn-outline-light" href={generalWhatsapp} target="_blank" rel="noreferrer" data-magnetic data-reveal>
                    <span>{text.about.cta}</span>
                    <ArrowRight />
                  </a>
                </div>
                <div className="about-images">
                  <div className="about-img-1" data-parallax="4" style={{ backgroundImage: `url(${assets.about1})` }} />
                  <div className="about-img-2" data-parallax="7" style={{ backgroundImage: `url(${assets.about2})` }} />
                </div>
              </div>
            </div>
          </section>

          {/* ── 3. MARQUEE ───────────────────────────────────── */}
          <div className="marquee-section">
            <div className="marquee-wrapper" aria-hidden="true">
              <div className="marquee-track">
                {[...assets.marquee, ...assets.marquee].map((src, i) => (
                  <div className="marquee-item" key={i}>
                    <img src={src} alt="" />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ── 4. SERVICES ──────────────────────────────────── */}
          <section id="services" className="services-section">
            <div className="section-container">
              <p className="eyebrow" data-reveal>{text.services.eyebrow}</p>
              <h2 className="section-h2" data-reveal>{text.services.title}</h2>
              <div className="services-grid">
                {services.map((svc) => (
                  <div className="service-card" key={svc.id} style={{ '--card-gradient': svc.gradient } as React.CSSProperties}>
                    <ServiceIcon name={svc.icon} />
                    <h3>{svc.title[locale]}</h3>
                    <p>{svc.desc[locale]}</p>
                    <a className="service-card-cta" href={whatsappUrl(svc.cta[locale])} target="_blank" rel="noreferrer">
                      {svc.cta[locale]} <ArrowRight />
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ── 5. PORTFOLIO ─────────────────────────────────── */}
          <section id="work" className="portfolio-section">
            <div className="section-container">
              <p className="eyebrow" data-reveal>{text.portfolio.eyebrow}</p>
              <h2 className="section-h2" data-reveal>{text.portfolio.title}</h2>
              <div className="portfolio-grid">
                {portfolio.map((item, i) => (
                  <div className={`portfolio-item ${i === 0 || i === 3 ? 'portfolio-item--wide' : ''}`} key={item.id}>
                    <div className="portfolio-item-img" style={{ backgroundImage: `url(${item.image})` }} />
                    <div className="portfolio-item-info">
                      <span className="portfolio-item-cat">{item.category[locale]}</span>
                      <h3>{item.title[locale]}</h3>
                    </div>
                  </div>
                ))}
              </div>
              <div style={{ textAlign: 'center', marginTop: '3rem' }} data-reveal>
                <a className="btn-primary" href={generalWhatsapp} target="_blank" rel="noreferrer" data-magnetic>
                  <span>{text.portfolio.cta}</span>
                  <ArrowRight />
                </a>
              </div>
            </div>
          </section>

          {/* ── 6. PARTNERS ──────────────────────────────────── */}
          <section className="partners-section">
            <div className="section-container">
              <p className="eyebrow eyebrow-light" data-reveal>{text.partners.eyebrow}</p>
              <h2 className="partners-h2" data-reveal>{text.partners.title}</h2>
            </div>
            <div className="partners-track" aria-label="Partners">
              {[...partners, ...partners].map((p, i) => (
                <div className="partner-card" key={i} aria-hidden={i >= partners.length}>
                  <strong>{locale === 'ar' ? p.nameAr : p.name}</strong>
                </div>
              ))}
            </div>
          </section>

          {/* ── 7. CONTACT ───────────────────────────────────── */}
          <section id="contact" className="contact-section">
            <div className="section-container">
              <p className="eyebrow eyebrow-light" data-reveal>{text.contact.eyebrow}</p>
              <h2 className="contact-h2" data-reveal>{text.contact.title}</h2>
              <p className="contact-sub" data-reveal>{text.contact.subtitle}</p>

              <div className="contact-grid">
                {/* Form */}
                <form className="inquiry-form" onSubmit={handleInquiry} data-reveal>
                  <div className="form-row">
                    <label>{text.contact.form.name}
                      <input type="text" placeholder={text.contact.form.namePh} value={form.name}
                        onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} required />
                    </label>
                    <label>{text.contact.form.phone}
                      <input type="tel" placeholder={text.contact.form.phonePh} value={form.phone}
                        onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))} />
                    </label>
                  </div>
                  <div className="form-row">
                    <label>{text.contact.form.occasion}
                      <input type="text" placeholder={text.contact.form.occasionPh} value={form.occasion}
                        onChange={(e) => setForm((f) => ({ ...f, occasion: e.target.value }))} required />
                    </label>
                    <label>{text.contact.form.budget}
                      <input type="text" placeholder={text.contact.form.budgetPh} value={form.budget}
                        onChange={(e) => setForm((f) => ({ ...f, budget: e.target.value }))} />
                    </label>
                  </div>
                  <label>{text.contact.form.notes}
                    <textarea placeholder={text.contact.form.notesPh} value={form.notes} rows={4}
                      onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))} />
                  </label>
                  <button type="submit" className="btn-primary btn-lg" data-magnetic>
                    <span>{text.contact.form.submit}</span>
                    <ArrowRight />
                  </button>
                  <p className="form-note">{text.contact.or}</p>
                  <div className="contact-direct">
                    <a href={generalWhatsapp} target="_blank" rel="noreferrer" className="contact-direct-link">WhatsApp</a>
                    <span>·</span>
                    <a href={`mailto:${contact.email}`} className="contact-direct-link">{contact.email}</a>
                    <span>·</span>
                    <a href={`tel:${contact.phone.replace(/\s/g, '')}`} className="contact-direct-link">{contact.phone}</a>
                  </div>
                </form>

                {/* Map + info */}
                <div className="contact-map-col" data-reveal>
                  <p className="contact-map-label">{text.contact.map}</p>
                  <div className="contact-map-wrap">
                    <iframe
                      title="Najla Flowers location"
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d115957.88441855408!2d46.5494723!3d24.6877025!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e2f03890d489399%3A0xba974d1c98e79fd5!2sRiyadh%20Saudi%20Arabia!5e0!3m2!1sen!2ssa!4v1700000000000"
                      width="100%" height="100%"
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                  </div>
                  <div className="contact-address">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <path d="M8 1.5a4.5 4.5 0 0 1 4.5 4.5c0 3.5-4.5 9-4.5 9S3.5 9.5 3.5 6A4.5 4.5 0 0 1 8 1.5Z" stroke="currentColor" strokeWidth="1.2"/>
                      <circle cx="8" cy="6" r="1.5" stroke="currentColor" strokeWidth="1.2"/>
                    </svg>
                    <span>{locale === 'ar' ? contact.address.ar : contact.address.en}</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ── FOOTER ───────────────────────────────────────── */}
          <footer className="site-footer">
            <div className="footer-inner">
              <div className="footer-brand">
                <img src={assets.logo} alt="ورد نجلاء" className="footer-logo" onError={(e) => { (e.target as HTMLImageElement).style.display = 'none' }} />
                <strong>ورد نجلاء – Najla Flowers</strong>
                <p>{text.footer.tagline}</p>
              </div>
              <div className="footer-col">
                <h4>{text.footer.navTitle}</h4>
                <ul>
                  {navLinks.map((link) => (
                    <li key={link.id}><button type="button" onClick={() => scrollTo(link.id)}>{link.label}</button></li>
                  ))}
                </ul>
              </div>
              <div className="footer-col">
                <h4>{text.footer.contactTitle}</h4>
                <ul>
                  <li><a href={generalWhatsapp} target="_blank" rel="noreferrer">WhatsApp</a></li>
                  <li><a href={`mailto:${contact.email}`}>{contact.email}</a></li>
                  <li><a href={contact.instagram} target="_blank" rel="noreferrer">Instagram</a></li>
                  <li><a href={`tel:${contact.phone.replace(/\s/g, '')}`}>{contact.phone}</a></li>
                </ul>
              </div>
            </div>
            <p className="footer-bottom">{text.footer.copyright}</p>
          </footer>

        </main>
      </div>
    </HelmetProvider>
  )
}
