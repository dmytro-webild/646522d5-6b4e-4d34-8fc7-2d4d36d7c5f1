"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FooterCard from '@/components/sections/footer/FooterCard';

export default function ContactPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="icon-arrow"
        defaultTextAnimation="background-highlight"
        borderRadius="pill"
        contentWidth="mediumSmall"
        sizing="largeSizeMediumTitles"
        background="none"
        cardStyle="glass-depth"
        primaryButtonStyle="flat"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="normal"
    >
      <ReactLenis root>
        <NavbarStyleFullscreen
          navItems={[{ name: "Home", id: "/" }, { name: "Framework", id: "/mr3-index" }, { name: "Pricing", id: "/pricing" }, { name: "The Architect", id: "/about" }, { name: "Contact", id: "/contact" }]}
          brandName="Consulting M&M LLC"
          button={{ text: "Request Structural Audit", href: "/contact" }}
        />

        <ContactCenter
            title="Initiate MR³ Systems Engineering"
            description="Tell us about your current enterprise constraints. Our team will review your operational maturity level to determine if your business is ready for the MR³ Financial Systems Architecture transition."
            tag="Contact the Architect"
            background={{ variant: "radial-gradient" }}
            buttonText="Submit Project Inquiry"
            useInvertedBackground={false}
        />

        <FooterCard logoText="Consulting M&M LLC" copyrightText="© 2025 Consulting M&M LLC. All diagnostic data is encrypted and secure." />
      </ReactLenis>
    </ThemeProvider>
  );
}