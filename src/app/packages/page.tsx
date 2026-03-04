'use client';

import Link from 'next/link';
import { useState } from 'react';

const titlePad = '\u00A0\u00A0\u00A0\u00A0\u00A0';

const BLUE_PRIMARY = '#5da3b9';
const BLUE_DEEP = '#1b00c3';

const packages = [
  {
    name: 'Launch',
    price: '$2,600',
    priceNote: 'starting from',
    tier: 'standard',
    features: [
      '3–6 page custom site',
      'Mobile-first design',
      'Contact/booking integration',
      'Google Analytics setup',
      'Basic on-page SEO structure',
      '2 week turnaround',
    ],
    ideal: 'For service-based businesses ready to get online.',
  },
  {
    name: 'Signature',
    price: '$4,700',
    priceNote: 'starting from',
    tier: 'premium',
    features: [
      'Fully custom design system',
      'Advanced motion & interaction',
      'Brand-aligned typography',
      'SEO structure + content guidance',
      'Performance optimization',
      '3–4 week build',
      'Optional content support',
    ],
    ideal: 'For boutique & premium brands that want to stand out.',
  },
];

const carePlans = [
  {
    name: 'Care Basic',
    price: '$50',
    period: '/ month',
    features: ['Hosting', 'SSL', 'Backups', 'Updates', 'Small content edits'],
  },
  {
    name: 'Care Pro',
    price: '$100',
    period: '/ month',
    features: [
      'Everything in Basic',
      'Faster hosting',
      'Monthly performance check',
      'Minor SEO tweaks',
      '60 min content updates',
    ],
  },
];

function PackageCard({ pkg }: { pkg: (typeof packages)[number] }) {
  const [hovered, setHovered] = useState(false);
  const isPremium = pkg.tier === 'premium';

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: 'relative',
        padding: 'clamp(44px, 5vw, 64px) clamp(36px, 4vw, 52px)',
        textAlign: 'left',
        width: '100%',
        background: hovered
          ? 'rgba(255,255,255,0.04)'
          : 'rgba(255,255,255,0.015)',
        border: isPremium
          ? `1px solid ${BLUE_PRIMARY}40`
          : '1px solid rgba(255,255,255,0.08)',
        transition: 'all 500ms cubic-bezier(0.16, 1, 0.3, 1)',
        overflow: 'hidden',
      }}
    >
      {isPremium && (
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: 1,
            background: `linear-gradient(90deg, transparent, ${BLUE_PRIMARY}, transparent)`,
          }}
        />
      )}

      <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, marginBottom: 8 }}>
        <div
          style={{
            fontSize: 11,
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            color: isPremium ? BLUE_PRIMARY : 'rgba(255,255,255,0.6)',
          }}
        >
          {pkg.name}
        </div>
        {isPremium && (
          <div
            style={{
              fontSize: 9,
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              color: BLUE_PRIMARY,
              padding: '3px 8px',
              border: `1px solid ${BLUE_PRIMARY}30`,
              borderRadius: 2,
              lineHeight: 1,
            }}
          >
            Popular
          </div>
        )}
      </div>

      <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginBottom: 'clamp(32px, 4vw, 44px)' }}>
        <span
          style={{
            fontSize: 'clamp(32px, 4vw, 48px)',
            fontWeight: 500,
            letterSpacing: '-0.03em',
            lineHeight: 1,
          }}
        >
          {pkg.price}
        </span>
        <span
          style={{
            fontSize: 12,
            letterSpacing: '0.04em',
            opacity: 0.45,
          }}
        >
          {pkg.priceNote}
        </span>
      </div>

      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 0,
          marginBottom: 'clamp(28px, 3vw, 40px)',
        }}
      >
        {pkg.features.map((f, i) => (
          <div
            key={f}
            style={{
              fontSize: 'clamp(14px, 1.5vw, 17px)',
              lineHeight: 1,
              letterSpacing: '-0.01em',
              padding: 'clamp(12px, 1.4vw, 16px) 0',
              borderBottom: i < pkg.features.length - 1 ? '1px solid rgba(255,255,255,0.05)' : 'none',
              display: 'flex',
              alignItems: 'center',
              gap: 10,
            }}
          >
            <span style={{ color: isPremium ? BLUE_PRIMARY : 'rgba(255,255,255,0.35)', fontSize: 10 }}>
              &#x2014;
            </span>
            <span style={{ opacity: 0.82 }}>{f}</span>
          </div>
        ))}
      </div>

      <p
        style={{
          fontSize: 'clamp(13px, 1.3vw, 15px)',
          lineHeight: 1.5,
          opacity: 0.5,
          letterSpacing: '0.01em',
        }}
      >
        {pkg.ideal}
      </p>
    </div>
  );
}

