
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const services = [
  "Graphic Design",
  "Brand Identity",
  "UI/UX Design",
  "Web Development",
];

const technologies = [
  { name: "React.js", symbol: "⚛" },
  { name: "Next.js", symbol: "N" },
  { name: "Node.js", symbol: "JS" },
  { name: "MongoDB", symbol: "◈" },
  { name: "Tailwind CSS", symbol: "✦" },
];

const slides = [
  {
    eyebrow: "Creative Studio · Jaipur, India",
    title: "Building Digital",
    secondLine: "Experiences with",
    highlight: "Creative Thinking.",
    description: (
      <>
        <strong className="font-bold text-[#171321]">CRE8IVE CODERS</strong>{" "}
        is a creative design and web development studio founded by{" "}
        <span className="font-semibold text-[#7900D8]">Vishnu Gurjar</span>.
        We create impactful brand identities, engaging designs and modern
        websites that help businesses grow digitally.
      </>
    ),
    services,
    background: `
      radial-gradient(ellipse at 5% 20%, rgba(194,218,255,.34), transparent 38%),
      radial-gradient(ellipse at 95% 15%, rgba(255,224,199,.30), transparent 36%),
      radial-gradient(ellipse at 50% 95%, rgba(225,205,255,.25), transparent 42%)
    `,
    button: "Explore Portfolio",
  },
  {
    eyebrow: "Creative Design · Brand Identity",
    title: "Brands That Make",
    secondLine: "A Lasting",
    highlight: "Impression.",
    description: (
      <>
        We design memorable visual identities that give businesses a
        distinctive personality. From creative logos to complete brand
        experiences, we turn ideas into meaningful designs.
      </>
    ),
    services: [
      "Logo Design",
      "Brand Identity",
      "Social Media Design",
      "Print Design",
    ],
    background: `
      radial-gradient(ellipse at 8% 15%, rgba(255,219,201,.36), transparent 38%),
      radial-gradient(ellipse at 92% 20%, rgba(220,204,255,.32), transparent 40%),
      radial-gradient(ellipse at 50% 100%, rgba(255,232,207,.25), transparent 42%)
    `,
    button: "Explore Designs",
  },
  {
    eyebrow: "Web Development · Modern Technology",
    title: "Websites Built",
    secondLine: "To Grow Your",
    highlight: "Business.",
    description: (
      <>
        We build modern, responsive and high-performance websites using
        Next.js, React.js and the MERN stack. Digital solutions designed
        to deliver better experiences and help your business grow.
      </>
    ),
    services: ["Next.js", "React.js", "MERN Stack", "E-Commerce"],
    background: `
      radial-gradient(ellipse at 5% 18%, rgba(190,225,255,.38), transparent 40%),
      radial-gradient(ellipse at 95% 15%, rgba(220,205,255,.32), transparent 38%),
      radial-gradient(ellipse at 50% 100%, rgba(200,235,240,.22), transparent 42%)
    `,
    button: "View Web Projects",
  },
  {
    eyebrow: "UI/UX Design · User Experience",
    title: "Beautiful Interfaces.",
    secondLine: "Better",
    highlight: "Experiences.",
    description: (
      <>
        We create clean, intuitive and user-friendly digital experiences.
        From website layouts to responsive interfaces, every detail is
        designed to make your brand stand out.
      </>
    ),
    services: [
      "UI Design",
      "UX Research",
      "Web Interfaces",
      "Responsive Design",
    ],
    background: `
      radial-gradient(ellipse at 5% 15%, rgba(220,207,255,.36), transparent 40%),
      radial-gradient(ellipse at 95% 20%, rgba(255,224,205,.30), transparent 38%),
      radial-gradient(ellipse at 50% 100%, rgba(205,226,255,.25), transparent 42%)
    `,
    button: "Let's Collaborate",
  },
];

