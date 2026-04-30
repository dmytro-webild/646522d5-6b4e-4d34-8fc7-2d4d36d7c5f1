"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import TextAbout from '@/components/sections/about/TextAbout';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import FooterCard from '@/components/sections/footer/FooterCard';

export default function AboutPage() {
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
        <div id="about" data-section="about" className="py-24">
          <TextAbout
            title="The Architect Behind MR³ Financial Systems"
            tag="About Us"
            useInvertedBackground={false}
            className="py-12"
          />
          <div className="px-6 md:px-12 max-w-4xl mx-auto space-y-6">
            <p>Mario Rodriguez is the principal architect behind MR³ Financial Systems, bringing over two decades of expertise in high-fidelity capital flow engineering. His approach is rooted in the philosophy that financial data should function with the same structural integrity and predictive reliability as aviation systems.</p>
            <p>MR³ Financial Systems Architecture was born from the realization that modern businesses require more than mere accounting; they require structural engineering. We treat your financial ecosystem like an aviation-grade cockpit, ensuring every data point flows with precision.</p>
            <p>Our methodology focuses on systemic resilience. We remove the variability of human error by implementing automated, predictive governance models that align your capital structure with your long-term scalability goals.</p>
          </div>
        </div>
        <div id="footer" data-section="footer">
          <FooterCard logoText="Consulting M&M LLC" logoSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3D5Ddw1UV49HfUDtfnYyARfprBa/consulting-mm-logo-1777571700000-logo.png" />
        </div>
      </ReactLenis>
    </ThemeProvider>
  );
}