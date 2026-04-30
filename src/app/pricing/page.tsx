"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import PricingCardThree from '@/components/sections/pricing/PricingCardThree';
import FooterCard from '@/components/sections/footer/FooterCard';

export default function PricingPage() {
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
          logoSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3D5Ddw1UV49HfUDtfnYyARfprBa/consulting-mm-logo-1777571700000-logo.png"
          button={{ text: "Request Structural Audit", href: "/contact" }}
        />
        
        <PricingCardThree
            title="MR³ Financial Systems Architecture Tiers"
            description="Select the level of structural integration required for your enterprise operations. Our MR³ methodology ensures precise governance, risk mitigation, and systemic autonomy."
            textboxLayout="split-description"
            useInvertedBackground={false}
            animationType="slide-up"
            plans={[
                {
                    id: "p1", name: "Diagnostic", price: "$2,500", features: ["Structural Gap Analysis", "Governance Audit", "Risk Mapping", "Executive Roadmap Report"],
                    buttons: [{ text: "Start Audit", href: "/contact" }]
                },
                {
                    id: "p2", name: "Architectural", price: "$12,000", features: ["Full MR³ Framework Setup", "Automated Reporting", "Workflow Automation", "Governance Protocol", "Continuous Monitoring"],
                    buttons: [{ text: "Select Plan", href: "/contact" }]
                },
                {
                    id: "p3", name: "Systems Scale", price: "Custom", features: ["Full Enterprise Integration", "Aviation-Grade Governance", "Dedicated System Engineer", "24/7 System Optimization", "Predictive AI Modeling"],
                    buttons: [{ text: "Inquire", href: "/contact" }]
                }
            ]}
        />

        <FooterCard logoText="Consulting M&M LLC" logoSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3D5Ddw1UV49HfUDtfnYyARfprBa/consulting-mm-logo-1777571700000-logo.png" copyrightText="© 2025 Consulting M&M LLC. All diagnostic data is encrypted and secure." />
      </ReactLenis>
    </ThemeProvider>
  );
}