// Floating Graphic & Development Elements
const floatingElements = [
  {
    icon: "</>",
    top: "12%",
    left: "7%",
    size: "text-4xl",
    speed: 1,
  },
  {
    icon: "✎",
    top: "25%",
    right: "7%",
    size: "text-5xl",
    speed: -1,
  },
  {
    icon: "◈",
    bottom: "25%",
    left: "5%",
    size: "text-5xl",
    speed: 1.3,
  },
  {
    icon: "{ }",
    bottom: "18%",
    right: "8%",
    size: "text-3xl",
    speed: -1.2,
  },
  {
    icon: "✥",
    top: "55%",
    left: "14%",
    size: "text-3xl",
    speed: 0.8,
  },
  {
    icon: "⌘",
    top: "60%",
    right: "15%",
    size: "text-4xl",
    speed: -0.8,
  },
  {
    icon: "✦",
    top: "8%",
    right: "28%",
    size: "text-2xl",
    speed: 1.5,
  },
  {
    icon: "01",
    bottom: "12%",
    left: "35%",
    size: "text-2xl",
    speed: -1.5,
  },
  {
    icon: "F",
    top: "40%",
    right: "27%",
    size: "text-3xl",
    speed: 1.2,
  },
  {
    icon: "+</>",
    bottom: "10%",
    right: "38%",
    size: "text-2xl",
    speed: -1,
  },
];

