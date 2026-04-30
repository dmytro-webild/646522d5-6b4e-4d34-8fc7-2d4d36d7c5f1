"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import FeatureCardMedia from '@/components/sections/feature/FeatureCardMedia';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import FooterCard from '@/components/sections/footer/FooterCard';

export default function ServicesPage() {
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
            navItems={[{ name: "Home", id: "/" }, { name: "Framework", id: "/mr3-index" }, { name: "Services", id: "/services" }, { name: "The Architect", id: "/about" }, { name: "Performance", id: "/performance" }]}
            brandName="Consulting M&M LLC"
            logoSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3D5Ddw1UV49HfUDtfnYyARfprBa/consulting-mm-logo-1777571700000-logo.png"
            button={{ text: "Request Structural Audit", href: "/contact" }}
          />
        </div>
        <div id="services" data-section="services">
          <FeatureCardMedia
            animationType="slide-up"
            title="Our Technical Methodology"
            description="We don't consult; we integrate. Our consulting services utilize the MR³ protocol to audit, stabilize, and scale your financial foundations."
            features={[
                { id: "s1", title: "Structural Audit", description: "Mapping the flow of capital and identifying structural bottlenecks.", tag: "Audit" },
                { id: "s2", title: "Governance Integration", description: "Deploying AI-governed frameworks for predictive decision-making.", tag: "System" },
                { id: "s3", title: "Resilience Scaling", description: "Engineering business systems that sustain rapid growth and volatility.", tag: "Scale" }
            ]}
            textboxLayout="split"
            useInvertedBackground={false}
          />
        </div>
        <div id="footer" data-section="footer">
          <FooterCard logoText="Consulting M&M LLC" logoSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3D5Ddw1UV49HfUDtfnYyARfprBa/consulting-mm-logo-1777571700000-logo.png" />
        </div>
      </ReactLenis>
    </ThemeProvider>
  );
}