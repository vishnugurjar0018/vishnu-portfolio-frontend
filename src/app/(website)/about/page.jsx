
import AboutHero from "@/components/website/about/AboutHero";
import MyStory from "@/components/website/about/MyStory";
import WhatIDo from "@/components/website/about/WhatIDo";
import AboutSkills from "@/components/website/about/AboutSkills";
import AboutCTA from "@/components/website/about/AboutCTA";


export const metadata = {
  title: "About Vishnu Gurjar | Graphic Designer & Full Stack Developer",

  description:
    "Learn about Vishnu Gurjar, a Graphic Designer and Full Stack Developer from Jaipur, Rajasthan. Explore his skills in graphic design, branding, React.js, Next.js and MERN stack web development.",

  keywords: [
    "About Vishnu Gurjar",
    "Vishnu Gurjar Jaipur",
    "Vishnu Gurjar Graphic Designer",
    "Vishnu Gurjar Web Developer",
    "Graphic Designer in Jaipur",
    "Full Stack Developer in Jaipur",
    "Web Developer in Jaipur",
    "Freelance Graphic Designer Jaipur",
    "Professional Graphic Designer",
    "Creative Designer Jaipur",
    "Brand Identity Designer",
    "Logo Designer in Jaipur",
    "UI UX Designer Jaipur",
    "React.js Developer",
    "Next.js Developer",
    "MERN Stack Developer",
    "Frontend Developer Jaipur",
    "Backend Developer",
    "Web Development Professional",
    "CRE8IVE CODERS Founder",
  ],

  alternates: {
    canonical: "/about",
  },

  openGraph: {
    title: "About Vishnu Gurjar | CRE8IVE CODERS",
    description:
      "Meet Vishnu Gurjar, Graphic Designer and Full Stack Developer based in Jaipur, Rajasthan.",
    url: "https://cre8ivecoders.in/about",
    siteName: "CRE8IVE CODERS",
    locale: "en_IN",
    type: "profile",
  },

  robots: {
    index: true,
    follow: true,
  },
};


export default function AboutPage() {
  return (
    <main>
      <AboutHero />
      <MyStory />
      <WhatIDo />
      <AboutSkills />
      <AboutCTA />
    </main>
  );
}