export default function Hero() {
  const [activeSlide, setActiveSlide] = useState(0);

  const [slideDirection, setSlideDirection] = useState(1);

  const [mousePosition, setMousePosition] = useState({
    x: 0,
    y: 0,
  });

  // Automatic Horizontal Slider
  useEffect(() => {
    const interval = setInterval(() => {
      setSlideDirection(1);
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  // Mouse Movement
  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();

    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    setMousePosition({ x, y });
  };

  // Reset Mouse Position
  const handleMouseLeave = () => {
    setMousePosition({ x: 0, y: 0 });
  };

  // Next Slide
  const nextSlide = () => {
    setSlideDirection(1);
    setActiveSlide((prev) => (prev + 1) % slides.length);
  };

  // Previous Slide
  const prevSlide = () => {
    setSlideDirection(-1);
    setActiveSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  // Dot Navigation
  const goToSlide = (index) => {
    if (index === activeSlide) return;

    setSlideDirection(index > activeSlide ? 1 : -1);
    setActiveSlide(index);
  };

  const currentSlide = slides[activeSlide];

  // Text Parallax
  const getParallaxStyle = (intensity) => ({
    transform: `translate3d(${mousePosition.x * intensity}px, ${
      mousePosition.y * intensity
    }px, 0)`,
    transition: "transform 0.25s ease-out",
    willChange: "transform",
  });

  return (
    <section
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative isolate overflow-hidden bg-[#FCFBFF] px-4 pt-0 pb-8 text-[#171321] sm:px-6 sm:pb-12 lg:px-10 lg:pb-14"
    >
      {/* Dynamic Background */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 transition-all duration-1000"
        style={{ background: currentSlide.background }}
      />

      {/* Main Hero Card */}
      <div className="relative mx-auto max-w-[1450px] overflow-hidden rounded-[28px] border border-white/90 bg-white/65 px-5 py-14 shadow-[0_20px_80px_rgba(65,35,100,0.055)] backdrop-blur-[2px] sm:rounded-[36px] sm:px-10 sm:py-20 lg:px-16 lg:py-24">

        {/* Inner Background */}
        <div
          className="pointer-events-none absolute inset-0 -z-10 transition-all duration-1000"
          style={{ background: currentSlide.background }}
        />

        {/* Floating Creative Background Elements */}
        <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">

          {floatingElements.map((item, index) => (
            <div
              key={index}
              className={`floating-element absolute ${item.size} font-bold text-[#7900D8]/20`}
              style={{
                top: item.top,
                left: item.left,
                right: item.right,
                bottom: item.bottom,
                transform: `translate3d(${
                  mousePosition.x * 25 * item.speed
                }px, ${mousePosition.y * 25 * item.speed}px, 0)`,
                animationDelay: `${index * -0.7}s`,
              }}
            >
              {item.icon}
            </div>
          ))}

          {/* Decorative Dots */}
          <div
            className="floating-dot absolute left-[25%] top-[20%] h-3 w-3 rounded-full bg-purple-300/50"
            style={{
              transform: `translate(${mousePosition.x * 18}px, ${mousePosition.y * 18}px)`,
            }}
          />

          <div
            className="floating-dot absolute bottom-[22%] right-[25%] h-4 w-4 rounded-full bg-blue-300/40"
            style={{
              transform: `translate(${mousePosition.x * -20}px, ${mousePosition.y * -20}px)`,
            }}
          />

          <div
            className="floating-dot absolute right-[12%] top-[42%] h-2 w-2 rounded-full bg-pink-300/60"
            style={{
              transform: `translate(${mousePosition.x * 15}px, ${mousePosition.y * -15}px)`,
            }}
          />
        </div>

        {/* Horizontal Slide Content */}
        <div
          key={activeSlide}
          className={`hero-slide-content relative z-10 ${
            slideDirection === 1
              ? "slide-from-right"
              : "slide-from-left"
          }`}
        >
          {/* Top Label */}
          <div className="mb-8 flex justify-center">
            <div
              className="inline-flex items-center gap-2 rounded-full border border-purple-200 bg-white/80 px-4 py-2"
              style={getParallaxStyle(5)}
            >
              <span className="h-2 w-2 rounded-full bg-[#7900D8]" />

              <span className="text-[10px] font-bold uppercase tracking-[1.5px] text-[#7900D8] sm:text-xs sm:tracking-[2px]">
                {currentSlide.eyebrow}
              </span>
            </div>
          </div>

          {/* Heading */}
          <div className="mx-auto max-w-[1050px] text-center">
            <h1
              className="text-[clamp(37px,6.5vw,82px)] font-extrabold leading-[1.08] tracking-[-0.065em] text-[#171321]"
              style={getParallaxStyle(12)}
            >
              {currentSlide.title}
              <br />
              {currentSlide.secondLine}
              <br />

              <span className="bg-gradient-to-r from-[#7900D8] via-[#9B45E8] to-[#C026D3] bg-clip-text text-transparent">
                {currentSlide.highlight}
              </span>
            </h1>

            {/* Description */}
            <p
              className="mx-auto mt-7 max-w-[670px] text-sm leading-7 text-gray-600 sm:mt-8 sm:text-base sm:leading-8 lg:text-lg"
              style={getParallaxStyle(8)}
            >
              {currentSlide.description}
            </p>

            {/* Services */}
            <div
              className="mt-7 flex flex-wrap items-center justify-center gap-2"
              style={getParallaxStyle(6)}
            >
              {currentSlide.services.map((service) => (
                <span
                  key={service}
                  className="rounded-full border border-purple-100 bg-white/80 px-3 py-1.5 text-xs font-semibold text-gray-700 sm:px-4 sm:py-2 sm:text-sm"
                >
                  {service}
                </span>
              ))}
            </div>

            {/* CTA Buttons */}
            <div
              className="mt-9 flex flex-wrap items-center justify-center gap-3 sm:mt-10 sm:gap-4"
              style={getParallaxStyle(4)}
            >
              <Link
                href="/portfolio"
                className="group inline-flex items-center gap-3 rounded-full bg-[#171321] px-7 py-3.5 text-sm font-bold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[#7900D8] sm:px-8 sm:py-4"
              >
                {currentSlide.button}

                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#171321] transition-transform group-hover:rotate-45">
                  ↗
                </span>
              </Link>

              <Link
                href="/contact"
                className="group inline-flex items-center gap-3 rounded-full border border-purple-200 bg-white/85 px-7 py-3.5 text-sm font-bold text-[#7900D8] transition-all duration-300 hover:-translate-y-1 hover:border-[#7900D8] hover:bg-purple-50 sm:px-8 sm:py-4"
              >
                Let's Collaborate

                <span className="text-lg transition-transform group-hover:translate-x-1">
                  →
                </span>
              </Link>
            </div>
          </div>
        </div>

        {/* Slide Navigation */}
        <div className="relative z-10 mt-12 flex items-center justify-center gap-5 sm:mt-14">

          <button
            type="button"
            onClick={prevSlide}
            aria-label="Previous slide"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-purple-200 bg-white/90 text-lg text-[#7900D8] transition-all hover:bg-[#7900D8] hover:text-white"
          >
            ←
          </button>

          <div className="flex items-center gap-2.5">
            {slides.map((slide, index) => (
              <button
                key={slide.eyebrow}
                type="button"
                onClick={() => goToSlide(index)}
                aria-label={`Go to slide ${index + 1}`}
                aria-current={activeSlide === index ? "true" : undefined}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  activeSlide === index
                    ? "w-8 bg-[#7900D8]"
                    : "w-2.5 bg-purple-200 hover:bg-purple-400"
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next slide"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-purple-200 bg-white/90 text-lg text-[#7900D8] transition-all hover:bg-[#7900D8] hover:text-white"
          >
            →
          </button>
        </div>

        {/* Bottom Divider */}
        <div className="relative z-10 mx-auto mt-12 max-w-[1050px] border-t border-purple-100/80 sm:mt-16" />

        {/* Technology Showcase */}
        <div className="relative z-10 mx-auto mt-9 max-w-[1100px]">
          <p className="mb-7 text-center text-[10px] font-bold uppercase tracking-[2.5px] text-gray-400 sm:text-xs">
            Design & Technology We Work With
          </p>

          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-5 sm:gap-x-12 lg:gap-x-16">
            {technologies.map((tech) => (
              <div
                key={tech.name}
                className="group flex items-center gap-2.5 transition-all duration-300 hover:-translate-y-1"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-purple-50 text-base font-bold text-[#7900D8] transition-colors group-hover:bg-[#7900D8] group-hover:text-white">
                  {tech.symbol}
                </span>

                <span className="text-sm font-bold tracking-tight text-gray-600 transition-colors group-hover:text-[#7900D8] sm:text-base">
                  {tech.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Animation CSS */}
      <style jsx>{`
        /* Horizontal Slide From Right */
        @keyframes slideFromRight {
          from {
            opacity: 0;
            transform: translate3d(70px, 0, 0);
          }

          to {
            opacity: 1;
            transform: translate3d(0, 0, 0);
          }
        }

        /* Horizontal Slide From Left */
        @keyframes slideFromLeft {
          from {
            opacity: 0;
            transform: translate3d(-70px, 0, 0);
          }

          to {
            opacity: 1;
            transform: translate3d(0, 0, 0);
          }
        }

        .slide-from-right {
          animation: slideFromRight 650ms cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        .slide-from-left {
          animation: slideFromLeft 650ms cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        /* Floating Elements */
        .floating-element {
          animation: floatingMove 5s ease-in-out infinite;
          transition: transform 0.25s ease-out;
          user-select: none;
        }

        @keyframes floatingMove {
          0%,
          100% {
            margin-top: 0;
          }

          50% {
            margin-top: -18px;
          }
        }

        /* Floating Dots */
        .floating-dot {
          animation: dotFloat 6s ease-in-out infinite;
          transition: transform 0.25s ease-out;
        }

        @keyframes dotFloat {
          0%,
          100% {
            margin-top: 0;
          }

          50% {
            margin-top: -12px;
          }
        }

        /* Mobile */
        @media (max-width: 768px) {
          .floating-element {
            opacity: 0.35;
            font-size: 22px;
          }

          .slide-from-right {
            animation-duration: 550ms;
          }

          .slide-from-left {
            animation-duration: 550ms;
          }
        }

        /* Reduced Motion */
        @media (prefers-reduced-motion: reduce) {
          .hero-slide-content,
          .floating-element,
          .floating-dot {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}
