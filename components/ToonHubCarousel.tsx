'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';

const IMAGES = [
  {
    src: 'https://fifth-gentle-45902158.figma.site/_components/v2/4de492f6d9cf8244ad5293233e5c6f52407d42fc/1.02464a56.png',
    bg: '#F4845F',
    panel: '#F79B7F',
    title: 'ROBO-GEN ALPHA',
    bigText: 'FUTURISTIC',
    desc: 'A limited edition cybernetic companion, engineered with precision-milled matte finishes and vibrant orange detailing. A masterclass in toy engineering.',
    price: '$189.00',
  },
  {
    src: 'https://fifth-gentle-45902158.figma.site/_components/v2/4de492f6d9cf8244ad5293233e5c6f52407d42fc/2.b977faab.png',
    bg: '#6BBF7A',
    panel: '#85CC92',
    title: 'THE FOREST GUARDIAN',
    bigText: 'NATURE',
    desc: 'Crafted from the essence of the northern woods, this figurine features a soft-touch moss finish and organic textures that bring serenity to any shelf.',
    price: '$210.00',
  },
  {
    src: 'https://fifth-gentle-45902158.figma.site/_components/v2/4de492f6d9cf8244ad5293233e5c6f52407d42fc/3.4df853b4.png',
    bg: '#E882B4',
    panel: '#ED9DC4',
    title: 'PUNK HARMONY',
    bigText: 'VIBRANCE',
    desc: 'Where rebellion meets bubblegum aesthetics. Featuring a fuzzy-textured hoodie and high-gloss accessories, she is the ultimate centerpiece of the collection.',
    price: '$195.00',
  },
  {
    src: 'https://fifth-gentle-45902158.figma.site/_components/v2/4de492f6d9cf8244ad5293233e5c6f52407d42fc/4.4457fbce.png',
    bg: '#6EB5FF',
    panel: '#8DC4FF',
    title: 'OCEAN ECHO',
    bigText: 'FLUIDITY',
    desc: 'Captured in a moment of crystalline suspension. The deep-sea gradient and glossy finish create an ethereal glow that reacts beautifully to ambient light.',
    price: '$225.00',
  },
];

const GRAIN_SVG = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23noise)' opacity='0.08'/%3E%3C/svg%3E")`;

type Direction = 'next' | 'prev';