function CareCard({ plan }: { plan: (typeof carePlans)[number] }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        padding: 'clamp(28px, 3vw, 40px) clamp(28px, 3vw, 36px)',
        textAlign: 'left',
        background: hovered ? 'rgba(255,255,255,0.03)' : 'transparent',
        border: '1px solid rgba(255,255,255,0.06)',
        transition: 'all 500ms cubic-bezier(0.16, 1, 0.3, 1)',
      }}
    >
      <div
        style={{
          fontSize: 10,
          letterSpacing: '0.16em',
          textTransform: 'uppercase',
          color: 'rgba(255,255,255,0.5)',
          marginBottom: 12,
        }}
      >
        {plan.name}
      </div>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 4, marginBottom: 'clamp(20px, 2.5vw, 32px)' }}>
        <span
          style={{
            fontSize: 'clamp(22px, 2.8vw, 32px)',
            fontWeight: 500,
            letterSpacing: '-0.02em',
            lineHeight: 1,
          }}
        >
          {plan.price}
        </span>
        <span style={{ fontSize: 12, opacity: 0.4, letterSpacing: '0.02em' }}>{plan.period}</span>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
        {plan.features.map((f, i) => (
          <div
            key={f}
            style={{
              fontSize: 'clamp(13px, 1.4vw, 15px)',
              lineHeight: 1,
              letterSpacing: '-0.005em',
              padding: '10px 0',
              borderBottom: i < plan.features.length - 1 ? '1px solid rgba(255,255,255,0.04)' : 'none',
              display: 'flex',
              alignItems: 'center',
              gap: 8,
            }}
          >
            <span style={{ color: 'rgba(255,255,255,0.25)', fontSize: 8 }}>&#x2014;</span>
            <span style={{ opacity: 0.7 }}>{f}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function PackagesPage() {
  const [ctaHovered, setCtaHovered] = useState(false);

  return (
    <div style={{ minHeight: '100vh', background: '#111111', color: '#fff' }}>
      {/* Header */}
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
          background: '#111111',
          borderBottom: '1px solid rgba(255,255,255,0.08)',
          pointerEvents: 'auto',
        }}
      >
        <div style={{ flex: 1, display: 'flex', alignItems: 'center' }}>
          <Link
            href="/"
            style={{
              color: 'inherit',
              textDecoration: 'none',
              fontSize: 14,
              letterSpacing: '0.02em',
              opacity: 0.95,
            }}
          >
            Z.VENABLES
          </Link>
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
          <Link href="/" style={{ color: 'inherit', textDecoration: 'none' }}>
            (HOME)
          </Link>
          <Link href="/#about" style={{ color: 'inherit', textDecoration: 'none' }}>
            (ABOUT)
          </Link>
          <Link href="/#services" style={{ color: 'inherit', textDecoration: 'none' }}>
            (SERVICES)
          </Link>
          <span style={{ color: BLUE_PRIMARY, opacity: 0.9 }}>(PACKAGES)</span>
          <Link href="/#selected" style={{ color: 'inherit', textDecoration: 'none' }}>
            (SHOWCASE)
          </Link>
          <Link href="/#contact" style={{ color: 'inherit', textDecoration: 'none' }}>
            (CONTACT)
          </Link>
        </nav>
        <div style={{ flex: 1 }} />
      </header>

      <main
        style={{
          padding: 'clamp(120px, 14vw, 180px) clamp(32px, 5vw, 100px) clamp(80px, 12vw, 160px)',
        }}
      >
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          {/* Hero Title Area */}
          <div style={{ textAlign: 'center', marginBottom: 'clamp(64px, 8vw, 100px)' }}>
            <div
              style={{
                fontSize: 12,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: 'rgba(255,255,255,0.5)',
                marginBottom: 'clamp(16px, 2vw, 28px)',
              }}
            >
              ({titlePad}PACKAGES{titlePad})
            </div>
            <h1
              style={{
                fontSize: 'clamp(28px, 3.5vw, 44px)',
                fontWeight: 400,
                lineHeight: 1.25,
                letterSpacing: '-0.02em',
                maxWidth: 600,
                margin: '0 auto',
                opacity: 0.92,
              }}
            >
              Simple pricing,{' '}
              <span style={{ color: BLUE_PRIMARY }}>exceptional</span> results.
            </h1>
            <p
              style={{
                fontSize: 'clamp(15px, 1.6vw, 18px)',
                lineHeight: 1.6,
                opacity: 0.5,
                maxWidth: 420,
                margin: 'clamp(16px, 2vw, 24px) auto 0',
                letterSpacing: '0.01em',
              }}
            >
              Every project includes design, development, and a smooth handoff.
            </p>
          </div>

          {/* Package Cards */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: 'clamp(16px, 2vw, 24px)',
              marginBottom: 'clamp(80px, 10vw, 120px)',
            }}
          >
            {packages.map((pkg) => (
              <PackageCard key={pkg.name} pkg={pkg} />
            ))}
          </div>

          {/* Divider */}
          <div
            style={{
              width: 40,
              height: 1,
              background: `linear-gradient(90deg, transparent, ${BLUE_PRIMARY}60, transparent)`,
              margin: '0 auto clamp(48px, 6vw, 72px)',
            }}
          />

          {/* Care Plans */}
          <div style={{ textAlign: 'center', marginBottom: 'clamp(36px, 4vw, 52px)' }}>
            <div
              style={{
                fontSize: 11,
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: 'rgba(255,255,255,0.45)',
                marginBottom: 12,
              }}
            >
              Ongoing Support
            </div>
            <div
              style={{
                fontSize: 'clamp(20px, 2.5vw, 28px)',
                fontWeight: 400,
                letterSpacing: '-0.02em',
                opacity: 0.88,
              }}
            >
              Monthly Care Plans
            </div>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: 'clamp(16px, 2vw, 24px)',
              maxWidth: 680,
              margin: '0 auto',
            }}
          >
            {carePlans.map((plan) => (
              <CareCard key={plan.name} plan={plan} />
            ))}
          </div>

          {/* CTA */}
          <div style={{ textAlign: 'center', marginTop: 'clamp(64px, 8vw, 100px)' }}>
            <p
              style={{
                fontSize: 'clamp(14px, 1.4vw, 17px)',
                opacity: 0.45,
                marginBottom: 'clamp(20px, 2.5vw, 32px)',
                letterSpacing: '0.01em',
              }}
            >
              Ready to start? Let&apos;s talk about your project.
            </p>
            <Link
              href="/#contact"
              onMouseEnter={() => setCtaHovered(true)}
              onMouseLeave={() => setCtaHovered(false)}
              style={{
                display: 'inline-block',
                padding: '14px 32px',
                background: ctaHovered
                  ? BLUE_PRIMARY
                  : 'transparent',
                color: ctaHovered ? '#111' : '#fff',
                border: `1px solid ${ctaHovered ? BLUE_PRIMARY : 'rgba(255,255,255,0.2)'}`,
                textDecoration: 'none',
                fontSize: 11,
                fontWeight: 500,
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                transition: 'all 400ms cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            >
              Book a Call
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
