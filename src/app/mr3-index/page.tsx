"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import FooterCard from '@/components/sections/footer/FooterCard';
import InlineImageSplitTextAbout from '@/components/sections/about/InlineImageSplitTextAbout';
import MetricSplitMediaAbout from '@/components/sections/about/MetricSplitMediaAbout';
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
        { name: "Home", id: "/" },
        { name: "Framework", id: "/mr3-index" },
        { name: "Services", id: "/services" },
        { name: "The Architect", id: "/about" },
        { name: "Performance", id: "/performance" },
      ]}
      brandName="Consulting M&M LLC"
      logoSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3D5Ddw1UV49HfUDtfnYyARfprBa/consulting-mm-logo-1777571700000-logo.png"
      button={{ text: "Request Structural Audit", href: "/contact" }}
    />
  </div>

  <div id="mr3-framework" data-section="mr3-framework">
      <InlineImageSplitTextAbout
      useInvertedBackground={true}
      heading={[{ type: "text", content: "The MR³ Financial Systems Architecture" }]}
    />
  </div>

  <div id="about" data-section="about">
      <MetricSplitMediaAbout
      useInvertedBackground={false}
      title="Framework Depth"
      description="Deep dive into structural integrity. The MR³ framework is a proprietary methodology designed to replace traditional, reactive consulting with systemic, aviation-grade architecture. By treating cash flow like an engineered system, we eliminate variability and enable predictive scalability for SMEs across all industries."
      metrics={[{ value: "24/7", title: "Continuous Monitoring" }, { value: "90-Day", title: "Full System Implementation" }, { value: "5x", title: "Enterprise Scale Factor" }]}
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3D5Ddw1UV49HfUDtfnYyARfprBa/a-hyper-realistic-close-up-view-of-a-hig-1777571575119-7aaf3941.png?_wi=4"
      mediaAnimation="slide-up"
      metricsAnimation="slide-up"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterCard
      logoText="Consulting M&M LLC"
      logoSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3D5Ddw1UV49HfUDtfnYyARfprBa/consulting-mm-logo-1777571700000-logo.png"
      copyrightText="© 2025 Consulting M&M LLC. All diagnostic data is encrypted and secure."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}