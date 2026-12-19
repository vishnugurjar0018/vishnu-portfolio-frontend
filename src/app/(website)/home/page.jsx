
import About from "@/components/website/About";
import ContactCTA from "@/components/website/ContactCTA";
import FeaturedProjects from "@/components/website/FeaturedProjects";
import Hero from "@/components/website/Hero";
import Services from "@/components/website/Services";
import Testimonials from "@/components/website/Testimonials";
import WorkProcess from "@/components/website/WorkProcess";

export const metadata = {
  title: "Graphic Designer & Full Stack Developer in Jaipur | CRE8IVE CODERS",

  description:
    "CRE8IVE CODERS by Vishnu Gurjar offers professional graphic design, logo design, branding, UI/UX and full stack website development services in Jaipur, Rajasthan.",

  keywords: [
    "Graphic Designer in Jaipur",
    "Web Developer in Jaipur",
    "Full Stack Developer in Jaipur",
    "Graphic Design Services Jaipur",
    "Website Development Jaipur",
    "CRE8IVE CODERS",
    "Vishnu Gurjar",
    "Logo Designer in Jaipur",
    "Brand Identity Designer",
    "UI UX Designer Jaipur",
    "React.js Developer",
    "Next.js Developer",
    "MERN Stack Developer",
    "Freelance Web Developer Jaipur",
    "E Commerce Website Development",
    "Custom Website Development",
    "Professional Website Designer Jaipur",
    "Top website developer in jaipur",
    "Best website development company in Jaipur",
    "Freelance website developer in jaipur",
    "Website developer near me",
    "E commerce website development company in Jaipur"
  ],

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title: "Graphic Designer & Full Stack Developer in Jaipur | CRE8IVE CODERS",
    description:
      "Creative graphic design, branding and modern web development services by CRE8IVE CODERS, founded by Vishnu Gurjar in Jaipur.",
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

export default function HomePage() {
  return (
    <main>
      <Hero />
      <About />
      <Services />
      <FeaturedProjects />
      <WorkProcess />
      <Testimonials />
      <ContactCTA />
    </main>
  );
}
