'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Dither from '@/components/Dither';
import CursorTrail from '@/components/CursorTrail';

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

function Reveal({ children, style }) {
  const { ref, visible } = useRevealOnScroll();
  return (
    <div ref={ref} className={`reveal${visible ? ' is-visible' : ''}`} style={style}>
      {children}
    </div>
  );
}

export default function Home() {
  const [isOverHero, setIsOverHero] = useState(false);
  const [selectedWork, setSelectedWork] = useState(null);
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [scrollPercent, setScrollPercent] = useState(0);
  const [isShowcaseHover, setIsShowcaseHover] = useState(false);
  const [showcaseCursor, setShowcaseCursor] = useState({ x: 0, y: 0 });
  const heroRef = useRef(null);
  const venablesTextRef = useRef<HTMLSpanElement | null>(null);
  const subtitleRef = useRef<HTMLDivElement | null>(null);
  const [subtitleFontSizePx, setSubtitleFontSizePx] = useState<number | null>(null);
  const [venablesWidthPx, setVenablesWidthPx] = useState<number | null>(null);
  const titlePad = '\u00A0\u00A0\u00A0\u00A0\u00A0'; // five non-breaking spaces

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

  // Fit the subtitle to the exact width of "VENABLES"
  useEffect(() => {
    const venablesEl = venablesTextRef.current;
    const subtitleEl = subtitleRef.current;
    if (!venablesEl || !subtitleEl) return;

    let raf = 0;

    const fit = () => {
      if (raf) return;
      raf = window.requestAnimationFrame(() => {
        raf = 0;

        const targetWidth = venablesEl.getBoundingClientRect().width;
        if (!Number.isFinite(targetWidth) || targetWidth <= 0) return;

        // Set width immediately for accurate measurements
        subtitleEl.style.width = `${targetWidth}px`;

        // Binary search for the largest font size that fits on one line
        const min = 6;
        const max = 18;
        let lo = min;
        let hi = max;

        subtitleEl.style.whiteSpace = 'nowrap';

        for (let i = 0; i < 14; i += 1) {
          const mid = (lo + hi) / 2;
          subtitleEl.style.fontSize = `${mid}px`;
          if (subtitleEl.scrollWidth <= targetWidth) lo = mid;
          else hi = mid;
        }

        const fitted = Math.max(min, Math.floor(lo * 10) / 10);
        setVenablesWidthPx(targetWidth);
        setSubtitleFontSizePx(fitted);
      });
    };

    const ro = new ResizeObserver(fit);
    ro.observe(venablesEl);
    window.addEventListener('resize', fit);
    fit();

    return () => {
      ro.disconnect();
      window.removeEventListener('resize', fit);
      if (raf) window.cancelAnimationFrame(raf);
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
    setTimeout(() => setSelectedWork(null), 500); // Clear after animation completes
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
          color: '#fff',
          background: 'transparent',
          backdropFilter: 'none',
          WebkitBackdropFilter: 'none',
          borderBottom: 'none',
          pointerEvents: 'auto',
        }}
      >
        <a
          href="#home"
          style={{
            color: 'inherit',
            textDecoration: 'none',
            fontSize: 14,
            letterSpacing: '0.02em',
            opacity: 0.95,
          }}
        >
          Z.VENABLES
        </a>

        <nav
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 18,
            fontSize: 12,
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            opacity: 0.9,
          }}
        >
          <a href="#home" style={{ color: 'inherit', textDecoration: 'none', opacity: 0.65 }}>
            (HOME)
          </a>
          <a href="#about" style={{ color: 'inherit', textDecoration: 'none' }}>
            (ABOUT)
          </a>
          <a href="#selected" style={{ color: 'inherit', textDecoration: 'none' }}>
            (ARCHIVE)
          </a>
          <a href="#contact" style={{ color: 'inherit', textDecoration: 'none' }}>
            (CONTACT)
          </a>
        </nav>

        <div style={{ fontSize: 12, letterSpacing: '0.06em', opacity: 0.9 }}>{scrollPercent}%</div>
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
          background: '#000',
        }}
      >
        <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
          <Dither
            waveColor={[0.5, 0.5, 0.5]}
            disableAnimation={false}
            enableMouseInteraction
            mouseRadius={0.3}
            colorNum={6}
            waveAmplitude={0.3}
            waveFrequency={3}
            waveSpeed={0.05}
          />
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
                         display: 'grid',
                         gridTemplateColumns: '1fr 1fr',
                         gridTemplateRows: 'auto auto auto',
                         columnGap: 'clamp(10px, 2vw, 56px)',
                       }}
                     >
                       <div style={{ gridColumn: '1 / 2', gridRow: 1, justifySelf: 'end' }}>
                         <span ref={venablesTextRef} style={{ display: 'inline-block' }}>
                           VENABLES
                         </span>
                       </div>
                       <div
                         ref={subtitleRef}
                         style={{
                           gridColumn: '1 / 2',
                           gridRow: 2,
                           justifySelf: 'end',
                           width: venablesWidthPx ? `${venablesWidthPx}px` : 'auto',
                           textAlign: 'left',
                           marginTop: 'clamp(10px, 1.2vw, 18px)',
                           textTransform: 'uppercase',
                           fontFamily:
                             'var(--font-neue-montreal), -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                           fontWeight: 400,
                           fontSize: subtitleFontSizePx ? `${subtitleFontSizePx}px` : 'clamp(9px, 1vw, 13px)',
                           lineHeight: 1.3,
                           letterSpacing: '0.04em',
                           opacity: 0.78,
                           whiteSpace: 'nowrap',
                         }}
                       >
                         software engineer since 2022, specialized in creating beautifully curated websites
                       </div>
                       <div style={{ gridColumn: '2 / 3', gridRow: 3, textAlign: 'left' }}>STUDIO</div>
                     </div>
            </div>
          </div>

          {/* Scroll hint */}
          <div
            style={{
              fontSize: 12,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              opacity: 0.7,
              pointerEvents: 'none',
              alignSelf: 'flex-start',
            }}
          >
            Scroll
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section
        id="about"
        style={{
          background: '#111111',
          color: '#fff',
          padding: 'clamp(80px, 12vw, 160px) 20px clamp(80px, 12vw, 160px) clamp(40px, 6vw, 120px)',
        }}
      >
        <div style={{ maxWidth: 1400 }}>
          <Reveal>
            <div style={{ marginBottom: 'clamp(40px, 6vw, 80px)' }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'flex-start',
                  marginBottom: 24,
                }}
              >
                <div
                  style={{
                    fontSize: 14,
                    letterSpacing: '0.18em',
                    textTransform: 'uppercase',
                    color: 'rgba(255,255,255,0.9)',
                  }}
                >
                  ({titlePad}ABOUT{titlePad})
                </div>
              </div>
              <p
                style={{
                  fontSize: 'clamp(20px, 2.5vw, 32px)',
                  fontWeight: 400,
                  lineHeight: 1.3,
                  letterSpacing: '-0.01em',
                  maxWidth: '80%',
                  opacity: 0.92,
                }}
              >
                A small web studio focused on crisp typography, interactive motion, and systems that feel effortless.
                I design and build modern sites with a strong emphasis on craft, performance, and detail.
              </p>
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
        <div
          style={{
            height: 64,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'flex-start',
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
            ({titlePad}WORK SHOWCASE{titlePad})
          </div>
        </div>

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
                  transitionDelay: `${60 + idx * 70}ms`,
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
          padding: 'clamp(80px, 12vw, 160px) 20px clamp(80px, 12vw, 160px) clamp(40px, 6vw, 120px)',
        }}
      >
        <div style={{ maxWidth: 1400 }}>
          <Reveal>
            <div style={{ marginBottom: 'clamp(40px, 6vw, 80px)' }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'flex-start',
                  marginBottom: 24,
                }}
              >
                <div
                  style={{
                    fontSize: 14,
                    letterSpacing: '0.18em',
                    textTransform: 'uppercase',
                    color: 'rgba(255,255,255,0.9)',
                  }}
                >
                  ({titlePad}CONTACT{titlePad})
                </div>
              </div>
              <p
                style={{
                  fontSize: 'clamp(20px, 2.5vw, 32px)',
                  fontWeight: 400,
                  lineHeight: 1.3,
                  letterSpacing: '-0.01em',
                  maxWidth: '80%',
                  opacity: 0.92,
                }}
              >
                Let's build something precise and beautiful.
              </p>
              <div style={{ marginTop: 24, fontSize: 'clamp(16px, 1.8vw, 22px)', opacity: 0.75 }}>
                hello@placeholder.studio
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ background: '#111111', color: '#fff', padding: '40px 20px 40px clamp(40px, 6vw, 120px)' }}>
        <Reveal>
          <div style={{ maxWidth: 1400, fontSize: 12, opacity: 0.6 }}>
            © {new Date().getFullYear()} Venables Studio
          </div>
        </Reveal>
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
              transition: 'opacity 500ms cubic-bezier(0.4, 0, 0.2, 1)',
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
              transition: 'transform 500ms cubic-bezier(0.4, 0, 0.2, 1)',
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
                transition: 'opacity 200ms',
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
                          transition: 'transform 200ms ease-out',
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

              {/* Visit Link */}
              {selectedWork.link && (
                <div style={{ marginTop: 40 }}>
                  <a
                    href={selectedWork.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'inline-block',
                      padding: '12px 24px',
                      background: '#000',
                      color: '#fff',
                      textDecoration: 'none',
                      fontSize: 12,
                      fontWeight: 500,
                      letterSpacing: '0.05em',
                      transition: 'opacity 200ms',
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.opacity = '0.8')}
                    onMouseLeave={(e) => (e.currentTarget.style.opacity = '1')}
                  >
                    Visit Site →
                  </a>
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
