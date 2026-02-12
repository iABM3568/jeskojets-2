'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection() {
  const leftHandRef = useRef<HTMLDivElement>(null);
  const rightHandRef = useRef<HTMLDivElement>(null);
  const sparkRef = useRef<HTMLDivElement>(null);
  const whiteScreenRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Initial state - hands are visible on either side
      gsap.set(leftHandRef.current, {
        x: -20,
        y: 0,
        opacity: 1,
        scale: 1,
      });

      gsap.set(rightHandRef.current, {
        x: 20,
        y: 0,
        opacity: 1,
        scale: 1,
      });

      // Initial spark state - hidden
      gsap.set(sparkRef.current, {
        opacity: 0,
        scale: 0,
      });

      // Initial white screen state - hidden
      gsap.set(whiteScreenRef.current, {
        opacity: 0,
      });

      // Set initial text state - visible and centered
      gsap.set(textRef.current, {
        y: 0,
        opacity: 1,
        scale: 1,
        filter: 'blur(0px)',
      });

      // Cinematic text fade - separate timeline ending at 50% for controlled luxury fade
      gsap.to(textRef.current, {
        y: -200,
        opacity: 0,
        scale: 0.9,
        filter: 'blur(10px)',
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: '50%', // Text completes fade by 50% scroll
          scrub: true,
          // No pin here - the main timeline handles pinning
        },
      });

      // Main luxury 4-phase timeline
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: '+=2000', // Extended scroll range for luxury pacing
          scrub: true,
          pin: true,
        },
      });

      // ═══════════════════════════════════════════════════════
      // Phase 1: Hands Approach (0% → 40%)
      // ═══════════════════════════════════════════════════════
      tl.to(
        leftHandRef.current,
        {
          x: 220, // Reduced from 300 to prevent overlap
          ease: 'none',
        },
        0
      )
        .to(
          rightHandRef.current,
          {
            x: -220, // Reduced from 300 to prevent overlap
            ease: 'none',
          },
          0
        )

        // ═══════════════════════════════════════════════════════
        // Phase 2: Hands Stop (40% → 50%)
        // No animation - hands hold position for anticipation
        // ═══════════════════════════════════════════════════════

        // ═══════════════════════════════════════════════════════
        // Phase 3: Spark Ignites (50% → 65%)
        // ═══════════════════════════════════════════════════════
        .to(
          sparkRef.current,
          {
            opacity: 1,
            scale: 1,
            ease: 'power2.out',
            duration: 0.15,
          },
          0.5
        )

        // ═══════════════════════════════════════════════════════
        // Phase 4: Spark Expands & White Takeover (65% → 100%)
        // ═══════════════════════════════════════════════════════

        // Spark expands with blur (65% → 75%)
        .to(
          sparkRef.current,
          {
            scale: 40,
            filter: 'blur(20px)',
            ease: 'power3.in',
            duration: 0.1,
          },
          0.65
        )

        // White screen fades in (75% → 100%)
        .to(
          whiteScreenRef.current,
          {
            opacity: 1,
            ease: 'none',
            duration: 0.25,
          },
          0.75
        );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-[var(--background)] via-[var(--background-tertiary)] to-[var(--background)] transition-colors duration-500"
    >
      {/* Ambient background effects */}
      <div className="absolute inset-0 opacity-20 transition-opacity duration-500">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[var(--accent-secondary)]/10 via-transparent to-transparent" />
      </div>

      {/* Subtle grid pattern */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(212,175,55,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(212,175,55,0.03)_1px,transparent_1px)] bg-[size:100px_100px]" />
      </div>

      {/* White screen overlay - fixed position for takeover */}
      <div
        ref={whiteScreenRef}
        className="fixed inset-0 bg-white z-50 pointer-events-none"
        style={{ willChange: 'opacity' }}
      />

      {/* Content container */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6">
        {/* Central text - centered vertically and horizontally */}
        <div
          ref={textRef}
          className="relative z-20 text-center select-none"
        >
          <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight">
            <span className="block bg-gradient-to-r from-[var(--foreground)] via-[var(--foreground-secondary)] to-[var(--foreground)] bg-clip-text text-transparent">
              We build
            </span>
            <span className="block mt-2 bg-gradient-to-r from-[var(--accent-primary)] via-[var(--accent-secondary)] to-[var(--accent-primary)] bg-clip-text text-transparent">
              Digital Future
            </span>
          </h1>
        </div>

        {/* Hands container - absolutely positioned to not affect text centering */}
        <div className="absolute inset-0 pointer-events-none">
          {/* Left hand */}
          <div
            ref={leftHandRef}
            className="absolute left-0 top-[40%] -translate-y-1/2 w-[800px] h-[600px] pointer-events-none"
            style={{ willChange: 'transform' }}
          >
            <Image
              src="/assets/left-hand-1.webp"
              alt="Left hand"
              fill
              className="object-contain drop-shadow-2xl transition-all duration-500"
              priority
            />
          </div>

          {/* Spark effect - centered between hands */}
          <div
            ref={sparkRef}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 pointer-events-none z-30"
            style={{ willChange: 'transform, opacity, filter' }}
          >
            <Image
              src="/assets/spark-5.webp"
              alt="Connection spark"
              fill
              className="object-contain"
              priority
            />
          </div>

          {/* Right hand */}
          <div
            ref={rightHandRef}
            className="absolute right-0 top-[40%] -translate-y-1/2 w-[800px] h-[600px] pointer-events-none"
            style={{ willChange: 'transform' }}
          >
            <Image
              src="/assets/right-hand-1.webp"
              alt="Right hand"
              fill
              className="object-contain drop-shadow-2xl transition-all duration-500"
              priority
            />
          </div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[var(--background)] to-transparent transition-colors duration-500" />
    </section>
  );
}
