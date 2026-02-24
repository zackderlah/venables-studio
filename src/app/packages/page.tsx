'use client';

import Link from 'next/link';

const titlePad = '\u00A0\u00A0\u00A0\u00A0\u00A0';

const packages = [
  {
    name: 'Launch Site',
    price: 'From $2,600',
    tier: 'standard',
    features: [
      '3–6 page custom site',
      'Mobile-first design',
      'Contact/booking integration',
      'Google Analytics setup',
      'Basic on-page SEO structure',
      '2 week turnaround',
    ],
    ideal: 'Ideal for service-based businesses.',
  },
  {
    name: 'Signature Site',
    price: 'From $4,700',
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
    ideal: 'Ideal for boutique & premium brands.',
  },
];

const carePlans = [
  {
    name: 'Care Basic',
    price: '$50 / month',
    features: ['Hosting', 'SSL', 'Backups', 'Updates', 'Small content edits'],
  },
  {
    name: 'Care Pro',
    price: '$100 / month',
    features: [
      'Everything from basic plan',
      'Faster hosting',
      'Monthly performance check',
      'Minor SEO tweaks',
      '60 min content updates',
    ],
  },
];

export default function PackagesPage() {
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
          <Link href="/" style={{ color: 'inherit', textDecoration: 'none', opacity: 0.65 }}>
            (HOME)
          </Link>
          <Link href="/#about" style={{ color: 'inherit', textDecoration: 'none' }}>
            (ABOUT)
          </Link>
          <Link href="/#services" style={{ color: 'inherit', textDecoration: 'none' }}>
            (SERVICES)
          </Link>
          <span style={{ color: 'inherit', opacity: 0.5 }}>(PACKAGES)</span>
          <Link href="/#selected" style={{ color: 'inherit', textDecoration: 'none' }}>
            (SHOWCASE)
          </Link>
          <Link href="/#contact" style={{ color: 'inherit', textDecoration: 'none' }}>
            (CONTACT)
          </Link>
        </nav>
        <div style={{ flex: 1 }} />
      </header>

      {/* Content */}
      <main
        style={{
          padding: 'clamp(80px, 10vw, 120px) clamp(40px, 6vw, 120px) clamp(80px, 12vw, 160px)',
        }}
      >
        <div style={{ maxWidth: 1200, margin: '0 auto', textAlign: 'center' }}>
          <div
            style={{
              fontSize: 14,
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: 'rgba(255,255,255,0.9)',
              marginBottom: 'clamp(32px, 4vw, 56px)',
            }}
          >
            ({titlePad}PACKAGES{titlePad})
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
              gap: 'clamp(40px, 5vw, 64px)',
              justifyContent: 'center',
              alignItems: 'stretch',
            }}
          >
            {packages.map((pkg) => (
              <div
                key={pkg.name}
                style={{
                  padding: pkg.tier === 'premium' ? 'clamp(40px, 5vw, 64px) clamp(32px, 4vw, 52px)' : 'clamp(36px, 4vw, 56px) clamp(28px, 3vw, 44px)',
                  textAlign: 'left',
                  maxWidth: pkg.tier === 'premium' ? 500 : 420,
                  margin: '0 auto',
                  width: '100%',
                  ...(pkg.tier === 'premium'
                    ? {
                        background: 'rgba(255,255,255,0.04)',
                        border: '1px solid rgba(255,255,255,0.25)',
                        boxShadow: '0 20px 60px rgba(0,0,0,0.4)',
                      }
                    : {
                        borderTop: '1px solid rgba(255,255,255,0.15)',
                        borderBottom: '1px solid rgba(255,255,255,0.08)',
                        borderLeft: '1px solid rgba(255,255,255,0.08)',
                        borderRight: '1px solid rgba(255,255,255,0.08)',
                      }),
                }}
              >
                <div
                  style={{
                    fontSize: 12,
                    letterSpacing: '0.14em',
                    textTransform: 'uppercase',
                    marginBottom: 8,
                    opacity: 0.95,
                    fontWeight: pkg.tier === 'premium' ? 600 : 400,
                  }}
                >
                  {pkg.name}
                </div>
                <div
                  style={{
                    fontSize: pkg.tier === 'premium' ? 'clamp(24px, 3vw, 32px)' : 'clamp(20px, 2.5vw, 28px)',
                    fontWeight: 500,
                    marginBottom: 'clamp(24px, 3vw, 36px)',
                    opacity: 0.95,
                  }}
                >
                  {pkg.price}
                </div>
                <ul
                  style={{
                    listStyle: 'none',
                    padding: 0,
                    margin: 0,
                    marginBottom: 'clamp(24px, 3vw, 36px)',
                  }}
                >
                  {pkg.features.map((f) => (
                    <li
                      key={f}
                      style={{
                        fontSize: pkg.tier === 'premium' ? 'clamp(16px, 1.8vw, 19px)' : 'clamp(15px, 1.7vw, 18px)',
                        lineHeight: 1.6,
                        letterSpacing: '-0.01em',
                        opacity: 0.9,
                        padding: '10px 0',
                        borderBottom: '1px solid rgba(255,255,255,0.06)',
                      }}
                    >
                      {f}
                    </li>
                  ))}
                </ul>
                <p
                  style={{
                    fontSize: 'clamp(14px, 1.5vw, 17px)',
                    lineHeight: 1.5,
                    opacity: 0.8,
                    fontStyle: 'italic',
                  }}
                >
                  {pkg.ideal}
                </p>
              </div>
            ))}
          </div>

          {/* Monthly Care Plans */}
          <div
            style={{
              marginTop: 'clamp(80px, 10vw, 120px)',
              paddingTop: 'clamp(48px, 6vw, 72px)',
              borderTop: '1px solid rgba(255,255,255,0.12)',
            }}
          >
            <div
              style={{
                fontSize: 12,
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                color: 'rgba(255,255,255,0.8)',
                marginBottom: 'clamp(32px, 4vw, 48px)',
              }}
            >
              Monthly Care Plans
            </div>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                gap: 'clamp(24px, 3vw, 40px)',
                maxWidth: 720,
                margin: '0 auto',
              }}
            >
              {carePlans.map((plan) => (
                <div
                  key={plan.name}
                  style={{
                    padding: 'clamp(28px, 3vw, 40px) clamp(24px, 3vw, 36px)',
                    border: '1px solid rgba(255,255,255,0.12)',
                    textAlign: 'left',
                    background: 'rgba(255,255,255,0.02)',
                  }}
                >
                  <div
                    style={{
                      fontSize: 11,
                      letterSpacing: '0.14em',
                      textTransform: 'uppercase',
                      marginBottom: 8,
                      opacity: 0.9,
                    }}
                  >
                    {plan.name}
                  </div>
                  <div
                    style={{
                      fontSize: 'clamp(18px, 2vw, 24px)',
                      fontWeight: 500,
                      marginBottom: 'clamp(20px, 2.5vw, 28px)',
                      opacity: 0.95,
                    }}
                  >
                    {plan.price}
                  </div>
                  <ul
                    style={{
                      listStyle: 'none',
                      padding: 0,
                      margin: 0,
                    }}
                  >
                    {plan.features.map((f) => (
                      <li
                        key={f}
                        style={{
                          fontSize: 'clamp(14px, 1.5vw, 17px)',
                          lineHeight: 1.7,
                          letterSpacing: '-0.01em',
                          opacity: 0.88,
                          padding: '8px 0',
                          borderBottom: '1px solid rgba(255,255,255,0.06)',
                        }}
                      >
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <Link
            href="/#contact"
            style={{
              display: 'inline-block',
              marginTop: 'clamp(48px, 6vw, 80px)',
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
          </Link>
        </div>
      </main>
    </div>
  );
}
