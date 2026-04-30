"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import FooterCard from '@/components/sections/footer/FooterCard';
import MetricCardFourteen from '@/components/sections/metrics/MetricCardFourteen';
import MetricCardTwo from '@/components/sections/metrics/MetricCardTwo';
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

  <div id="validated-results" data-section="validated-results">
      <MetricCardTwo
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="bento-grid"
      useInvertedBackground={false}
      metrics={[
        {
          id: "met1",
          value: "30%",
          description: "Average Net Profit Improvement",
        },
        {
          id: "met2",
          value: "25%",
          description: "Reduction in Operational Inefficiencies",
        },
        {
          id: "met3",
          value: "90%",
          description: "Target Budgetary Planning Accuracy",
        },
      ]}
      title="System Performance"
      description="Standardized outcomes achieved through the implementation of our proprietary systems."
    />
  </div>

  <div id="metric" data-section="metric">
      <MetricCardFourteen
      useInvertedBackground={false}
      title="Global Impact"
      tag="Performance"
      metrics={[
        {
          id: "gi1",
          value: "1B+",
          description: "Assets Under Management",
        },
      ]}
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
