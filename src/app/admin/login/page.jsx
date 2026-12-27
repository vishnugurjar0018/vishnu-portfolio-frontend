
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

function Icon({ name, className = "h-5 w-5" }) {
  const icons = {
    mail: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </>
    ),
    lock: (
      <>
        <rect x="4" y="10" width="16" height="11" rx="2" />
        <path d="M8 10V7a4 4 0 0 1 8 0v3" />
      </>
    ),
    eye: (
      <>
        <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
        <circle cx="12" cy="12" r="3" />
      </>
    ),
    eyeOff: (
      <>
        <path d="m3 3 18 18" />
        <path d="M10.6 10.6a2 2 0 0 0 2.8 2.8" />
        <path d="M9.9 5.2A10.5 10.5 0 0 1 12 5c6.5 0 10 7 10 7a14 14 0 0 1-3 3.8" />
        <path d="M6.2 6.2C3.5 8 2 12 2 12s3.5 7 10 7c1.4 0 2.7-.3 3.8-.8" />
      </>
    ),
    arrow: (
      <>
        <path d="M5 12h14" />
        <path d="m13 6 6 6-6 6" />
      </>
    ),
    shield: (
      <>
        <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
        <path d="m9 12 2 2 4-4" />
      </>
    ),
    sparkle: (
      <>
        <path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3Z" />
        <path d="m19 14 1.2 2.8L23 18l-2.8 1.2L19 22l-1.2-2.8L15 18l2.8-1.2L19 14Z" />
      </>
    ),
    check: <path d="m5 12 4 4L19 6" />,
  };

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {icons[name]}
    </svg>
  );
}

