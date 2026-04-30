"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import FooterCard from '@/components/sections/footer/FooterCard';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import ProductCardFour from '@/components/sections/product/ProductCardFour';
import ProductCardThree from '@/components/sections/product/ProductCardThree';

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

  <div id="specialized-services" data-section="specialized-services">
      <ProductCardFour
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      products={[
        {
          id: "s1",
          name: "Fractional CFO",
          price: "Strategic Leadership",
          variant: "Unit 1",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3D5Ddw1UV49HfUDtfnYyARfprBa/a-hyper-realistic-close-up-view-of-a-hig-1777571597319-f0b31559.png?_wi=3",
        },
        {
          id: "s2",
          name: "Digital Workflow",
          price: "BI Infrastructure",
          variant: "Unit 2",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3D5Ddw1UV49HfUDtfnYyARfprBa/a-hyper-realistic-close-up-view-of-a-hig-1777571606732-6e17b04b.png?_wi=2",
        },
        {
          id: "s3",
          name: "M&A Readiness",
          price: "Valuation Engineering",
          variant: "Unit 3",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3D5Ddw1UV49HfUDtfnYyARfprBa/a-hyper-realistic-close-up-view-of-a-hig-1777571618270-9eebe266.png",
        },
      ]}
      title="Operational Units"
      description="Engineering excellence across your entire financial infrastructure."
    />
  </div>

  <div id="product" data-section="product">
      <ProductCardThree
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      title="Service Packages"
      description="Modular financial solutions."
      products={[
        {
          id: "sp1",
          name: "Initial Setup",
          price: "$5k",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3D5Ddw1UV49HfUDtfnYyARfprBa/a-hyper-realistic-close-up-view-of-a-hig-1777571575119-7aaf3941.png?_wi=5",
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
