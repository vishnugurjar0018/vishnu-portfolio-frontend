
import PortfolioPageClient from "./PortfolioPageClient";

export const metadata = {
  title: "Graphic Design & Web Development Portfolio | CRE8IVE CODERS",

  description:
    "Explore the portfolio of CRE8IVE CODERS by Vishnu Gurjar, featuring graphic design, logo design, branding, UI/UX and modern website development projects in Jaipur.",

  keywords: [
    "Graphic Design Portfolio",
    "Web Development Portfolio",
    "Graphic Designer Portfolio Jaipur",
    "Website Developer Portfolio Jaipur",
    "Vishnu Gurjar Portfolio",
    "CRE8IVE CODERS Portfolio",
    "Logo Design Portfolio",
    "Brand Identity Design Portfolio",
    "UI UX Design Portfolio",
    "Website Design Projects",
    "Next.js Website Projects",
    "React.js Projects",
    "MERN Stack Projects",
    "Full Stack Developer Portfolio",
    "Creative Design Projects",
    "E Commerce Website Development",
    "Custom Website Development"
  ],

  alternates: {
    canonical: "/portfolio",
  },

  openGraph: {
    title: "Graphic Design & Web Development Portfolio | CRE8IVE CODERS",
    description:
      "Explore creative graphic design, branding, UI/UX and web development projects by CRE8IVE CODERS.",
    url: "https://cre8ivecoders.in/portfolio",
    siteName: "CRE8IVE CODERS",
    locale: "en_IN",
    type: "website",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function PortfolioPage() {
  return <PortfolioPageClient />;
}
