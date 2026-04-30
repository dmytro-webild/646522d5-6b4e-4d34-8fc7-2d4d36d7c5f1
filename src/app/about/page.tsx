"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import SplitAbout from '@/components/sections/about/SplitAbout';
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
            button={{ text: "Request Structural Audit", href: "/contact" }}
          />
        </div>
        <div id="about" data-section="about">
          <SplitAbout
            title="The Architect Behind MR³ Financial Systems"
            tag="About Us"
            description="Mario Rodriguez is the principal architect behind MR³ Financial Systems, bringing over two decades of expertise in high-fidelity capital flow engineering. His approach is rooted in the philosophy that financial data should function with the same structural integrity and predictive reliability as aviation systems."
            bulletPoints={[
                { title: "Systemic Integrity", description: "Financial data treated with aviation-grade precision." },
                { title: "Predictive Governance", description: "Automated models to replace human error." },
                { title: "Structural Resilience", description: "Systems engineered for long-term scalability." }
            ]}
            imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3D5Ddw1UV49HfUDtfnYyARfprBa/a-hyper-realistic-close-up-view-of-a-hig-1777571575119-7aaf3941.png"
            useInvertedBackground={false}
            textboxLayout="split-description"
          />
        </div>
        <div id="footer" data-section="footer">
          <FooterCard logoText="Consulting M&M LLC" />
        </div>
      </ReactLenis>
    </ThemeProvider>
  );
}