export default function AdminLoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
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

      sessionStorage.setItem("vk_admin_token", data.token);
      sessionStorage.setItem("vk_admin_logged_in", "true");

      localStorage.setItem(
        "vk-creations-admin-profile",
        JSON.stringify(data.admin)
      );

      window.dispatchEvent(new Event("vk-admin-profile-updated"));

      router.replace("/admin");
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const features = [
    "Manage Projects",
    "Update Portfolio",
    "Manage Services",
    "View Messages",
  ];

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#F8F5FF] px-4 py-8 sm:px-6 lg:px-8">

      {/* Background Decorations */}
      <div className="pointer-events-none absolute -left-40 -top-40 h-[450px] w-[450px] rounded-full bg-purple-300/30 blur-[110px]" />
      <div className="pointer-events-none absolute -bottom-40 -right-40 h-[500px] w-[500px] rounded-full bg-fuchsia-200/40 blur-[120px]" />

      <div
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(#7900D8 1px, transparent 1px), linear-gradient(90deg, #7900D8 1px, transparent 1px)",
          backgroundSize: "42px 42px",
        }}
      />

      {/* Main Login Card */}
      <div className="relative z-10 grid w-full max-w-[1100px] overflow-hidden rounded-[30px] border border-white bg-white shadow-[0_25px_90px_rgba(80,30,130,0.13)] lg:grid-cols-2">

        {/* Left Branding Panel - Light Theme */}
        <section className="relative hidden min-h-[650px] overflow-hidden bg-gradient-to-br from-white via-[#F8F2FF] to-[#EDE0FF] p-10 text-[#241333] lg:flex lg:flex-col lg:justify-between xl:p-14">

          {/* Decorative Background */}
          <div className="absolute -right-28 -top-28 h-80 w-80 rounded-full border border-purple-200/60" />
          <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full border border-purple-200/50" />
          <div className="absolute -bottom-28 -left-24 h-80 w-80 rounded-full bg-purple-200/40 blur-2xl" />

          <div className="absolute right-16 top-40 h-3 w-3 rounded-full bg-purple-300/70" />
          <div className="absolute bottom-40 right-24 h-2 w-2 rounded-full bg-fuchsia-400/70" />

          {/* Logo */}
          <div className="relative z-10">
            <div className="relative h-20 w-64">
              <Image
                src="/images/Cre8ive2.png"
                alt="Cre8ive Coders Logo"
                fill
                priority
                sizes="256px"
                className="object-contain object-left"
              />
            </div>
          </div>

          {/* Main Content */}
          <div className="relative z-10 my-auto py-12">

            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-purple-200 bg-purple-100/80 px-4 py-2 text-xs font-bold tracking-[2px] text-[#7900D8]">
              <Icon name="sparkle" className="h-4 w-4" />
              ADMIN CONTROL PANEL
            </div>

            <h1 className="max-w-[440px] text-5xl font-extrabold leading-[1.12] tracking-tight text-[#241333] xl:text-[58px]">
              Ideas into
              <span className="block text-[#7900D8]">
                Reality.
              </span>
            </h1>

            <p className="mt-6 max-w-[390px] text-[15px] leading-8 text-gray-600">
              Manage your creative world from one place. Keep your projects,
              services and digital presence organized.
            </p>

            {/* Feature Cards */}
            <div className="mt-10 grid max-w-[420px] grid-cols-2 gap-3">
              {features.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2.5 rounded-2xl border border-purple-100 bg-white/80 px-4 py-4 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-purple-200 hover:shadow-md"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-purple-100 text-[#7900D8]">
                    <Icon name="check" className="h-4 w-4" />
                  </span>

                  <span className="text-xs font-semibold text-[#342444]">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Branding */}
          <div className="relative z-10 flex items-center justify-between border-t border-purple-200 pt-6">
            <p className="text-xs text-gray-500">
              © {new Date().getFullYear()} Cre8ive Coders
            </p>

            <div className="flex items-center gap-2 text-xs font-medium text-gray-500">
              <span className="h-2 w-2 rounded-full bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.4)]" />
              System Active
            </div>
          </div>
        </section>

        {/* Right Login Panel */}
        <section className="relative flex flex-col justify-center bg-white px-6 py-10 sm:px-12 lg:px-12 xl:px-16">

          {/* Mobile Logo */}
          <div className="mb-10 flex justify-center lg:hidden">
            <div className="relative h-16 w-56">
              <Image
                src="/images/Cre8ive2.png"
                alt="Cre8ive Coders Logo"
                fill
                priority
                sizes="224px"
                className="object-contain"
              />
            </div>
          </div>

          <div className="mx-auto w-full max-w-[390px]">

            {/* Heading */}
            <div className="mb-9">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-purple-100 text-[#7900D8]">
                <Icon name="sparkle" className="h-6 w-6" />
              </div>

              <p className="mb-2 text-xs font-bold tracking-[3px] text-[#7900D8]">
                ADMINISTRATION
              </p>

              <h2 className="text-[34px] font-extrabold tracking-tight text-[#21152E] sm:text-[40px]">
                Welcome Back<span className="text-[#7900D8]">.</span>
              </h2>

              <p className="mt-3 text-sm leading-6 text-gray-500">
                Sign in to access your dashboard and manage your website.
              </p>
            </div>

            {/* Login Form */}
            <form onSubmit={handleLogin} className="space-y-5">

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-semibold text-[#342444]"
                >
                  Email Address
                </label>

                <div className="group relative">
                  <div className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-gray-400 transition group-focus-within:text-[#7900D8]">
                    <Icon name="mail" className="h-[19px] w-[19px]" />
                  </div>

                  <input
                    id="email"
                    type="email"
                    required
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="h-[54px] w-full rounded-xl border border-gray-200 bg-[#FCFAFF] pl-12 pr-4 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 hover:border-purple-200 focus:border-[#7900D8] focus:bg-white focus:ring-4 focus:ring-purple-100"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label
                  htmlFor="password"
                  className="mb-2 block text-sm font-semibold text-[#342444]"
                >
                  Password
                </label>

                <div className="group relative">
                  <div className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-gray-400 transition group-focus-within:text-[#7900D8]">
                    <Icon name="lock" className="h-[19px] w-[19px]" />
                  </div>

                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    required
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="h-[54px] w-full rounded-xl border border-gray-200 bg-[#FCFAFF] pl-12 pr-12 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 hover:border-purple-200 focus:border-[#7900D8] focus:bg-white focus:ring-4 focus:ring-purple-100"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-4 flex items-center text-gray-400 transition hover:text-[#7900D8]"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    <Icon
                      name={showPassword ? "eyeOff" : "eye"}
                      className="h-5 w-5"
                    />
                  </button>
                </div>
              </div>

              {/* Error Message */}
              {error && (
                <div className="rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-600">
                  {error}
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="group relative flex h-[56px] w-full items-center justify-center gap-3 overflow-hidden rounded-xl bg-gradient-to-r from-[#7900D8] to-[#9A35EC] px-5 text-sm font-bold text-white shadow-[0_10px_25px_rgba(121,0,216,0.22)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_30px_rgba(121,0,216,0.32)] disabled:cursor-not-allowed disabled:opacity-70"
              >
                <span className="absolute inset-0 translate-x-[-100%] bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-[100%]" />

                <span className="relative">
                  {loading ? "Signing In..." : "Sign In to Dashboard"}
                </span>

                {!loading && (
                  <Icon
                    name="arrow"
                    className="relative h-5 w-5 transition-transform group-hover:translate-x-1"
                  />
                )}
              </button>
            </form>

            {/* Security Card */}
            <div className="mt-8 flex items-start gap-3 rounded-2xl border border-purple-100 bg-[#FAF7FF] p-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-100 text-[#7900D8]">
                <Icon name="shield" className="h-5 w-5" />
              </div>

              <div>
                <h3 className="text-sm font-bold text-[#342444]">
                  Secure Admin Access
                </h3>

                <p className="mt-1 text-xs leading-5 text-gray-500">
                  Your dashboard is protected. Only authorized users can access
                  the administration panel.
                </p>
              </div>
            </div>

            {/* Back to Website */}
            <div className="mt-9 text-center">
              <Link
                href="/home"
                className="inline-flex items-center gap-2 text-sm font-semibold text-gray-500 transition hover:text-[#7900D8]"
              >
                ← Back to Website
              </Link>
            </div>
          </div>

          {/* Mobile Footer */}
          <p className="mt-10 text-center text-[11px] text-gray-400 lg:hidden">
            Designed & Developed with ♥ by Vishnu Gurjar
          </p>
        </section>
      </div>
    </main>
  );
}