export default function ToonHubCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const animTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // preload images
  useEffect(() => {
    IMAGES.forEach(({ src }) => {
      const img = new window.Image();
      img.src = src;
    });
  }, []);

  // isMobile detection
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 640);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  const navigate = useCallback(
    (direction: Direction) => {
      if (isAnimating) return;
      setIsAnimating(true);
      setActiveIndex((prev) =>
        direction === 'next' ? (prev + 1) % 4 : (prev + 3) % 4
      );
      animTimerRef.current = setTimeout(() => setIsAnimating(false), 650);
    },
    [isAnimating]
  );

  useEffect(() => {
    return () => {
      if (animTimerRef.current) clearTimeout(animTimerRef.current);
    };
  }, []);

  const center = activeIndex;
  const left = (activeIndex + 3) % 4;
  const right = (activeIndex + 1) % 4;
  const back = (activeIndex + 2) % 4;

  const getRole = (idx: number): 'center' | 'left' | 'right' | 'back' => {
    if (idx === center) return 'center';
    if (idx === left) return 'left';
    if (idx === right) return 'right';
    return 'back';
  };

  const getRoleStyle = (role: 'center' | 'left' | 'right' | 'back'): React.CSSProperties => {
    const transition =
      'transform 650ms cubic-bezier(0.4,0,0.2,1), filter 650ms cubic-bezier(0.4,0,0.2,1), opacity 650ms cubic-bezier(0.4,0,0.2,1), left 650ms cubic-bezier(0.4,0,0.2,1)';

    switch (role) {
      case 'center':
        return {
          transform: `translateX(-50%) scale(${isMobile ? 1.05 : 1.45})`,
          filter: 'blur(0px)',
          opacity: 1,
          zIndex: 20,
          left: '50%',
          height: isMobile ? '55%' : '85%',
          bottom: isMobile ? '24%' : '5%',
          transition,
          willChange: 'transform, filter, opacity',
        };
      case 'left':
        return {
          transform: 'translateX(-50%) scale(0.75)',
          filter: 'blur(6px)',
          opacity: 0.4,
          zIndex: 10,
          left: isMobile ? '10%' : '25%',
          height: isMobile ? '14%' : '24%',
          bottom: isMobile ? '35%' : '15%',
          transition,
          willChange: 'transform, filter, opacity',
        };
      case 'right':
        return {
          transform: 'translateX(-50%) scale(0.75)',
          filter: 'blur(6px)',
          opacity: 0.4,
          zIndex: 10,
          left: isMobile ? '90%' : '75%',
          height: isMobile ? '14%' : '24%',
          bottom: isMobile ? '35%' : '15%',
          transition,
          willChange: 'transform, filter, opacity',
        };
      case 'back':
        return {
          transform: 'translateX(-50%) scale(0.6)',
          filter: 'blur(10px)',
          opacity: 0.2,
          zIndex: 5,
          left: '50%',
          height: isMobile ? '12%' : '20%',
          bottom: isMobile ? '35%' : '15%',
          transition,
          willChange: 'transform, filter, opacity',
        };
    }
  };

  return (
    <div
      style={{
        backgroundColor: IMAGES[activeIndex].bg,
        transition: 'background-color 650ms cubic-bezier(0.4,0,0.2,1)',
        fontFamily: "'Inter', sans-serif",
        position: 'relative',
        width: '100%',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '100vh',
          overflow: 'hidden',
        }}
      >
        {/* ── Grain overlay ── */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            pointerEvents: 'none',
            zIndex: 50,
            backgroundImage: GRAIN_SVG,
            backgroundSize: '200px 200px',
            backgroundRepeat: 'repeat',
            opacity: 0.4,
          }}
        />

        {/* ── Giant ghost text ── */}
        <div
          style={{
            position: 'absolute',
            insetInline: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            pointerEvents: 'none',
            userSelect: 'none',
            zIndex: 2,
            top: '18%',
          }}
        >
            <span
              key={activeIndex}
              style={{
                fontFamily: "'Anton', sans-serif",
                fontSize: 'clamp(60px, 18vw, 320px)',
                fontWeight: 900,
                color: 'white',
                opacity: 0.85,
                lineHeight: 1,
                textTransform: 'uppercase',
                letterSpacing: '-0.01em',
                whiteSpace: 'nowrap',
                animation: 'fadeInOut 650ms cubic-bezier(0.4,0,0.2,1)',
              }}
            >
              {IMAGES[activeIndex].bigText}
            </span>
        </div>

        {/* ── Top-left brand label ── */}
        <div
          style={{
            position: 'absolute',
            top: '2rem',
            left: isMobile ? '1.5rem' : '4rem',
            zIndex: 60,
            display: 'flex',
            flexDirection: 'column',
            gap: '0.25rem',
          }}
        >
          <div
            style={{
              color: 'white',
              fontSize: '1.25rem',
              fontWeight: 900,
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
              lineHeight: 1,
            }}
          >
            TOON<span style={{ opacity: 0.6 }}>HUB</span>
          </div>
          <div
            style={{
              fontSize: '0.65rem',
              color: 'white',
              opacity: 0.8,
              fontWeight: 600,
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
            }}
          >
            Premium Collectibles
          </div>
        </div>

        {/* ── Series Badge ── */}
        <div
          style={{
            position: 'absolute',
            top: '2rem',
            right: isMobile ? '1.5rem' : '4rem',
            zIndex: 60,
            border: '1px solid rgba(255,255,255,0.4)',
            padding: '6px 12px',
            borderRadius: '20px',
            color: 'white',
            fontSize: '0.7rem',
            fontWeight: 700,
            letterSpacing: '0.1em',
            backdropFilter: 'blur(4px)',
          }}
        >
          SERIES 01 / 2024
        </div>

        {/* ── Carousel figures ── */}
        <div style={{ position: 'absolute', inset: 0, zIndex: 3 }}>
          {IMAGES.map((img, idx) => {
            const role = getRole(idx);
            const roleStyle = getRoleStyle(role);
            return (
              <div
                key={idx}
                style={{
                  position: 'absolute',
                  aspectRatio: '0.6 / 1',
                  ...roleStyle,
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={img.src}
                  alt={`Character ${idx + 1}`}
                  draggable={false}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'contain',
                    objectPosition: 'bottom center',
                    display: 'block',
                  }}
                />
              </div>
            );
          })}
        </div>

        {/* ── Bottom-left text + nav ── */}
        {/* ── Bottom controls container ── */}
        <div
          style={{
            position: 'absolute',
            bottom: isMobile ? '2.5rem' : '4rem',
            left: isMobile ? '1.5rem' : '4rem',
            right: isMobile ? '1.5rem' : '4rem',
            zIndex: 60,
            display: 'flex',
            flexDirection: isMobile ? 'column' : 'row',
            justifyContent: 'space-between',
            alignItems: isMobile ? 'flex-start' : 'flex-end',
            gap: isMobile ? '1.5rem' : '2rem',
          }}
        >
          {/* Left Side: Product Info + Nav */}
          <div style={{ maxWidth: 450, width: '100%' }}>
            <div
              style={{
                display: 'flex',
                alignItems: isMobile ? 'flex-start' : 'center',
                flexDirection: isMobile ? 'column' : 'row',
                gap: isMobile ? '0.5rem' : '1rem',
                marginBottom: isMobile ? '1rem' : '1rem',
              }}
            >
              <h1
                style={{
                  fontWeight: 900,
                  textTransform: 'uppercase',
                  letterSpacing: '0.01em',
                  fontSize: isMobile ? 'clamp(1.25rem, 8vw, 2.5rem)' : '32px',
                  color: 'white',
                  lineHeight: 1,
                  margin: 0,
                }}
              >
                {IMAGES[activeIndex].title}
              </h1>
              <span
                style={{
                  fontSize: isMobile ? '0.75rem' : '0.85rem',
                  fontWeight: 800,
                  color: 'white',
                  background: 'rgba(255,255,255,0.25)',
                  padding: '4px 12px',
                  borderRadius: '20px',
                  letterSpacing: '0.05em',
                  whiteSpace: 'nowrap',
                  backdropFilter: 'blur(4px)',
                }}
              >
                {IMAGES[activeIndex].price}
              </span>
            </div>

            {!isMobile && (
              <>
                <p
                  style={{
                    fontSize: '0.95rem',
                    color: 'white',
                    opacity: 0.85,
                    lineHeight: 1.6,
                    marginBottom: '2rem',
                    fontWeight: 500,
                    textShadow: '0 2px 4px rgba(0,0,0,0.1)',
                  }}
                >
                  {IMAGES[activeIndex].desc}
                </p>
                <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center', marginBottom: '3rem' }}>
                  <button
                    style={{
                      padding: '14px 32px',
                      backgroundColor: 'white',
                      color: IMAGES[activeIndex].bg,
                      border: 'none',
                      borderRadius: '40px',
                      fontWeight: 800,
                      fontSize: '0.85rem',
                      textTransform: 'uppercase',
                      letterSpacing: '0.12em',
                      cursor: 'pointer',
                      transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                      boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLButtonElement).style.transform = 'translateY(-4px)';
                      (e.currentTarget as HTMLButtonElement).style.boxShadow = '0 8px 25px rgba(0,0,0,0.15)';
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLButtonElement).style.transform = 'translateY(0)';
                      (e.currentTarget as HTMLButtonElement).style.boxShadow = '0 4px 15px rgba(0,0,0,0.1)';
                    }}
                  >
                    ADD TO BAG
                  </button>

                  <div style={{ display: 'flex', gap: '0.75rem' }}>
                    {(
                      [
                        { dir: 'prev' as Direction, Icon: ArrowLeft },
                        { dir: 'next' as Direction, Icon: ArrowRight },
                      ] as const
                    ).map(({ dir, Icon }) => (
                      <button
                        key={dir}
                        onClick={() => navigate(dir)}
                        style={{
                          width: '3.5rem',
                          height: '3.5rem',
                          borderRadius: '50%',
                          border: '2px solid rgba(255,255,255,0.4)',
                          backgroundColor: 'transparent',
                          color: 'white',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          cursor: 'pointer',
                          transition: 'all 0.2s',
                        }}
                        onMouseEnter={(e) => {
                          (e.currentTarget as HTMLButtonElement).style.borderColor = 'white';
                          (e.currentTarget as HTMLButtonElement).style.backgroundColor = 'rgba(255,255,255,0.1)';
                        }}
                        onMouseLeave={(e) => {
                          (e.currentTarget as HTMLButtonElement).style.borderColor = 'rgba(255,255,255,0.4)';
                          (e.currentTarget as HTMLButtonElement).style.backgroundColor = 'transparent';
                        }}
                        aria-label={dir === 'prev' ? 'Previous' : 'Next'}
                      >
                        <Icon size={22} strokeWidth={2.5} />
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}

            {isMobile && (
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', width: '100%', marginTop: '0.5rem' }}>
                <div style={{ display: 'flex', gap: '0.75rem' }}>
                  {(
                    [
                      { dir: 'prev' as Direction, Icon: ArrowLeft },
                      { dir: 'next' as Direction, Icon: ArrowRight },
                    ] as const
                  ).map(({ dir, Icon }) => (
                    <button
                      key={dir}
                      onClick={() => navigate(dir)}
                      style={{
                        width: '3.25rem',
                        height: '3.25rem',
                        borderRadius: '50%',
                        border: '2px solid white',
                        backgroundColor: 'transparent',
                        color: 'white',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                        padding: 0,
                      }}
                    >
                      <Icon size={22} strokeWidth={2.5} />
                    </button>
                  ))}
                </div>

                <a
                  href="#"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                    fontFamily: "'Anton', sans-serif",
                    fontSize: 'clamp(18px, 6vw, 24px)',
                    fontWeight: 400,
                    color: 'white',
                    opacity: 0.95,
                    letterSpacing: '0.02em',
                    textTransform: 'uppercase',
                    textDecoration: 'none',
                    paddingBottom: '0.4rem',
                  }}
                >
                  DISCOVER
                  <ArrowRight size={22} strokeWidth={2.5} />
                </a>
              </div>
            )}
          </div>

          {/* Right Side: Discover link (Desktop only) */}
          {!isMobile && (
            <a
              href="#"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.6rem',
                fontFamily: "'Anton', sans-serif",
                fontSize: 'clamp(18px, 3.5vw, 42px)',
                fontWeight: 400,
                color: 'white',
                opacity: 0.95,
                letterSpacing: '0.05em',
                textTransform: 'uppercase',
                textDecoration: 'none',
                transition: 'opacity 0.2s, transform 0.2s',
                flexShrink: 0,
                paddingBottom: '0.5rem',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.opacity = '1';
                (e.currentTarget as HTMLAnchorElement).style.transform = 'translateX(5px)';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.opacity = '0.95';
                (e.currentTarget as HTMLAnchorElement).style.transform = 'translateX(0)';
              }}
            >
              DISCOVER SERIES
              <ArrowRight size={36} strokeWidth={2.5} />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
