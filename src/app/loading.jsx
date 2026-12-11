
"use client";

export default function Loading() {
  return (
    <div className="fixed inset-0 z-[9999] flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#FAF7FF]">

      {/* Background Grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.25]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(121,0,216,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(121,0,216,0.06) 1px, transparent 1px)",
          backgroundSize: "45px 45px",
        }}
      />

      {/* Background Glows */}
      <div className="pointer-events-none absolute -left-40 -top-32 h-[400px] w-[400px] rounded-full bg-purple-300/40 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-40 -right-32 h-[450px] w-[450px] rounded-full bg-fuchsia-200/40 blur-[130px]" />

      {/* Decorative Circles */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[280px] w-[280px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-purple-200/40 sm:h-[360px] sm:w-[360px]" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[340px] w-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-purple-200/50 sm:h-[430px] sm:w-[430px]" />

      {/* Main Loader */}
      <div className="relative z-10 flex flex-col items-center">

        {/* Logo Icon */}
        <div className="relative mb-7 flex h-20 w-20 items-center justify-center rounded-[25px] bg-gradient-to-br from-[#7900D8] to-[#B000E8] shadow-[0_15px_40px_rgba(121,0,216,0.28)] animate-float">
          <span className="text-3xl font-black tracking-tighter text-white">
            C<span className="text-purple-200">8</span>
          </span>

          <div className="absolute -inset-2 -z-10 rounded-[30px] border border-purple-300/50 animate-pulse" />
        </div>

        {/* Brand Name */}
        <h2 className="text-2xl font-extrabold tracking-[1px] text-[#171321] sm:text-3xl">
          CRE8IVE{" "}
          <span className="bg-gradient-to-r from-[#7900D8] to-[#C000E8] bg-clip-text text-transparent">
            CODERS
          </span>
        </h2>

        {/* Tagline */}
        <p className="mt-3 text-center text-xs font-medium tracking-[2px] text-gray-500 sm:text-sm">
          CREATIVITY MEETS TECHNOLOGY
        </p>

        {/* Loading Animation */}
        <div className="relative mt-12 flex h-12 items-center justify-center gap-3">

          <span className="h-3 w-3 animate-loader rounded-full bg-[#7900D8]" />
          <span className="h-3 w-3 animate-loader rounded-full bg-purple-500 [animation-delay:150ms]" />
          <span className="h-3 w-3 animate-loader rounded-full bg-fuchsia-500 [animation-delay:300ms]" />

        </div>

        {/* Progress Bar */}
        <div className="mt-5 h-[5px] w-52 overflow-hidden rounded-full bg-purple-100 sm:w-60">
          <div className="h-full w-1/2 rounded-full bg-gradient-to-r from-[#7900D8] via-purple-500 to-fuchsia-500 animate-loading-bar" />
        </div>

        {/* Loading Text */}
        <p className="mt-5 text-[10px] font-bold tracking-[3px] text-gray-400">
          PLEASE WAIT
        </p>

      </div>

      {/* Bottom Branding */}
      <div className="absolute bottom-7 z-10 px-4 text-center">
        <p className="text-xs font-medium text-gray-400">
          Designed & Developed with{" "}
          <span className="text-[#7900D8]">♥</span>
          {" "}by Vishnu Gurjar
        </p>
      </div>

      {/* Animations */}
      <style jsx>{`
        @keyframes loadingBar {
          0% {
            transform: translateX(-110%);
          }
          50% {
            transform: translateX(100%);
          }
          100% {
            transform: translateX(220%);
          }
        }

        @keyframes loader {
          0%, 100% {
            transform: translateY(0);
            opacity: 0.5;
          }
          50% {
            transform: translateY(-9px);
            opacity: 1;
          }
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-8px);
          }
        }

        .animate-loading-bar {
          animation: loadingBar 1.6s ease-in-out infinite;
        }

        .animate-loader {
          animation: loader 0.8s ease-in-out infinite;
        }

        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
      `}</style>

    </div>
  );
}
