"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCenter from '@/components/sections/contact/ContactCenter';
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FooterCard from '@/components/sections/footer/FooterCard';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';

export default function LandingPage() {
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
  <div id="nav" data-section="nav">
      <NavbarStyleFullscreen
      navItems={[
        {
          name: "Home",
          id: "/",
        },
        {
          name: "Framework",
          id: "/mr3-index",
        },
        {
          name: "Services",
          id: "/services",
        },
        {
          name: "The Architect",
          id: "/about",
        },
        {
          name: "Performance",
          id: "/performance",
        },
      ]}
      brandName="Consulting M&M LLC"
      button={{
        text: "Request Structural Audit",
        href: "/contact",
      }}
    />
  </div>

  <div id="diagnostic-form" data-section="diagnostic-form">
      <ContactSplitForm
      useInvertedBackground={true}
      title="Is Your Business Indestructible?"
      description="Fill out the diagnostic form to receive an MR³ Index score and preliminary structural resilience report."
      inputs={[
        {
          name: "name",
          type: "text",
          placeholder: "Full Name & Title",
        },
        {
          name: "organization",
          type: "text",
          placeholder: "Organization Name",
        },
        {
          name: "revenue",
          type: "text",
          placeholder: "Annual Revenue ($500k - $5M+)",
        },
        {
          name: "email",
          type: "email",
          placeholder: "Work Email",
        },
      ]}
      textarea={{
        name: "concern",
        placeholder: "Primary Financial Concern (e.g., Liquidity, Debt)",
      }}
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3D5Ddw1UV49HfUDtfnYyARfprBa/a-hyper-realistic-close-up-view-of-a-hig-1777571575119-7aaf3941.png?_wi=6"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCenter
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      title="Stay Connected"
      tag="Updates"
      description="Contact us for a discovery call."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterCard
      logoText="Consulting M&M LLC"
      copyrightText="© 2025 Consulting M&M LLC. All diagnostic data is encrypted and secure."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
