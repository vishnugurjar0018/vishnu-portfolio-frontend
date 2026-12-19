
import Header from "@/components/website/Header";
import Footer from "@/components/website/Footer";

export const metadata = {
  metadataBase: new URL("https://cre8ivecoders.in"),

  title: {
    default:
      "Creative Designer & Full Stack Developer in Jaipur | CRE8IVE CODERS",
    template: "%s | CRE8IVE CODERS",
  },

  description:
    "CRE8IVE CODERS by Vishnu Gurjar offers professional graphic design, brand identity, UI/UX design and full stack web development services in Jaipur, Rajasthan.",

  keywords: [
    "CRE8IVE CODERS",
    "Graphic Designer in Jaipur",
    "Web Developer in Jaipur",
    "Website Development Jaipur",
    "Graphic Design Services Jaipur",
    "Brand Identity Design",
    "UI UX Designer Jaipur",
    "Full Stack Developer",
    "Vishnu Gurjar",
    "Freelance Graphic Designer in Jaipur",
    "Freelance Website Designer in Jaipur",
    "Website Developer in jaipur",
    "Website Developer in durgapura jaipur",
    "E Commerce Website Developer in jaipur",
    "E Commerce Website Developer",
    "Next.js Developer",
    "MERN Stack Developer",
    "Custom Website Development",
    "Business Website Development",
    "Website Development Services in Jaipur",
    "Portfolio Website Development",
    "MERN Stack Developer",

  ],

  authors: [{ name: "Vishnu Gurjar" }],

  creator: "Vishnu Gurjar",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title:
      "Creative Designer & Full Stack Developer in Jaipur | CRE8IVE CODERS",
    description:
      "Creative design, branding and modern web development services by CRE8IVE CODERS, Jaipur.",
    url: "https://cre8ivecoders.in/",
    siteName: "CRE8IVE CODERS",
    locale: "en_IN",
    type: "website",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function WebsiteLayout({ children }) {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#171321]">
      <Header />

      <main className="flex-1">
        {children}
      </main>

      <Footer />
    </div>
  );
}
