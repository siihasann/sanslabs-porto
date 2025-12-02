"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Github, Linkedin, Twitter, Download, ArrowDown } from "lucide-react";
import LiquidEther from "./LiquidEther";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const taglineRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const socialRef = useRef<HTMLDivElement>(null);
  const floatingCardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Floating card
      gsap.to(floatingCardRef.current, {
        y: -20,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: "power1.inOut",
      });

      // Text intro animation
      const tl = gsap.timeline({
        defaults: { duration: 1, ease: "power3.out" },
      });

      tl.from(titleRef.current, { y: 100, opacity: 0, duration: 1.2 })
        .from(subtitleRef.current, { y: 50, opacity: 0 }, "-=0.6")
        .from(taglineRef.current, { y: 30, opacity: 0 }, "-=0.4")
        .from(
          ctaRef.current?.children || [],
          { y: 20, opacity: 0, stagger: 0.15 },
          "-=0.3"
        )
        .from(
          socialRef.current?.children || [],
          {
            scale: 0,
            opacity: 0,
            stagger: 0.1,
            ease: "back.out(1.7)",
          },
          "-=0.2"
        );

      // Parallax scroll for hero content only (not background)
      gsap.to(heroRef.current, {
        yPercent: -10,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    });

    return () => ctx.revert();
  }, []);

  const socialLinks = [
    { icon: Github, href: "#", label: "GitHub" },
    { icon: Linkedin, href: "#", label: "LinkedIn" },
    { icon: Twitter, href: "#", label: "Twitter" },
  ];

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Liquid Background */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <LiquidEther
          colors={["#5227FF", "#FF9FFC", "#B19EEF"]}
          mouseForce={20}
          cursorSize={120}
          isViscous={false}
          viscous={30}
          iterationsViscous={32}
          iterationsPoisson={32}
          resolution={0.5}
          isBounce={false}
          autoDemo={true}
          autoSpeed={0.45}
          autoIntensity={1.8}
          takeoverDuration={0.3}
          autoResumeDelay={2500}
          autoRampDuration={0.6}
        />
      </div>

      {/* HERO CONTENT */}
      <div className="container mx-auto px-6 relative z-10">
        <div ref={floatingCardRef} className="max-w-4xl mx-auto text-center">
          <div className="glass-card rounded-3xl p-12 md:p-16 glass-glow gradient-bg dark:gradient-bg-dark">
            <h1
              ref={titleRef}
              className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-gray-900 via-purple-900 to-gray-900 dark:from-white dark:via-purple-200 dark:to-white bg-clip-text text-transparent"
            >
              John Developer
            </h1>

            <p
              ref={subtitleRef}
              className="text-2xl md:text-3xl text-gray-700 dark:text-gray-200 mb-4 font-medium"
            >
              Frontend Developer
            </p>

            <p
              ref={taglineRef}
              className="text-lg md:text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed"
            >
              Crafting beautiful, interactive web experiences with modern
              technologies and creative animations.
            </p>

            <div
              ref={ctaRef}
              className="flex flex-col sm:flex-row gap-4 justify-center mb-8"
            >
              <button className="glass-card px-8 py-4 rounded-xl font-semibold flex items-center justify-center gap-2">
                <Download className="w-5 h-5" />
                Download Resume
              </button>
              <a
                href="#contact"
                className="glass-card px-8 py-4 rounded-xl font-semibold"
              >
                Get In Touch
              </a>
            </div>

            <div ref={socialRef} className="flex justify-center gap-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  aria-label={social.label}
                  className="glass-card w-12 h-12 rounded-full flex items-center justify-center"
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <a
          href="#about"
          className="glass-card w-12 h-12 rounded-full flex items-center justify-center"
        >
          <ArrowDown className="w-5 h-5" />
        </a>
      </div>
    </section>
  );
}
