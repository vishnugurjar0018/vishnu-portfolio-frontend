
import Link from "next/link";
import Image from "next/image";

const services = [
  { icon: "✎", name: "Graphic Design" },
  { icon: "◇", name: "Brand Identity" },
  { icon: "▣", name: "UI/UX Design" },
  { icon: "</>", name: "Web Development" },
];

const technologies = [
  { name: "React", color: "text-cyan-500", icon: "⚛" },
  { name: "Next.js", color: "text-gray-900", icon: "N" },
  { name: "Node.js", color: "text-green-600", icon: "JS" },
  { name: "MongoDB", color: "text-green-600", icon: "◈" },
];

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#F8F5FF] text-[#171321]">

      {/* Background Effects */}
      <div className="pointer-events-none absolute -left-40 top-10 -z-10 h-[500px] w-[500px] rounded-full bg-purple-300/35 blur-[150px]" />

      <div className="pointer-events-none absolute right-0 top-20 -z-10 h-[450px] w-[450px] rounded-full bg-fuchsia-200/40 blur-[140px]" />

      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.35]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(121,0,216,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(121,0,216,0.05) 1px, transparent 1px)",
          backgroundSize: "55px 55px",
        }}
      />

      {/* Main Container - Reduced Top Spacing */}
      <div className="mx-auto max-w-[1600px] px-5 pt-10 pb-10 sm:px-10 sm:pt-10 sm:pb-14 lg:px-16 lg:pt-8 lg:pb-12 xl:px-20">

        <div className="grid items-center gap-5 lg:grid-cols-[1.05fr_0.95fr] lg:gap-0">

          {/* LEFT CONTENT */}
          <div className="relative z-10 max-w-[700px]">

            {/* Location */}
            <div className="mb-6 flex items-center gap-3 sm:mb-8">
              <span className="text-2xl text-[#7900D8]">⌖</span>

              <span className="text-xs font-bold tracking-[2px] text-gray-700 sm:text-sm sm:tracking-[3px]">
                JAIPUR, RAJASTHAN, INDIA
              </span>

              <span className="ml-2 hidden h-px w-32 bg-gradient-to-r from-purple-500 to-transparent sm:block" />
            </div>

            {/* Heading */}
            <h1 className="text-[clamp(40px,5.5vw,76px)] font-extrabold leading-[1.03] tracking-[-0.055em] text-[#171321]">
              Creative Design &amp;
              <br />
              Web Development
              <br />

              <span className="bg-gradient-to-r from-[#7900D8] via-[#A855F7] to-[#C026D3] bg-clip-text text-transparent">
                Studio.
              </span>
            </h1>

            {/* Accent Line */}
            <div className="mt-5 h-[3px] w-36 rounded-full bg-gradient-to-r from-purple-600 to-fuchsia-500" />

            {/* Description */}
            <p className="mt-6 max-w-[600px] text-[15px] leading-7 text-gray-600 sm:mt-7 sm:text-[17px] sm:leading-8">
              <strong className="font-bold text-[#171321]">
                CRE8IVE CODERS
              </strong>{" "}
              is a Jaipur-based creative studio founded by{" "}
              <span className="font-semibold text-[#7900D8]">
                Vishnu Gurjar
              </span>
              , offering graphic design, brand identity and full-stack web
              development to help businesses build a strong digital presence
              and grow online.
            </p>

            {/* Services */}
            <div className="mt-7 flex max-w-[650px] flex-wrap items-center gap-y-4 sm:mt-8 sm:gap-y-5">
              {services.map((service, index) => (
                <div
                  key={service.name}
                  className={`flex items-center gap-2 px-2 sm:gap-3 sm:px-3 ${
                    index !== 0 ? "border-l border-purple-200" : ""
                  }`}
                >
                  <span className="text-xl font-semibold text-[#7900D8] sm:text-2xl">
                    {service.icon}
                  </span>

                  <span className="max-w-[90px] text-xs font-semibold leading-4 text-gray-700 sm:text-sm">
                    {service.name}
                  </span>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="mt-8 flex flex-wrap gap-3 sm:mt-10 sm:gap-4">
              <Link
                href="/portfolio"
                className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#7900D8] to-[#A000D8] px-6 py-3.5 text-sm font-bold text-white shadow-[0_8px_30px_rgba(121,0,216,0.22)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(121,0,216,0.35)] sm:px-8 sm:py-4"
              >
                Explore Projects
                <span className="text-lg transition-transform group-hover:translate-x-1">
                  →
                </span>
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center gap-3 rounded-full border border-purple-300 bg-white/80 px-6 py-3.5 text-sm font-bold text-[#7900D8] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-purple-500 hover:bg-purple-50 sm:px-8 sm:py-4"
              >
                Start a Project
                <span className="text-lg text-[#7900D8]">↗</span>
              </Link>
            </div>
          </div>

          {/* RIGHT SIDE IMAGE */}
          <div className="relative mx-auto flex min-h-[390px] w-full items-center justify-center sm:min-h-[520px] lg:min-h-[680px]">

            {/* Image Glow */}
            <div className="absolute left-1/2 top-1/2 h-[75%] w-[85%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-400/25 blur-[100px] sm:blur-[110px]" />

            {/* Laptop Image */}
            <Image
              src="/images/hero-bg3.webp"
              alt="CRE8IVE CODERS graphic design and web development workspace in Jaipur"
              width={1536}
              height={1024}
              priority
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 60vw"
              className="relative z-0 h-auto w-[110%] max-w-[650px] translate-y-8 scale-105 object-contain drop-shadow-[0_25px_55px_rgba(121,0,216,0.18)] sm:w-[115%] sm:max-w-[800px] sm:translate-y-10 sm:scale-110 lg:w-[130%] lg:max-w-[1000px] lg:translate-y-8"
            />

            {/* TECHNOLOGY BADGES */}
            <div className="absolute left-1/2 top-[9%] z-10 flex w-full -translate-x-1/2 flex-wrap justify-center gap-2 sm:top-[10%] sm:gap-3 lg:top-[11%]">
              {technologies.map((tech) => (
                <div
                  key={tech.name}
                  className="flex items-center gap-2 rounded-full border border-purple-200 bg-white/95 px-3 py-2 shadow-[0_8px_30px_rgba(121,0,216,0.10)] backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-purple-400 sm:gap-3 sm:px-4 sm:py-2.5"
                >
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-purple-50 text-base font-bold sm:h-8 sm:w-8 sm:text-lg ${tech.color}`}
                  >
                    {tech.icon}
                  </span>

                  <span className="whitespace-nowrap text-xs font-semibold text-gray-800 sm:text-sm">
                    {tech.name}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
