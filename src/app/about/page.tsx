"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import FooterCard from '@/components/sections/footer/FooterCard';
import MetricSplitMediaAbout from '@/components/sections/about/MetricSplitMediaAbout';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import TeamCardTwo from '@/components/sections/team/TeamCardTwo';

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

  <div id="the-architect" data-section="the-architect">
      <TeamCardTwo
      animationType="slide-up"
      textboxLayout="split"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={true}
      members={[
        {
          id: "m1",
          name: "Mario Rodríguez Aguilera",
          role: "Chief Architect",
          description: "Expert in Financial Systems Architecture with deep experience in high-stakes sectors like aviation.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3D5Ddw1UV49HfUDtfnYyARfprBa/a-professional-portrait-of-an-executive--1777571583400-6adaa3ff.png?_wi=3",
        },
      ]}
      title="Mario Rodríguez Aguilera"
      description="Chief Architect & Founder with over 20 years of experience in high-stakes sectors like aviation and telecommunications."
    />
  </div>

  <div id="about" data-section="about">
      <MetricSplitMediaAbout
      useInvertedBackground={false}
      title="Mission Driven"
      description="Building sustainable systems."
      metrics={[
        {
          value: "20+",
          title: "Years Exp",
        },
      ]}
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3D5Ddw1UV49HfUDtfnYyARfprBa/a-professional-portrait-of-an-executive--1777571583400-6adaa3ff.png?_wi=4"
      mediaAnimation="slide-up"
      metricsAnimation="slide-up"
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
