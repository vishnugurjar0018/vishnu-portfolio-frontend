
import Link from "next/link";
import Image from "next/image";

const technologies = ["React", "Next.js", "Node.js", "MongoDB"];

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#FAF7FF] text-[#171321]">

      {/* Background Decorations */}
      <div className="pointer-events-none absolute -left-40 top-0 -z-10 h-[420px] w-[420px] rounded-full bg-purple-200/40 blur-[120px]" />
      <div className="pointer-events-none absolute -right-32 top-10 -z-10 h-[420px] w-[420px] rounded-full bg-fuchsia-200/30 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 left-1/2 -z-10 h-48 w-96 -translate-x-1/2 rounded-full bg-violet-200/20 blur-[100px]" />

      {/* Subtle Grid */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.18]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(121,0,216,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(121,0,216,0.07) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          maskImage: "linear-gradient(to bottom, black, transparent 85%)",
        }}
      />

      {/* Main Container */}
      <div className="mx-auto grid max-w-[1400px] items-center gap-5 px-6 py-4 sm:px-10 sm:py-5 lg:min-h-[480px] lg:grid-cols-[1fr_1fr] lg:gap-6 lg:px-16 lg:py-5 xl:px-20">

        {/* LEFT CONTENT */}
        <div className="relative z-10 flex min-w-0 flex-col justify-center lg:py-2">

          {/* Intro Badge */}
          <div className="mb-5 inline-flex w-fit items-center gap-3 rounded-full border border-purple-200/80 bg-white/80 px-4 py-2.5 shadow-[0_4px_20px_rgba(121,0,216,0.06)] backdrop-blur-sm">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#7900D8] opacity-40" />
              <span className="relative h-2.5 w-2.5 rounded-full bg-[#7900D8]" />
            </span>

            <span className="text-[11px] font-bold tracking-[2px] text-[#7900D8] sm:text-xs">
              HELLO, I'M VISHNU GURJAR
            </span>
          </div>

          {/* Heading */}
          <h1 className="text-[clamp(32px,4vw,58px)] font-extrabold leading-[1.16] tracking-[-0.045em] text-[#171321]">
            <span className="block">
              Creative Designer
            </span>

            <span className="mt-1 block">
              & Full Stack{" "}
              <span className="bg-gradient-to-r from-[#7900D8] via-[#9B28E8] to-[#C000E8] bg-clip-text text-transparent">
                Developer.
              </span>
            </span>
          </h1>

          {/* Decorative Line */}
          <div className="mt-5 h-1 w-20 rounded-full bg-gradient-to-r from-[#7900D8] to-[#C000E8]" />

          {/* Description */}
          <p className="mt-5 max-w-xl text-[15px] leading-7 text-gray-600 sm:text-[17px]">
            I design stunning visuals and build modern,
            high-performance web experiences that help
            brands stand out in the digital world.
          </p>

          {/* Buttons */}
          <div className="mt-6 flex flex-wrap items-center gap-4">

            <Link
              href="/portfolio"
              className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#7900D8] to-[#9700E8] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_10px_25px_rgba(121,0,216,0.22)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_30px_rgba(121,0,216,0.3)]"
            >
              View My Work
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </Link>

            <Link
              href="/contact"
              className="group inline-flex items-center gap-3 rounded-full border border-purple-200 bg-white/80 px-7 py-3.5 text-sm font-semibold text-[#7900D8] shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#7900D8] hover:bg-purple-50"
            >
              Let's Talk
              <span className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
                ↗
              </span>
            </Link>

          </div>

          {/* Technologies */}
          <div className="mt-7 border-t border-purple-200/80 pt-5">

            <p className="mb-3 text-[11px] font-bold uppercase tracking-[2.5px] text-gray-500">
              What I Work With
            </p>

            <div className="flex flex-wrap gap-2.5">
              {technologies.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-purple-100 bg-white/90 px-4 py-2 text-xs font-semibold text-gray-600 shadow-[0_3px_12px_rgba(0,0,0,0.025)] transition-all duration-300 hover:-translate-y-1 hover:border-purple-300 hover:bg-purple-50 hover:text-[#7900D8]"
                >
                  {item}
                </span>
              ))}
            </div>

          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="relative flex h-[280px] w-full items-center justify-center sm:h-[350px] lg:h-[420px]">

          {/* Main Image Glow */}
          <div className="pointer-events-none absolute left-1/2 top-1/2 h-[75%] w-[90%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-300/40 blur-[100px]" />

          {/* Decorative Ring */}
          <div className="pointer-events-none absolute left-1/2 top-1/2 h-[78%] w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-purple-300/30" />

          <div className="pointer-events-none absolute left-1/2 top-1/2 h-[92%] w-[92%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-purple-200/60" />

          {/* Floating Accent */}
          <div className="pointer-events-none absolute right-[12%] top-[12%] h-4 w-4 rounded-full bg-gradient-to-br from-purple-500 to-fuchsia-500 shadow-[0_0_25px_rgba(192,0,232,0.5)]" />

          <div className="pointer-events-none absolute bottom-[15%] left-[8%] h-3 w-3 rounded-full bg-[#7900D8] shadow-[0_0_20px_rgba(121,0,216,0.5)]" />

          {/* Hero Image */}
          <Image
            src="/images/hero-devicev.png"
            alt="VK Creations website displayed on laptop, tablet and smartphone"
            width={1536}
            height={1024}
            priority
            sizes="(max-width: 1023px) 100vw, 50vw"
            className="relative z-10 h-full w-full object-contain object-center drop-shadow-[0_20px_30px_rgba(80,30,120,0.12)] transition-transform duration-700 hover:scale-[1.035]"
          />

        </div>

      </div>
    </section>
  );
}
