import type { SiteInfo } from "@/types";

/** Company facts — transcribed verbatim from DEVRONIC_WEBSITE_AUDIT.md §3.1 / §5.4. */
export const site: SiteInfo = {
  name: "Devronic",
  legalName: "Devronic Technologies",
  tagline:
    "Devronic delivers cutting-edge technology solutions to empower your business for the future.",
  address: "Azad Chowk, Sadar, Nagpur, Maharashtra, India",
  phoneDisplay: "+91 8530025346",
  phoneHref: "tel:+918530025346",
  email: "devronic.org@gmail.com",
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/company/devronic-technologies" },
    { label: "GitHub", href: "https://github.com/devronic-tech" },
    { label: "YouTube", href: "https://youtube.com/@devronic_technologies?si=XVhpgj28b3ACLZ7S" },
    { label: "Instagram", href: "https://www.instagram.com/devronic.tech?igsh=MTJwMDJ6NXlpZDJ0cg==" },
  ],
};

export const aboutCopy = {
  subline:
    "Pioneering digital transformation with innovative solutions that drive measurable business growth",
  // Exact live About paragraph (Audit §3.2)
  paragraph:
    "Devronic Technologies is dedicated to transforming ideas into intelligent software solutions that drive innovation and real-world impact for businesses worldwide. Specializing in advanced IT and AI-driven solutions, Devronic empowers organizations to unlock their full potential through practical, technology-driven strategies tailored for the digital age.",
  imageCaption: "We Build Future-Ready Software",
};

export const contactCopy = {
  heading: "Let's Build Something Great Together",
  text: "Ready to transform your ideas into reality? Get in touch with our team and let's discuss how we can help your business grow.",
};
