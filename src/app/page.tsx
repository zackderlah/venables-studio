'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import HeroVantaBackground from '@/components/hero/HeroVantaBackground';
import CursorTrail from '@/components/CursorTrail';
import ButterflyFollower from '@/components/ButterflyFollower';


function useRevealOnScroll(options = {}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  const { threshold = 0.1, rootMargin = '0px 0px -5% 0px', delay = 0 } = options;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            setVisible(true);
          }, delay);
          io.disconnect();
        }
      },
      { threshold, rootMargin }
    );

    io.observe(el);
    return () => io.disconnect();
  }, [threshold, rootMargin, delay]);

  return { ref, visible };
}

function Reveal({ children, style = undefined, stagger = false }) {
  const { ref, visible } = useRevealOnScroll();
  return (
    <div
      ref={ref}
      className={`reveal${stagger ? ' reveal-stagger' : ''}${visible ? ' is-visible' : ''}`}
      style={style}
    >
      {children}
    </div>
  );
}

export default function Home() {
  const [isOverHero, setIsOverHero] = useState(false);
  const [selectedWork, setSelectedWork] = useState(null);
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [scrollPercent, setScrollPercent] = useState(0);
  const [headerLightBg, setHeaderLightBg] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isShowcaseHover, setIsShowcaseHover] = useState(false);
  const [showcaseCursor, setShowcaseCursor] = useState({ x: 0, y: 0 });
  const heroRef = useRef(null);
  const aboutRef = useRef<HTMLElement | null>(null);
  const venablesTextRef = useRef<HTMLSpanElement | null>(null);
  const titlePad = '\u00A0\u00A0\u00A0\u00A0\u00A0'; // five non-breaking spaces

  // Scroll to top on refresh/mount, or scroll to hash section when navigating with hash (e.g. from packages page)
  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      const el = document.querySelector(hash);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, []);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;

    const handleMouseEnter = () => setIsOverHero(true);
    const handleMouseLeave = () => setIsOverHero(false);

    hero.addEventListener('mouseenter', handleMouseEnter);
    hero.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      hero.removeEventListener('mouseenter', handleMouseEnter);
      hero.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  // Header color + active section tracking
  useEffect(() => {
    const sectionIds = ['home', 'about', 'services', 'selected', 'contact'];
    const update = () => {
      const about = aboutRef.current;
      if (about) {
        const rect = about.getBoundingClientRect();
        const headerHeight = 56;
        const isOverLight = rect.top < headerHeight && rect.bottom > 0;
        setHeaderLightBg(isOverLight);
      }

      let current = 'home';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 80) current = id;
        }
      }
      setActiveSection(current);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  // Scroll progress (0% → 100%)
  useEffect(() => {
    let raf = 0;

    const update = () => {
      raf = 0;
      const doc = document.documentElement;
      const max = Math.max(1, doc.scrollHeight - window.innerHeight);
      const pct = Math.round((window.scrollY / max) * 100);
      setScrollPercent(Math.min(100, Math.max(0, pct)));
    };

    const onScroll = () => {
      if (raf) return;
      raf = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  // Handle Escape key to close popup
  useEffect(() => {
    if (!isPopupOpen) return;

    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        setIsPopupOpen(false);
        document.body.style.overflow = ''; // Restore scrolling
        setTimeout(() => setSelectedWork(null), 500);
      }
    };

    window.addEventListener('keydown', handleEscape);
    return () => {
      window.removeEventListener('keydown', handleEscape);
    };
  }, [isPopupOpen]);

  const works = useMemo(
    () => [
      {
        title: 'Velocity Sports Club',
        desc: 'A modern sports club website featuring premium facilities, membership options, and seamless booking experiences. Designed to showcase the club\'s commitment to excellence and community.',
        year: '2024',
        image: '/images/sportsclub/velocity-sports-club.png',
        gallery: [
          '/images/sportsclub/localhost_5173_ (1).png',
          '/images/sportsclub/localhost_5173_ (2).png',
          '/images/sportsclub/localhost_5173_ (3).png',
          '/images/sportsclub/localhost_5173_ (4).png',
        ],
        extendedDesc: 'Velocity Sports Club represents a comprehensive digital experience for a premium sports facility. The website features an intuitive booking system, detailed facility information, membership tiers, and a modern design that reflects the club\'s commitment to excellence. Built with performance and user experience in mind.',
        technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
        link: '#',
      },
      {
        title: 'Brew & Co Cafe',
        desc: 'A warm cafe website with a clean, inviting layout—highlighting signature drinks, menu highlights, and a cozy in-store vibe.',
        year: '2024',
        image: '/images/cafe/bbf5d893-77bd-4049-9235-d0bd1730576e.png',
        gallery: [
          '/images/cafe/bbf5d893-77bd-4049-9235-d0bd1730576e.png',
          '/images/cafe/localhost_5174_ (1).png',
          '/images/cafe/localhost_5174_about.html.png',
          '/images/cafe/localhost_5174_menu.html.png',
        ],
        extendedDesc:
          'Brew & Co is a cafe concept focused on a calm, friendly experience—clear navigation, airy spacing, and a menu-forward structure that makes it easy to browse, visit, and order.',
        technologies: ['Next.js', 'React', 'CSS'],
        link: '#',
      },
      {
        title: 'Liminal Photography',
        desc: 'A photography portfolio built around quiet typography, minimal UI, and immersive image presentation.',
        year: '2024',
        image: '/images/photography/ChatGPT Image Jan 28, 2026, 04_45_08 PM.png',
        gallery: [
          '/images/photography/ChatGPT Image Jan 28, 2026, 04_45_08 PM.png',
          '/images/photography/2026-01-28 16_41_50-.png',
          '/images/photography/localhost_8080_ (2).png',
        ],
        extendedDesc:
          'Liminal Photography is a portfolio concept that puts imagery first: restrained UI, careful spacing, and a gallery flow designed to feel calm and premium.',
        technologies: ['Next.js', 'React', 'CSS'],
        link: '#',
      },
      {
        title: 'Aura Fitness',
        desc: 'A high-energy gym landing page with bold messaging, clear membership CTAs, and a strong visual system.',
        year: '2024',
        image: '/images/gym/9d867439-44fe-4e2d-a7bd-6b538e08c0a8 (1).png',
        gallery: [
          '/images/gym/9d867439-44fe-4e2d-a7bd-6b538e08c0a8 (1).png',
          '/images/gym/localhost_5174_ (2).png',
          '/images/gym/localhost_5174_ (3).png',
          '/images/gym/localhost_5174_ (4).png',
          '/images/gym/localhost_5174_ (5).png',
          '/images/gym/localhost_5174_ (6).png',
        ],
        extendedDesc:
          'Aura Fitness is a concept site built around punchy hierarchy and fast scanning. The experience focuses on clear navigation, training/program highlights, and conversion-friendly CTAs—while keeping the layout minimal and confident.',
        technologies: ['Next.js', 'React', 'CSS'],
        link: '#',
      },
      {
        title: 'Venaverse',
        desc: 'A media reviewing platform for discovering, rating, and sharing thoughts on films, shows, and more.',
        year: '2026',
        image: '/images/venaverse/6486b9c8-809b-408a-8b52-48d889446257.png',
        gallery: [
          '/images/venaverse/6486b9c8-809b-408a-8b52-48d889446257.png',
          '/images/venaverse/2026-01-28 16_57_12-.png',
          '/images/venaverse/2026-01-28 16_58_04-vena_verse - Thorium.png',
          '/images/venaverse/2026-01-28 16_58_54-vena_verse - Thorium.png',
          '/images/venaverse/2026-01-28 16_59_29-.png',
          '/images/venaverse/2026-01-28 16_59_45-.png',
          '/images/venaverse/2026-01-28 17_00_22-.png',
        ],
        extendedDesc:
          'Venaverse is a media review experience designed for quick logging and thoughtful discovery. Users can create posts, assign categories, add creators, track years, and rate titles—wrapped in a clean, modern UI with a community-forward feel.',
        technologies: ['Next.js', 'React', 'TypeScript', 'CSS'],
        link: '#',
      },
    ],
    []
  );

  const handleWorkClick = (work) => {
    setSelectedWork(work);
    // Use setTimeout to ensure state update triggers animation
    setTimeout(() => setIsPopupOpen(true), 10);
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
  };

  const handleClosePopup = () => {
    setIsPopupOpen(false);
    document.body.style.overflow = ''; // Restore scrolling
    setTimeout(() => setSelectedWork(null), 700); // Clear after animation completes
  };

  return (
    <div style={{ width: '100%', minHeight: '100vh', background: '#111111' }}>
      {/* Sticky Header */}
      <header
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100000,
          height: 56,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 40px',
          color: headerLightBg ? '#111' : '#fff',
          background: 'transparent',
          transition: 'color 0.2s ease',
          backdropFilter: 'none',
          WebkitBackdropFilter: 'none',
          borderBottom: 'none',
          pointerEvents: 'auto',
        }}
      >
        <div style={{ flex: 1, display: 'flex', alignItems: 'center' }}>
          <a
            href="#home"
            style={{
              color: 'inherit',
              textDecoration: 'none',
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              opacity: 0.95,
            }}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              style={{ flexShrink: 0 }}
            >
              <path
                d="M12 12C10.5 9.5 7 6.5 3 5c0 0-0.5 4.5 3 7.5C9.5 15.5 12 14 12 12z"
                fill="currentColor"
                opacity="0.85"
              />
              <path
                d="M12 12C13.5 9.5 17 6.5 21 5c0 0 0.5 4.5-3 7.5-3.5 3-6 1.5-6-0.5z"
                fill="currentColor"
                opacity="0.6"
              />
              <path
                d="M12 12c-1 2.5-3 5.5-6.5 7.5 0 0 3.5 0.5 5.5-2 1-1.2 1-3.5 1-5.5z"
                fill="currentColor"
                opacity="0.7"
              />
              <path
                d="M12 12c1 2.5 3 5.5 6.5 7.5 0 0-3.5 0.5-5.5-2-1-1.2-1-3.5-1-5.5z"
                fill="currentColor"
                opacity="0.5"
              />
            </svg>
            <span style={{ fontSize: 11, letterSpacing: '0.16em', textTransform: 'uppercase' as const }}>
              Butterfly Studio
            </span>
          </a>
        </div>

        <nav
          style={{
            flex: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 18,
            fontSize: 12,
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            opacity: 0.9,
          }}
        >
          {[
            { href: '#home', label: 'HOME', id: 'home' },
            { href: '#about', label: 'ABOUT', id: 'about' },
            { href: '#services', label: 'SERVICES', id: 'services' },
            { href: '/packages', label: 'PACKAGES', id: 'packages', isLink: true },
            { href: '#selected', label: 'SHOWCASE', id: 'selected' },
            { href: '#contact', label: 'CONTACT', id: 'contact' },
          ].map((item) => {
            const isActive = activeSection === item.id;
            const style = {
              color: isActive ? '#5da3b9' : 'inherit',
              textDecoration: 'none' as const,
              transition: 'color 0.2s ease',
              opacity: isActive ? 1 : undefined,
            };
            return item.isLink ? (
              <Link key={item.id} href={item.href} style={style}>
                ({item.label})
              </Link>
            ) : (
              <a key={item.id} href={item.href} style={style}>
                ({item.label})
              </a>
            );
          })}
        </nav>

        <div style={{ flex: 1, display: 'flex', justifyContent: 'flex-end', fontSize: 12, letterSpacing: '0.06em', opacity: 0.9 }}>
          {scrollPercent}%
        </div>
      </header>

      {/* Cursor Trail - only when NOT over hero */}
      <CursorTrail isActive={!isOverHero} />

      {/* Hover-follow view pill (shows only while hovering a showcase tile) */}
      <div
        className={`showcase-follow-pill${isShowcaseHover ? ' is-active' : ''}`}
        style={{
          left: showcaseCursor.x + 60 + 18, // cursor ring radius (~60px) + gap
          top: showcaseCursor.y,
        }}
        aria-hidden="true"
      >
        (VIEW →)
      </div>

      {/* HERO */}
      <section
        ref={heroRef}
        id="home"
        style={{
          width: '100%',
          height: '100vh',
          position: 'relative',
          overflow: 'hidden',
          background: '#111111',
        }}
      >
        <div className="hero-entrance-bg" style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
          <HeroVantaBackground />
        </div>

        <div
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 10,
            color: '#fff',
            padding: '72px 40px 28px',
            display: 'flex',
            flexDirection: 'column',
            pointerEvents: 'none',
          }}
        >
          {/* Hero title */}
          <div
            style={{
              flex: 1,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <div
              style={{
                width: '100%',
                maxWidth: 1600,
                textTransform: 'uppercase',
                fontWeight: 700,
                fontFamily: 'var(--font-neue-montreal-bold), -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                lineHeight: 0.9,
                letterSpacing: '-0.04em',
                fontSize: 'clamp(64px, 9vw, 160px)',
              }}
            >
                     <div
                       style={{
                         display: 'flex',
                         flexDirection: 'column',
                         alignItems: 'center',
                         textAlign: 'center',
                       }}
                     >
                       <div
                         className="hero-entrance-child hero-entrance-child-1"
                       >
                         <span ref={venablesTextRef} style={{ display: 'block' }}>
                           Butterfly
                         </span>
                       </div>
                       <div
                         className="hero-entrance-child hero-entrance-child-2"
                       >
                         STUDIO
                       </div>
                       <div
                         className="hero-entrance-child hero-entrance-child-3"
                         style={{
                           marginTop: 'clamp(12px, 1.5vw, 24px)',
                           fontFamily:
                             'var(--font-neue-montreal), -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                           fontWeight: 400,
                           fontSize: 'clamp(14px, 1.6vw, 20px)',
                           lineHeight: 1.4,
                           letterSpacing: '-0.01em',
                           opacity: 0.55,
                           color: '#fff',
                           mixBlendMode: 'difference',
                           isolation: 'isolate',
                           maxWidth: 600,
                         }}
                       >
                         Creating Websites for Melbourne Businesses — Built Fast, Hosted Properly, Maintained Monthly.
                       </div>
                     </div>
            </div>
          </div>

          {/* CTA buttons */}
          <div
            className="hero-entrance-child hero-entrance-child-4"
            style={{
              display: 'flex',
              justifyContent: 'center',
              marginTop: 'clamp(28px, 3vw, 44px)',
              pointerEvents: 'auto',
            }}
          >
            <a
              href="#contact"
              style={{
                display: 'inline-block',
                padding: '12px 24px',
                background: '#fff',
                color: '#000',
                textDecoration: 'none',
                fontSize: 11,
                fontWeight: 500,
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                transition: 'opacity 400ms cubic-bezier(0.16, 1, 0.3, 1)',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.opacity = '0.85')}
              onMouseLeave={(e) => (e.currentTarget.style.opacity = '1')}
            >
              Book a Call
            </a>
          </div>

          {/* Scroll hint */}
          <div
            className="hero-entrance-child hero-entrance-child-5"
            style={{
              fontSize: 12,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              pointerEvents: 'none',
              alignSelf: 'flex-start',
            }}
          >
            <span style={{ opacity: 0.7 }}>Scroll</span>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section
        ref={aboutRef}
        id="about"
        style={{
          background: '#f5f5f5',
          color: '#111',
          position: 'relative',
          overflow: 'hidden',
          padding: 'clamp(80px, 12vw, 160px) clamp(40px, 6vw, 120px) clamp(16px, 2vw, 28px) clamp(40px, 6vw, 120px)',
        }}
      >
        <ButterflyFollower containerRef={aboutRef} />
        <div style={{ maxWidth: 1400, margin: '0 auto', position: 'relative', zIndex: 2 }}> 
          <Reveal stagger>
            <div style={{ marginBottom: 'clamp(40px, 6vw, 80px)', textAlign: 'center' }}>
              <div
                className="reveal-child"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: 24,
                }}
              >
                <div
                  style={{
                    fontSize: 14,
                    letterSpacing: '0.18em',
                    textTransform: 'uppercase',
                    color: 'rgba(0,0,0,0.85)',
                  }}
                >
                  ({titlePad}ABOUT{titlePad})
                </div>
              </div>
              <p
                className="reveal-child"
                style={{
                  fontSize: 'clamp(20px, 2.5vw, 32px)',
                  fontWeight: 400,
                  lineHeight: 1.3,
                  letterSpacing: '-0.01em',
                  maxWidth: '80%',
                  margin: '0 auto',
                  opacity: 0.92,
                }}
              >
                Butterfly Studio is a Melbourne-based web studio focused on building fast, modern websites for local businesses.
              </p>
              <p
                className="reveal-child"
                style={{
                  fontSize: 'clamp(18px, 2vw, 26px)',
                  fontWeight: 400,
                  lineHeight: 1.5,
                  letterSpacing: '-0.01em',
                  maxWidth: '75%',
                  margin: 'clamp(28px, 4vw, 48px) auto 0',
                  opacity: 0.85,
                }}
              >
                I handle everything from design and development to hosting, performance, and ongoing updates — so you can focus on running your business.
              </p>
              <p
                className="reveal-child"
                style={{
                  fontSize: 'clamp(18px, 2vw, 26px)',
                  fontWeight: 400,
                  lineHeight: 1.5,
                  letterSpacing: '-0.01em',
                  maxWidth: '75%',
                  margin: 'clamp(24px, 3vw, 36px) auto 0',
                  opacity: 0.85,
                }}
              >
                Every project is built with clarity, mobile-first performance, and long-term maintainability in mind.
              </p>
              <div
                className="reveal-child"
                style={{
                  marginTop: 'clamp(32px, 4vw, 56px)',
                  fontSize: 12,
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  opacity: 0.7,
                }}
              >
                React · Next.js · TypeScript · Tailwind · CSS · Node
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SERVICES & WHO I WORK WITH */}
      <section
        id="services"
        style={{
          background: '#111111',
          color: '#fff',
          padding: 'clamp(80px, 10vw, 140px) clamp(40px, 6vw, 120px) clamp(80px, 12vw, 160px) clamp(40px, 6vw, 120px)',
        }}
      >
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          {/* Services Header */}
          <Reveal stagger>
            <div style={{ textAlign: 'center', marginBottom: 'clamp(48px, 6vw, 72px)' }}>
              <div
                className="reveal-child"
                style={{
                  fontSize: 12,
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  color: 'rgba(255,255,255,0.45)',
                  marginBottom: 'clamp(14px, 2vw, 24px)',
                }}
              >
                ({titlePad}SERVICES{titlePad})
              </div>
              <h2
                className="reveal-child"
                style={{
                  fontSize: 'clamp(24px, 3vw, 38px)',
                  fontWeight: 400,
                  lineHeight: 1.25,
                  letterSpacing: '-0.02em',
                  maxWidth: 560,
                  margin: '0 auto',
                  opacity: 0.92,
                }}
              >
                Everything you need,{' '}
                <span style={{ color: '#5da3b9' }}>nothing</span> you don&apos;t.
              </h2>
            </div>
          </Reveal>

          {/* Service Cards */}
          <Reveal stagger>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: 'clamp(14px, 1.8vw, 20px)',
                marginBottom: 'clamp(48px, 6vw, 72px)',
              }}
            >
              {[
                {
                  title: 'Website Build',
                  desc: 'Custom-designed, mobile-first websites built using modern frameworks for speed and reliability.',
                  num: '01',
                },
                {
                  title: 'Hosting & Care',
                  desc: 'Secure hosting, backups, updates, performance monitoring, and small content changes included monthly.',
                  num: '02',
                },
                {
                  title: 'Local Growth',
                  desc: 'Google Business optimization guidance, on-page SEO structure, booking system integrations.',
                  num: '03',
                },
              ].map((s) => (
                <div
                  key={s.title}
                  className="reveal-child"
                  style={{
                    padding: 'clamp(28px, 3vw, 40px) clamp(28px, 3vw, 36px)',
                    background: 'rgba(255,255,255,0.02)',
                    border: '1px solid rgba(255,255,255,0.06)',
                    textAlign: 'left',
                    transition: 'all 500ms cubic-bezier(0.16, 1, 0.3, 1)',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'rgba(255,255,255,0.04)';
                    e.currentTarget.style.borderColor = 'rgba(93,163,185,0.25)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'rgba(255,255,255,0.02)';
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)';
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, marginBottom: 'clamp(16px, 2vw, 24px)' }}>
                    <span
                      style={{
                        fontSize: 10,
                        letterSpacing: '0.1em',
                        color: '#5da3b9',
                        opacity: 0.7,
                      }}
                    >
                      {s.num}
                    </span>
                    <span
                      style={{
                        fontSize: 11,
                        letterSpacing: '0.16em',
                        textTransform: 'uppercase',
                        opacity: 0.9,
                      }}
                    >
                      {s.title}
                    </span>
                  </div>
                  <p
                    style={{
                      fontSize: 'clamp(14px, 1.5vw, 17px)',
                      lineHeight: 1.55,
                      letterSpacing: '-0.005em',
                      opacity: 0.6,
                    }}
                  >
                    {s.desc}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>

          {/* View Packages CTA */}
          <Reveal>
            <div className="reveal-child" style={{ textAlign: 'center', marginBottom: 'clamp(80px, 10vw, 120px)' }}>
              <Link
                href="/packages"
                style={{
                  display: 'inline-block',
                  padding: '14px 32px',
                  background: 'transparent',
                  color: '#fff',
                  border: '1px solid rgba(255,255,255,0.2)',
                  textDecoration: 'none',
                  fontSize: 11,
                  fontWeight: 500,
                  letterSpacing: '0.16em',
                  textTransform: 'uppercase',
                  transition: 'all 400ms cubic-bezier(0.16, 1, 0.3, 1)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = '#5da3b9';
                  e.currentTarget.style.color = '#111';
                  e.currentTarget.style.borderColor = '#5da3b9';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'transparent';
                  e.currentTarget.style.color = '#fff';
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)';
                }}
              >
                View Packages
              </Link>
            </div>
          </Reveal>

          {/* Divider */}
          <div
            style={{
              width: 40,
              height: 1,
              background: 'linear-gradient(90deg, transparent, rgba(93,163,185,0.4), transparent)',
              margin: 'clamp(48px, 6vw, 80px) auto',
            }}
          />

          {/* Who I Work With */}
          <Reveal stagger>
            <div style={{ textAlign: 'center', marginBottom: 'clamp(36px, 4vw, 52px)' }}>
              <div
                className="reveal-child"
                style={{
                  fontSize: 11,
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  color: 'rgba(255,255,255,0.45)',
                  marginBottom: 12,
                }}
              >
                ({titlePad}WHO I WORK WITH{titlePad})
              </div>
            </div>
          </Reveal>

          <Reveal stagger>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: 0,
                maxWidth: 680,
                margin: '0 auto',
              }}
            >
              {[
                'Boutique gyms & fitness studios',
                'Barbers & salons',
                'Cafes & hospitality venues',
                'Allied health clinics',
                'Trades & service businesses',
              ].map((item) => (
                <div
                  key={item}
                  className="reveal-child"
                  style={{
                    fontSize: 'clamp(14px, 1.5vw, 17px)',
                    lineHeight: 1,
                    letterSpacing: '-0.005em',
                    padding: 'clamp(14px, 1.8vw, 20px) 0',
                    borderBottom: '1px solid rgba(255,255,255,0.05)',
                    textAlign: 'center',
                    gridColumn: '1 / -1',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 10,
                  }}
                >
                  <span style={{ color: '#5da3b9', fontSize: 8, opacity: 0.5 }}>&#x2014;</span>
                  <span style={{ opacity: 0.6 }}>{item}</span>
                  <span style={{ color: '#5da3b9', fontSize: 8, opacity: 0.5 }}>&#x2014;</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* WORK */}
      <section
        id="selected"
        style={{
          background: '#111111',
          color: '#fff',
          position: 'relative',
          overflow: 'hidden',
          padding: 10,
        }}
      >
        {/* Top bar (reference-style label) */}
        <Reveal>
          <div
            style={{
              height: 64,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '0 12px',
            }}
          >
            <div
              style={{
                fontSize: 14,
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                opacity: 0.9,
              }}
            >
              ({titlePad}SHOWCASE{titlePad})
            </div>
          </div>
        </Reveal>

        {/* Grid Layout (2 → 1 wide → 2 → 1 wide, full bleed) */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: 10,
            width: '100%',
          }}
          className="work-grid selected-archive-grid"
        >
          {works.slice(0, 5).map((w, idx) => {
            // Pattern: 0,1 = normal | 2 = wide | 3,4 = normal | 5 = wide | repeat...
            const isWide = idx % 3 === 2;
            const isLeftCol = !isWide && idx % 2 === 0;
            const fallbackImg = '/images/sportsclub/velocity-sports-club.png';
            const imgSrc = w.image ?? fallbackImg;

            return (
              <Reveal
                key={w.title}
                style={{
                  transitionDelay: `${100 + idx * 120}ms`,
                  gridColumn: isWide ? '1 / -1' : undefined,
                }}
              >
                <div
                  onClick={() => handleWorkClick(w)}
                  className={`selected-archive-tile${isWide ? ' is-wide' : ''}`}
                  onMouseEnter={() => setIsShowcaseHover(true)}
                  onMouseLeave={() => setIsShowcaseHover(false)}
                  onMouseMove={(e) => setShowcaseCursor({ x: e.clientX, y: e.clientY })}
                  style={{
                    position: 'relative',
                    width: '100%',
                    cursor: 'pointer',
                    overflow: 'hidden',
                    background: '#000',
                  }}
                >
                  {/* Image */}
                  <img
                    src={imgSrc}
                    alt={w.title}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      display: 'block',
                      filter: 'saturate(0.98) contrast(1.02)',
                      transform: 'scale(1.02)',
                    }}
                  />

                  {/* Hover overlay */}
                  <div className="showcase-hover-overlay" />

                  {/* Subtle vignette / readability */}
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background:
                        'linear-gradient(180deg, rgba(0,0,0,0.10) 0%, rgba(0,0,0,0.00) 45%, rgba(0,0,0,0.65) 100%)',
                      pointerEvents: 'none',
                    }}
                  />

                  {/* Title (small, bottom-left) */}
                  <div
                    style={{
                      position: 'absolute',
                      left: 18,
                      bottom: 16,
                      fontSize: 14,
                      letterSpacing: '0.16em',
                      textTransform: 'uppercase',
                      color: 'rgba(255,255,255,0.92)',
                      textShadow: '0 1px 12px rgba(0,0,0,0.55)',
                      zIndex: 2,
                      userSelect: 'none',
                    }}
                  >
                    {w.title}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* CONTACT */}
      <section
        id="contact"
        style={{
          background: '#111111',
          color: '#fff',
          padding: 'clamp(80px, 10vw, 140px) clamp(40px, 6vw, 120px) clamp(60px, 8vw, 100px)',
        }}
      >
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          {/* Header */}
          <Reveal stagger>
            <div style={{ textAlign: 'center', marginBottom: 'clamp(48px, 6vw, 72px)' }}>
              <div
                className="reveal-child"
                style={{
                  fontSize: 12,
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  color: 'rgba(255,255,255,0.45)',
                  marginBottom: 'clamp(14px, 2vw, 24px)',
                }}
              >
                ({titlePad}CONTACT{titlePad})
              </div>
              <h2
                className="reveal-child"
                style={{
                  fontSize: 'clamp(24px, 3vw, 38px)',
                  fontWeight: 400,
                  lineHeight: 1.25,
                  letterSpacing: '-0.02em',
                  maxWidth: 560,
                  margin: '0 auto',
                  opacity: 0.92,
                }}
              >
                Let&apos;s build something{' '}
                <span style={{ color: '#5da3b9' }}>precise</span> and beautiful.
              </h2>
              <p
                className="reveal-child"
                style={{
                  fontSize: 'clamp(15px, 1.6vw, 18px)',
                  lineHeight: 1.6,
                  opacity: 0.5,
                  maxWidth: 420,
                  margin: 'clamp(16px, 2vw, 24px) auto 0',
                  letterSpacing: '0.01em',
                }}
              >
                Book a free 30-minute consultation, or reach out directly.
              </p>
            </div>
          </Reveal>

          {/* Two-column: Info + Calendly */}
          <Reveal stagger>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: 'clamp(32px, 4vw, 56px)',
                alignItems: 'start',
              }}
            >
              {/* Left: Contact details */}
              <div className="reveal-child">
                <div
                  style={{
                    padding: 'clamp(28px, 3vw, 40px) clamp(28px, 3vw, 36px)',
                    background: 'rgba(255,255,255,0.02)',
                    border: '1px solid rgba(255,255,255,0.06)',
                  }}
                >
                  <div
                    style={{
                      fontSize: 10,
                      letterSpacing: '0.18em',
                      textTransform: 'uppercase',
                      color: 'rgba(255,255,255,0.45)',
                      marginBottom: 'clamp(20px, 2.5vw, 32px)',
                    }}
                  >
                    Get in touch
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: 'clamp(20px, 2.5vw, 28px)' }}>
                    <div>
                      <div style={{ fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#5da3b9', opacity: 0.8, marginBottom: 6 }}>
                        Email
                      </div>
                      <a
                        href="mailto:hello@placeholder.studio"
                        style={{
                          color: '#fff',
                          textDecoration: 'none',
                          fontSize: 'clamp(15px, 1.6vw, 18px)',
                          opacity: 0.8,
                          transition: 'opacity 300ms ease',
                        }}
                        onMouseEnter={(e) => { e.currentTarget.style.opacity = '1'; }}
                        onMouseLeave={(e) => { e.currentTarget.style.opacity = '0.8'; }}
                      >
                        hello@placeholder.studio
                      </a>
                    </div>

                    <div>
                      <div style={{ fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#5da3b9', opacity: 0.8, marginBottom: 6 }}>
                        Location
                      </div>
                      <div style={{ fontSize: 'clamp(15px, 1.6vw, 18px)', opacity: 0.8 }}>
                        Melbourne, Australia
                      </div>
                    </div>

                    <div>
                      <div style={{ fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#5da3b9', opacity: 0.8, marginBottom: 6 }}>
                        Response time
                      </div>
                      <div style={{ fontSize: 'clamp(15px, 1.6vw, 18px)', opacity: 0.8 }}>
                        Within 24 hours
                      </div>
                    </div>
                  </div>

                  {/* Divider */}
                  <div
                    style={{
                      width: '100%',
                      height: 1,
                      background: 'rgba(255,255,255,0.06)',
                      margin: 'clamp(24px, 3vw, 36px) 0',
                    }}
                  />

                  <p style={{ fontSize: 'clamp(13px, 1.3vw, 15px)', lineHeight: 1.6, opacity: 0.4 }}>
                    Not sure which package is right? Book a call and we&apos;ll figure it out together — no pressure.
                  </p>
                </div>
              </div>

              {/* Right: Calendly embed */}
              <div className="reveal-child">
                <div
                  style={{
                    background: 'rgba(255,255,255,0.02)',
                    border: '1px solid rgba(255,255,255,0.06)',
                    overflow: 'hidden',
                    position: 'relative',
                  }}
                >
                  <div
                    style={{
                      padding: 'clamp(20px, 2.5vw, 28px) clamp(28px, 3vw, 36px)',
                      borderBottom: '1px solid rgba(255,255,255,0.06)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 10,
                    }}
                  >
                    <div
                      style={{
                        width: 6,
                        height: 6,
                        borderRadius: '50%',
                        background: '#5da3b9',
                        opacity: 0.8,
                      }}
                    />
                    <span
                      style={{
                        fontSize: 10,
                        letterSpacing: '0.18em',
                        textTransform: 'uppercase',
                        color: 'rgba(255,255,255,0.45)',
                      }}
                    >
                      Schedule a consultation
                    </span>
                  </div>
                  <div style={{ height: 720, overflow: 'hidden', position: 'relative' }}>
                    <iframe
                      src="https://calendly.com/zackvenables00/30min?hide_gdpr_banner=1&background_color=111111&text_color=ffffff&primary_color=5da3b9"
                      width="100%"
                      height="950"
                      scrolling="no"
                      style={{ border: 'none', display: 'block', overflow: 'hidden', position: 'absolute', top: 0, left: 0 }}
                      title="Schedule a consultation"
                    />
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FOOTER */}
      <footer
        style={{
          background: '#111111',
          color: '#fff',
          padding: 'clamp(32px, 4vw, 48px) clamp(40px, 6vw, 120px)',
          borderTop: '1px solid rgba(255,255,255,0.05)',
        }}
      >
        <div
          style={{
            maxWidth: 1100,
            margin: '0 auto',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ fontSize: 12, opacity: 0.4 }}>
            © {new Date().getFullYear()} Butterfly Studio
          </div>
          <div style={{ display: 'flex', gap: 24 }}>
            <a
              href="#home"
              style={{ color: '#fff', textDecoration: 'none', fontSize: 11, letterSpacing: '0.12em', textTransform: 'uppercase', opacity: 0.35, transition: 'opacity 300ms ease' }}
              onMouseEnter={(e) => { e.currentTarget.style.opacity = '0.8'; }}
              onMouseLeave={(e) => { e.currentTarget.style.opacity = '0.35'; }}
            >
              Top
            </a>
            <a
              href="mailto:hello@placeholder.studio"
              style={{ color: '#fff', textDecoration: 'none', fontSize: 11, letterSpacing: '0.12em', textTransform: 'uppercase', opacity: 0.35, transition: 'opacity 300ms ease' }}
              onMouseEnter={(e) => { e.currentTarget.style.opacity = '0.8'; }}
              onMouseLeave={(e) => { e.currentTarget.style.opacity = '0.35'; }}
            >
              Email
            </a>
          </div>
        </div>
      </footer>

      {/* WORK DETAIL POPUP */}
      {selectedWork && (
        <>
          {/* Backdrop */}
          <div
            onClick={handleClosePopup}
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: 'rgba(0, 0, 0, 0.5)',
              zIndex: 9998,
              opacity: isPopupOpen ? 1 : 0,
              transition: 'opacity 750ms cubic-bezier(0.16, 1, 0.3, 1)',
              pointerEvents: isPopupOpen ? 'auto' : 'none',
            }}
          />

          {/* Popup Panel */}
          <div
            className="work-popup-panel"
            style={{
              position: 'fixed',
              top: 0,
              right: 0,
              width: 'clamp(400px, 50vw, 800px)',
              height: '100vh',
              background: '#f5f5f3',
              zIndex: 9999,
              transform: isPopupOpen ? 'translateX(0)' : 'translateX(100%)',
              transition: 'transform 750ms cubic-bezier(0.16, 1, 0.3, 1)',
              overflowY: 'auto',
              display: 'flex',
              flexDirection: 'column',
              willChange: 'transform',
            }}
          >
            {/* Close Button */}
            <button
              onClick={handleClosePopup}
              style={{
                position: 'absolute',
                top: 20,
                right: 20,
                width: 40,
                height: 40,
                borderRadius: '50%',
                background: '#000',
                color: '#fff',
                border: 'none',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                fontSize: 20,
                zIndex: 10000,
                transition: 'opacity 400ms cubic-bezier(0.16, 1, 0.3, 1)',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.opacity = '0.8')}
              onMouseLeave={(e) => (e.currentTarget.style.opacity = '1')}
            >
              ×
            </button>

            {/* Content */}
            <div style={{ padding: 'clamp(60px, 8vw, 100px) clamp(40px, 6vw, 80px)' }}>
              {/* Title */}
              <h2
                style={{
                  fontSize: 'clamp(32px, 4vw, 48px)',
                  fontWeight: 700,
                  letterSpacing: '-0.02em',
                  marginBottom: 12,
                  textTransform: 'uppercase',
                }}
              >
                {selectedWork.title}
              </h2>

              {/* Year */}
              <div
                style={{
                  fontSize: 14,
                  opacity: 0.6,
                  marginBottom: 40,
                }}
              >
                {selectedWork.year}
              </div>

              {/* Main Image */}
              {selectedWork.image && (
                <div
                  style={{
                    width: '100%',
                    marginBottom: 40,
                    borderRadius: 2,
                    overflow: 'hidden',
                  }}
                >
                  <img
                    src={selectedWork.image}
                    alt={selectedWork.title}
                    style={{
                      width: '100%',
                      height: 'auto',
                      display: 'block',
                    }}
                  />
                </div>
              )}

              {/* Extended Description */}
              <div
                style={{
                  fontSize: 'clamp(16px, 1.8vw, 20px)',
                  lineHeight: 1.6,
                  marginBottom: 40,
                  opacity: 0.9,
                }}
              >
                {selectedWork.extendedDesc}
              </div>

              {/* Technologies */}
              {selectedWork.technologies && selectedWork.technologies.length > 0 && (
                <div style={{ marginBottom: 40 }}>
                  <div
                    style={{
                      fontSize: 12,
                      letterSpacing: '0.12em',
                      textTransform: 'uppercase',
                      opacity: 0.6,
                      marginBottom: 16,
                    }}
                  >
                    Technologies
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                    {selectedWork.technologies.map((tech, idx) => (
                      <span
                        key={idx}
                        style={{
                          padding: '6px 12px',
                          background: '#000',
                          color: '#fff',
                          fontSize: 12,
                          borderRadius: 2,
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Gallery Images */}
              {selectedWork.gallery && selectedWork.gallery.length > 0 && (
                <div style={{ marginTop: 20 }}>
                  <div
                    style={{
                      fontSize: 12,
                      letterSpacing: '0.12em',
                      textTransform: 'uppercase',
                      opacity: 0.6,
                      marginBottom: 24,
                    }}
                  >
                    Gallery
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
                    {selectedWork.gallery.map((img, idx) => (
                      <div
                        key={idx}
                        style={{
                          width: '100%',
                          borderRadius: 4,
                          overflow: 'hidden',
                          background: 'rgba(0, 0, 0, 0.02)',
                          transition: 'transform 450ms cubic-bezier(0.16, 1, 0.3, 1)',
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.transform = 'scale(1.01)';
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.transform = 'scale(1)';
                        }}
                      >
                        <img
                          src={img}
                          alt={`${selectedWork.title} - Image ${idx + 1}`}
                          style={{
                            width: '100%',
                            height: 'auto',
                            display: 'block',
                          }}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

            </div>
          </div>
        </>
      )}
    </div>
  );
}
