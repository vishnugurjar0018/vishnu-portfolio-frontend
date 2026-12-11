
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

// Inline SVG Icons
const Icon = ({ name, size = 20, className = "" }) => {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    className,
    "aria-hidden": true,
  };

  const paths = {
    mail: <><rect x="3" y="5" width="18" height="14" rx="3" /><path d="m3 7 9 6 9-6" /></>,
    lock: <><rect x="4" y="10" width="16" height="11" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></>,
    eye: <><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" /><circle cx="12" cy="12" r="3" /></>,
    eyeOff: <><path d="m3 3 18 18" /><path d="M10.6 10.6a2 2 0 0 0 2.8 2.8" /><path d="M9.9 5.2A11 11 0 0 1 12 5c6.5 0 10 7 10 7a15 15 0 0 1-4 4.7" /><path d="M6.2 6.2C3.5 8 2 12 2 12s3.5 7 10 7c1 0 2-.2 2.8-.5" /></>,
    arrow: <><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>,
    shield: <><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" /><path d="m9 12 2 2 4-4" /></>,
    sparkle: <><path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3Z" /><path d="m19 14 1.2 2.8L23 18l-2.8 1.2L19 22l-1.2-2.8L15 18l2.8-1.2L19 14Z" /></>,
    check: <><path d="m5 12 4 4L19 6" /></>,
    palette: <><circle cx="13.5" cy="6.5" r=".5" /><circle cx="17.5" cy="10.5" r=".5" /><circle cx="8.5" cy="7.5" r=".5" /><circle cx="6.5" cy="12.5" r=".5" /><path d="M12 22a10 10 0 1 1 10-10c0 2-1.5 3-3 3h-1.5a2 2 0 0 0-1.7 3.1A2 2 0 0 1 14 22h-2Z" /></>,
  };

  return <svg {...common}>{paths[name]}</svg>;
};

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export default function AdminLoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (event) => {
    event.preventDefault();

    setError("");
    setLoading(true);

    try {
      if (!API_URL) {
        throw new Error(
          "API URL is not configured. Check frontend .env.local"
        );
      }

      const response = await fetch(`${API_URL}/api/admin/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email.trim().toLowerCase(),
          password,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.token) {
        throw new Error(data.message || "Invalid email or password.");
      }

      // Save JWT token
      sessionStorage.setItem("vk_admin_token", data.token);

      // Existing dashboard authentication
      sessionStorage.setItem("vk_admin_logged_in", "true");

      // Save admin profile
      if (data.admin) {
        localStorage.setItem(
          "vk-creations-admin-profile",
          JSON.stringify(data.admin)
        );
      }

      // Notify Header and Sidebar
      window.dispatchEvent(new Event("vk-admin-profile-updated"));

      // Navigate to dashboard
      router.replace("/admin");
    } catch (error) {
      setError(error.message || "Unable to login. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#FAF7FF] px-4 py-6 sm:px-6 sm:py-10">

      {/* Background Effects */}
      <div className="pointer-events-none absolute -left-40 -top-32 h-[420px] w-[420px] rounded-full bg-purple-300/40 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-40 -right-32 h-[450px] w-[450px] rounded-full bg-fuchsia-200/40 blur-[130px]" />

      {/* Background Grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.18]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(121,0,216,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(121,0,216,0.07) 1px, transparent 1px)",
          backgroundSize: "45px 45px",
        }}
      />

      {/* Main Card */}
      <div className="relative z-10 grid w-full max-w-6xl overflow-hidden rounded-[28px] border border-purple-100/80 bg-white shadow-[0_30px_100px_rgba(65,20,100,0.12)] lg:min-h-[650px] lg:grid-cols-[0.95fr_1.05fr]">

        {/* LEFT BRANDING PANEL */}
        <section className="relative hidden flex-col justify-between overflow-hidden bg-gradient-to-br from-[#6500B5] via-[#7900D8] to-[#9D19E8] p-10 text-white lg:flex xl:p-14">

          {/* Decorative Circles */}
          <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -bottom-32 -left-24 h-96 w-96 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute bottom-20 right-12 h-40 w-40 rounded-full bg-white/10 blur-3xl" />

          <div className="relative z-10">

            {/* Brand */}
            <div className="flex items-center gap-3">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-[#7900D8] shadow-xl">
                <Icon name="palette" size={29} />
              </div>

              <div>
                <h2 className="text-xl font-extrabold tracking-tight">
                  CRE8IVE CODERS
                </h2>
                <p className="mt-1 text-xs font-medium tracking-wide text-purple-200">
                  Creative Portfolio Studio
                </p>
              </div>
            </div>

            {/* Main Text */}
            <div className="mt-20">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold tracking-wide text-purple-100 backdrop-blur-sm">
                <Icon name="sparkle" size={15} />
                YOUR CREATIVE WORKSPACE
              </div>

              <h1 className="mt-7 text-4xl font-extrabold leading-[1.2] xl:text-5xl">
                Create.
                <br />
                Manage.
                <br />
                <span className="text-purple-200">
                  Showcase.
                </span>
              </h1>

              <p className="mt-6 max-w-sm text-sm leading-8 text-purple-100 xl:text-base">
                Your creative journey deserves a beautiful space.
                Manage your projects, showcase your best work and
                build your digital presence.
              </p>
            </div>

            {/* Features */}
            <div className="mt-10 space-y-4">
              {[
                "Manage graphic design projects",
                "Showcase web development work",
                "Control your portfolio content",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 text-sm font-medium text-purple-100"
                >
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-white/15">
                    <Icon name="check" size={15} />
                  </div>
                  {item}
                </div>
              ))}
            </div>
          </div>

          {/* Left Footer */}
          <div className="relative z-10">
            <div className="h-px bg-white/20" />
            <div className="mt-5 flex items-center justify-between gap-4">
              <p className="text-xs text-purple-200">
                © {new Date().getFullYear()} CRE8IVE CODERS. All rights reserved.
              </p>
              <Icon name="shield" size={21} className="text-purple-200" />
            </div>
          </div>
        </section>

        {/* RIGHT LOGIN PANEL */}
        <section className="flex items-center justify-center px-5 py-9 sm:px-10 sm:py-12 lg:px-12 xl:px-16">

          <div className="w-full max-w-md">

            {/* Mobile Branding */}
            <div className="mb-9 flex items-center gap-3 lg:hidden">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#7900D8] to-[#A000E8] text-white shadow-lg shadow-purple-200">
                <Icon name="palette" size={25} />
              </div>

              <div>
                <h2 className="text-lg font-extrabold text-[#171321]">
                  CRE8IVE CODERS
                </h2>
                <p className="text-xs text-gray-500">
                  Creative Portfolio Studio
                </p>
              </div>
            </div>

            {/* Login Heading */}
            <div className="mb-8">
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-100 to-fuchsia-100 text-[#7900D8] shadow-sm">
                <Icon name="lock" size={27} />
              </div>

              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[2.5px] text-[#7900D8]">
                <span className="h-2 w-2 rounded-full bg-[#7900D8]" />
                Admin Portal
              </div>

              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#171321] sm:text-4xl">
                Welcome back!
              </h2>

              <p className="mt-3 text-sm leading-7 text-gray-500">
                Sign in to access your portfolio dashboard and
                manage your creative projects.
              </p>
            </div>

            {/* Login Form */}
            <form onSubmit={handleLogin} className="space-y-5">

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-semibold text-[#292238]"
                >
                  Email Address
                </label>

                <div className="group relative">
                  <Icon
                    name="mail"
                    size={19}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 transition group-focus-within:text-[#7900D8]"
                  />

                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(event) => {
                      setEmail(event.target.value);
                      setError("");
                    }}
                    placeholder="Enter your email address"
                    autoComplete="username"
                    required
                    className="w-full rounded-xl border border-gray-200 bg-[#FCFAFF] py-3.5 pl-12 pr-4 text-sm font-medium text-gray-900 outline-none transition placeholder:font-normal placeholder:text-gray-400 hover:border-purple-200 focus:border-[#7900D8] focus:bg-white focus:ring-4 focus:ring-purple-100"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label
                  htmlFor="password"
                  className="mb-2 block text-sm font-semibold text-[#292238]"
                >
                  Password
                </label>

                <div className="group relative">
                  <Icon
                    name="lock"
                    size={19}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 transition group-focus-within:text-[#7900D8]"
                  />

                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(event) => {
                      setPassword(event.target.value);
                      setError("");
                    }}
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    required
                    className="w-full rounded-xl border border-gray-200 bg-[#FCFAFF] py-3.5 pl-12 pr-12 text-sm font-medium text-gray-900 outline-none transition placeholder:font-normal placeholder:text-gray-400 hover:border-purple-200 focus:border-[#7900D8] focus:bg-white focus:ring-4 focus:ring-purple-100"
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowPassword((current) => !current)
                    }
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 transition hover:text-[#7900D8]"
                  >
                    <Icon
                      name={showPassword ? "eyeOff" : "eye"}
                      size={19}
                    />
                  </button>
                </div>
              </div>

              {/* Error Message */}
              {error && (
                <div
                  role="alert"
                  className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium leading-6 text-red-700"
                >
                  <span className="mt-0.5 font-bold">!</span>
                  <span>{error}</span>
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="group flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-[#7900D8] to-[#9800E8] px-5 py-4 text-sm font-bold text-white shadow-[0_10px_25px_rgba(121,0,216,0.22)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_30px_rgba(121,0,216,0.3)] disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0"
              >
                {loading ? (
                  <>
                    <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                    Signing in...
                  </>
                ) : (
                  <>
                    Sign In to Dashboard
                    <Icon
                      name="arrow"
                      size={19}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </>
                )}
              </button>
            </form>

            {/* Security Card */}
            <div className="mt-7 rounded-2xl border border-purple-100 bg-[#FAF7FF] p-4 sm:p-5">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F0E2FF] text-[#7900D8]">
                  <Icon name="shield" size={21} />
                </div>

                <div>
                  <h3 className="text-sm font-bold text-[#292238]">
                    Protected Admin Access
                  </h3>
                  <p className="mt-1 text-xs leading-5 text-gray-500">
                    Authorized administrators only.
                  </p>
                </div>
              </div>
            </div>

            {/* Back to Website */}
            <Link
              href="/"
              className="mt-8 flex items-center justify-center gap-2 text-sm font-semibold text-gray-500 transition hover:text-[#7900D8]"
            >
              <Icon name="arrow" size={16} className="rotate-180" />
              Back to Portfolio Website
            </Link>

            <p className="mt-7 text-center text-xs text-gray-400">
              © {new Date().getFullYear()} CRE8IVE CODERS. All rights reserved.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
