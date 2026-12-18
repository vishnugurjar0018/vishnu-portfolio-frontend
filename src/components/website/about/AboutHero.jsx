
import Image from "next/image";
import Link from "next/link";

export default function AboutHero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#080713] pb-20 pt-32 text-white sm:pt-36 lg:pb-24 lg:pt-40">

      {/* Background Glow */}
      <div className="pointer-events-none absolute -left-40 top-20 -z-10 h-[450px] w-[450px] rounded-full bg-purple-700/20 blur-[140px]" />

      <div className="pointer-events-none absolute -right-40 top-32 -z-10 h-[500px] w-[500px] rounded-full bg-fuchsia-700/15 blur-[150px]" />

      <div className="pointer-events-none absolute bottom-0 left-1/2 -z-10 h-[300px] w-[600px] -translate-x-1/2 rounded-full bg-purple-900/10 blur-[130px]" />

      {/* Subtle Grid */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
          backgroundSize: "55px 55px",
        }}
      />

      {/* Main Container */}
      <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-5 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:px-10">

        {/* LEFT CONTENT */}
        <div className="relative z-10 min-w-0">

          {/* Badge */}
          <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-purple-400/25 bg-purple-500/10 px-4 py-2 backdrop-blur-md">
            <span className="h-2 w-2 animate-pulse rounded-full bg-purple-400" />

            <span className="text-xs font-bold uppercase tracking-[2px] text-purple-300">
              Get To Know Me
            </span>
          </div>

          {/* Location */}
          <div className="mb-5 flex items-center gap-3">
            <span className="text-xl text-purple-400">⌖</span>

            <span className="text-xs font-bold tracking-[2px] text-gray-300 sm:text-sm sm:tracking-[3px]">
              JAIPUR, RAJASTHAN, INDIA
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="font-heading text-[clamp(38px,5vw,68px)] font-extrabold leading-[1.08] tracking-[-0.045em] text-white">
            I'm Vishnu Gurjar,

            <span className="mt-2 block bg-gradient-to-r from-[#A855F7] via-[#C084FC] to-[#9333EA] bg-clip-text text-transparent">
              Graphic Designer & Full Stack Developer.
            </span>
          </h1>

          {/* Accent Line */}
          <div className="mt-6 h-[3px] w-32 rounded-full bg-gradient-to-r from-purple-500 to-fuchsia-400" />

          {/* SEO Description */}
          <div className="mt-7 max-w-2xl space-y-4">

            <p className="text-[15px] leading-7 text-gray-300 sm:text-base sm:leading-8">
              I'm <strong className="font-bold text-white">Vishnu Gurjar</strong>,
              a creative graphic designer and full stack web developer based
              in <strong className="font-semibold text-purple-300">Jaipur, Rajasthan</strong>.
              I specialize in creating professional graphic designs, brand
              identities, UI/UX designs and modern, responsive websites.
            </p>

            <p className="text-[15px] leading-7 text-gray-300 sm:text-base sm:leading-8">
              Through <strong className="font-bold text-white">CRE8IVE CODERS</strong>,
              I help startups, entrepreneurs and businesses build a strong
              digital presence with creative design solutions and custom
              website development.
            </p>

            <p className="text-[15px] leading-7 text-gray-300 sm:text-base sm:leading-8">
              From logo design and branding to full-stack web development
              using <span className="font-semibold text-purple-300">React.js, Next.js,
              Node.js and MongoDB</span>, my goal is to turn creative ideas
              into meaningful digital experiences.
            </p>

          </div>

          {/* Expertise */}
          <div className="mt-8 flex max-w-2xl flex-wrap gap-3">

            {[
              "Graphic Design",
              "Brand Identity",
              "UI/UX Design",
              "Web Development",
              "MERN Stack",
            ].map((item) => (
              <span
                key={item}
                className="rounded-full border border-purple-400/25 bg-purple-500/10 px-4 py-2 text-xs font-semibold text-gray-200 transition hover:border-purple-400/60 hover:bg-purple-500/20 sm:text-sm"
              >
                {item}
              </span>
            ))}

          </div>

          {/* Buttons */}
          <div className="mt-9 flex flex-wrap gap-3">

            <Link
              href="/portfolio"
              className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-purple-600 to-fuchsia-600 px-7 py-3.5 text-sm font-bold text-white shadow-[0_8px_30px_rgba(147,51,234,0.3)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(147,51,234,0.5)]"
            >
              Explore My Work

              <span className="text-lg transition-transform group-hover:translate-x-1">
                →
              </span>
            </Link>

            <Link
              href="/contact"
              className="inline-flex items-center gap-3 rounded-full border border-purple-400/60 bg-white/[0.03] px-7 py-3.5 text-sm font-bold text-white transition duration-300 hover:-translate-y-1 hover:border-purple-300 hover:bg-purple-500/15"
            >
              Let's Talk

              <span className="text-lg text-purple-300">↗</span>
            </Link>

          </div>

          {/* Social Links */}
          <div className="mt-9 flex flex-wrap items-center gap-6">

            <a
              href="https://instagram.com/cre8ive.coders"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow CRE8IVE CODERS on Instagram"
              className="text-sm font-semibold text-gray-400 transition hover:text-purple-400"
            >
              Instagram ↗
            </a>

            <a
              href="https://www.linkedin.com/in/vishnu-gurjar-30473a274/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Connect with Vishnu Gurjar on LinkedIn"
              className="text-sm font-semibold text-gray-400 transition hover:text-purple-400"
            >
              LinkedIn ↗
            </a>

            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View GitHub profile"
              className="text-sm font-semibold text-gray-400 transition hover:text-purple-400"
            >
              GitHub ↗
            </a>

          </div>
        </div>

        {/* RIGHT CONTENT - PROFILE */}
        <div className="relative mx-auto w-full max-w-[460px]">

          {/* Outer Glow */}
          <div className="absolute inset-5 rounded-full bg-purple-600/25 blur-[100px]" />

          {/* Decorative Border */}
          <div className="absolute -left-3 -top-3 h-full w-full rounded-[32px] border border-purple-400/40 sm:-left-5 sm:-top-5" />

          {/* Profile Card */}
          <div className="relative overflow-hidden rounded-[32px] border border-purple-400/20 bg-[#110C20] p-3 shadow-[0_25px_80px_rgba(0,0,0,0.5)] sm:p-4">

            {/* Image */}
            <div className="relative aspect-[4/4.3] overflow-hidden rounded-[24px] bg-[#1B1230]">

              <Image
                src="/images/profile.png"
                alt="Vishnu Gurjar, graphic designer and full stack web developer in Jaipur"
                fill
                priority
                sizes="(max-width: 768px) 90vw, 460px"
                className="object-cover object-center"
              />

              {/* Image Overlay */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080713]/50 via-transparent to-transparent" />

            </div>

            {/* Profile Details */}
            <div className="px-3 pb-3 pt-5 sm:px-4">

              <h2 className="font-heading text-2xl font-bold text-white">
                Vishnu Gurjar
              </h2>

              <p className="mt-2 text-sm leading-6 text-gray-400 sm:text-base">
                Creative Designer & Full Stack Developer
              </p>

              <div className="mt-5 flex items-center gap-2 border-t border-white/10 pt-4">
                <span className="h-2 w-2 rounded-full bg-green-400 shadow-[0_0_12px_rgba(74,222,128,0.7)]" />

                <span className="text-xs font-medium text-gray-400">
                  Available for Creative Projects
                </span>
              </div>

            </div>
          </div>

          {/* Floating Card - Passion */}
          <div className="absolute -right-2 top-8 rounded-2xl border border-purple-400/30 bg-[#171027]/95 px-4 py-3 shadow-xl backdrop-blur-xl sm:-right-8 sm:px-5">

            <p className="text-xs font-medium text-gray-400">
              My Passion
            </p>

            <p className="mt-1 font-heading text-base font-bold text-purple-300 sm:text-lg">
              Design & Develop
            </p>

          </div>

          {/* Floating Card - Creative */}
          <div className="absolute -bottom-5 -left-2 rounded-2xl border border-purple-400/30 bg-[#171027]/95 px-4 py-3 shadow-xl backdrop-blur-xl sm:-left-8 sm:px-5">

            <p className="font-heading text-sm font-bold text-purple-300 sm:text-base">
              Creative + Technology
            </p>

          </div>

        </div>
      </div>
    </section>
  );
}
