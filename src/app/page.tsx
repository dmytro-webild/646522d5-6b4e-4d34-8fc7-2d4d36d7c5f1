"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FeatureCardTwentyThree from '@/components/sections/feature/FeatureCardTwentyThree';
import FooterCard from '@/components/sections/footer/FooterCard';
import HeroSplit from '@/components/sections/hero/HeroSplit';
import MetricCardFourteen from '@/components/sections/metrics/MetricCardFourteen';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import TestimonialCardSixteen from '@/components/sections/testimonial/TestimonialCardSixteen';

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

  <div id="hero" data-section="hero">
      <HeroSplit
      background={{
        variant: "radial-gradient",
      }}
      title="From Financial Fragility to Structural Indestructibility."
      description="We don't provide 'consulting.' We install Financial Systems Architecture. Deploy the proprietary MR³ Framework to move beyond reactive management and build a business that operates with 'Aviation-Grade' precision."
      buttons={[
        {
          text: "Get My MR³ Index Score",
          href: "/contact",
        },
        {
          text: "Watch Overview",
          href: "/mr3-index",
        },
      ]}
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3D5Ddw1UV49HfUDtfnYyARfprBa/a-hyper-realistic-close-up-view-of-a-hig-1777571575119-7aaf3941.png?_wi=1"
      mediaAnimation="slide-up"
      avatars={[
        {
          src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3D5Ddw1UV49HfUDtfnYyARfprBa/business-man-portrait-1777571636427-992ef8ee.png",
          alt: "Client 1",
        },
        {
          src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3D5Ddw1UV49HfUDtfnYyARfprBa/business-woman-portrait-1777571646907-5175bb7c.png",
          alt: "Client 2",
        },
        {
          src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3D5Ddw1UV49HfUDtfnYyARfprBa/business-professional-1777571658385-abf64bd0.png",
          alt: "Client 3",
        },
        {
          src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3D5Ddw1UV49HfUDtfnYyARfprBa/business-executive-1777571666550-31ea778e.png",
          alt: "Client 4",
        },
        {
          src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3D5Ddw1UV49HfUDtfnYyARfprBa/tech-consultant-1777571676467-2dc2bc11.png",
          alt: "Client 5",
        },
      ]}
      avatarText="Trusted by 500+ Financial Leaders"
      marqueeItems={[
        {
          type: "text",
          text: "Precision Governance",
        },
        {
          type: "text",
          text: "Structural Resilience",
        },
        {
          type: "text",
          text: "Risk Mitigation",
        },
        {
          type: "text",
          text: "Profit Engineering",
        },
        {
          type: "text",
          text: "Data Integrity",
        },
      ]}
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwentyThree
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        {
          id: "f1",
          title: "Not a Service, a System",
          tags: [
            "Structural",
          ],
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3D5Ddw1UV49HfUDtfnYyARfprBa/a-hyper-realistic-close-up-view-of-a-hig-1777571597319-f0b31559.png?_wi=1",
          imageAlt: "A hyper-realistic close-up view of a high-tech financial cockpit dashboard, featuring glowing data v",
        },
        {
          id: "f2",
          title: "Predictive vs. Reactive",
          tags: [
            "AI-Governed",
          ],
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3D5Ddw1UV49HfUDtfnYyARfprBa/a-hyper-realistic-close-up-view-of-a-hig-1777571575119-7aaf3941.png?_wi=2",
          imageAlt: "A hyper-realistic close-up view of a high-tech financial cockpit dashboard, featuring glowing data v",
        },
        {
          id: "f3",
          title: "Systemic Independence",
          tags: [
            "Autonomy",
          ],
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3D5Ddw1UV49HfUDtfnYyARfprBa/a-professional-portrait-of-an-executive--1777571583400-6adaa3ff.png?_wi=1",
          imageAlt: "A hyper-realistic close-up view of a high-tech financial cockpit dashboard, featuring glowing data v",
        },
      ]}
      title="Why Most Enterprises Fail to Scale."
      description="Statistically, 82% of business failures are linked to poor cash flow management and structural governance gaps. Traditional consulting offers advice, but advice is not a system."
    />
  </div>

  <div id="testimonial" data-section="testimonial">
      <TestimonialCardSixteen
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      title="Client Proof"
      description="Proven results from industry leaders."
      kpiItems={[
        {
          value: "40%",
          label: "Growth Rate",
        },
        {
          value: "12m",
          label: "Retention",
        },
        {
          value: "5.0",
          label: "Rating",
        },
      ]}
      testimonials={[
        {
          id: "t1",
          name: "Jane Doe",
          role: "CEO",
          company: "Tech Corp",
          rating: 5,
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3D5Ddw1UV49HfUDtfnYyARfprBa/a-hyper-realistic-close-up-view-of-a-hig-1777571606732-6e17b04b.png?_wi=1",
          imageAlt: "A hyper-realistic close-up view of a high-tech financial cockpit dashboard, featuring glowing data v",
        },
        {
          id: "t2",
          name: "John Smith",
          role: "CFO",
          company: "Build Inc",
          rating: 5,
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3D5Ddw1UV49HfUDtfnYyARfprBa/a-hyper-realistic-close-up-view-of-a-hig-1777571575119-7aaf3941.png?_wi=3",
          imageAlt: "A hyper-realistic close-up view of a high-tech financial cockpit dashboard, featuring glowing data v",
        },
        {
          id: "t3",
          name: "Alan Ray",
          role: "Founder",
          company: "Data Flow",
          rating: 5,
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3D5Ddw1UV49HfUDtfnYyARfprBa/a-professional-portrait-of-an-executive--1777571583400-6adaa3ff.png?_wi=2",
          imageAlt: "A hyper-realistic close-up view of a high-tech financial cockpit dashboard, featuring glowing data v",
        },
        {
          id: "t4",
          name: "Sara Lee",
          role: "COO",
          company: "Design Co",
          rating: 5,
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3D5Ddw1UV49HfUDtfnYyARfprBa/a-hyper-realistic-close-up-view-of-a-hig-1777571597319-f0b31559.png?_wi=2",
          imageAlt: "A hyper-realistic close-up view of a high-tech financial cockpit dashboard, featuring glowing data v",
        },
      ]}
    />
  </div>

  <div id="metric" data-section="metric">
      <MetricCardFourteen
      useInvertedBackground={false}
      title="Architecture Benchmarks"
      tag="Performance Metrics"
      metrics={[
        {
          id: "mb1",
          value: "99.9%",
          description: "System Uptime",
        },
        {
          id: "mb2",
          value: "100%",
          description: "Compliance Rating",
        },
        {
          id: "mb3",
          value: "5x",
          description: "Scale Factor",
        },
      ]}
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCenter
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      title="Join the Architecture Newsletter"
      description="Get monthly insights on structural finance resilience."
      tag="Newsletter"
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
