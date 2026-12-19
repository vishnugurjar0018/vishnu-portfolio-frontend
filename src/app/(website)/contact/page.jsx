
import ContactInfo from "@/components/website/contact/ContactInfo";
import ContactForm from "@/components/website/contact/ContactForm";
import ContactSocials from "@/components/website/contact/ContactSocials";


export const metadata = {
  title: "Contact Us | Hire Graphic Designer & Web Developer in Jaipur",

  description:
    "Get in touch with CRE8IVE CODERS by Vishnu Gurjar for professional graphic design, branding, UI/UX design and website development services in Jaipur, Rajasthan.",

  keywords: [
    "Contact CRE8IVE CODERS",
    "Hire Graphic Designer in Jaipur",
    "Hire Web Developer in Jaipur",
    "Freelance Graphic Designer Jaipur",
    "Freelance Web Developer Jaipur",
    "Website Development Services Jaipur",
    "Graphic Design Services Jaipur",
    "Full Stack Developer Jaipur",
    "Logo Designer Jaipur",
    "Brand Identity Designer Jaipur",
    "UI UX Designer Jaipur",
    "Next.js Developer Jaipur",
    "MERN Stack Developer Jaipur",
    "Vishnu Gurjar Contact",
    "Website Development Inquiry",
    "Creative Design Agency Jaipur"
  ],

  alternates: {
    canonical: "/contact",
  },

  openGraph: {
    title: "Contact CRE8IVE CODERS | Jaipur",
    description:
      "Let's discuss your next creative design or website development project. Contact CRE8IVE CODERS today.",
    url: "https://cre8ivecoders.in/contact",
    siteName: "CRE8IVE CODERS",
    locale: "en_IN",
    type: "website",
  },

  robots: {
    index: true,
    follow: true,
  },
};


export default function ContactPage() {
  return (
    <>
      <ContactInfo />
      <ContactForm />
      <ContactSocials />
    </>
  );
}
