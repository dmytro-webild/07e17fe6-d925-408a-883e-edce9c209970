"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import PricingCardNine from '@/components/sections/pricing/PricingCardNine';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';

export default function PlansPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-bubble"
        defaultTextAnimation="background-highlight"
        borderRadius="pill"
        contentWidth="medium"
        sizing="medium"
        background="fluid"
        cardStyle="inset"
        primaryButtonStyle="radial-glow"
        secondaryButtonStyle="layered"
        headingFontWeight="extrabold"
    >
      <ReactLenis root>
        <div id="nav" data-section="nav">
          <NavbarStyleApple
            navItems={[
              { name: "Home", id: "/" },
              { name: "About", id: "/#about" },
              { name: "Services", id: "/#features" },
              { name: "Plans", id: "/plans" },
              { name: "Gallery", id: "/#gallery" },
              { name: "Contact", id: "/#contact" },
            ]}
          />
        </div>

        <div id="pricing" data-section="pricing">
          <PricingCardNine
            animationType="slide-up"
            textboxLayout="split"
            useInvertedBackground={true}
            plans={[
              {
                id: "standard",                title: "Standard Plan",                period: "/month",                price: "R300",                features: ["Flat lid casket", "Three-tie design", "Main member coverage", "10 dependants cover", "3 months probation"],
                button: { text: "Choose Standard" },
                imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CFbmloG6cXAae57kfPQGZ3m3dg/uploaded-1777979662528-19bs160y.jpg",                imageAlt: "Family visiting grave of loved one", planImageClassName: "object-contain"
              },
              {
                id: "casket",                title: "Casket Plan",                period: "/month",                price: "R1000",                features: ["Premium casket", "Full casket honours", "Main member coverage", "6 dependants cover", "3 months probation"],
                button: { text: "Choose Premium" },
                imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CFbmloG6cXAae57kfPQGZ3m3dg/uploaded-1777979847940-5r0zj0so.jpg",                imageAlt: "Family visiting grave of loved one", planImageClassName: "object-contain"
              },
            ]}
            title="Funeral Plans & Packages"
            description="Transparent, affordable packages designed to provide peace of mind for you and your family."
          />
        </div>

        <div id="footer" data-section="footer">
          <FooterBaseCard
            logoText="Matjokane Funeral Services"
            columns={[
              {
                title: "Quick Links",                items: [
                  { label: "Home", href: "/" },
                  { label: "About", href: "/#about" },
                  { label: "Contact", href: "/#contact" },
                ],
              },
              {
                title: "Services",                items: [
                  { label: "Funeral Planning", href: "/#features" },
                  { label: "Pricing", href: "/plans" },
                ],
              },
              {
                title: "Legal",                items: [
                  { label: "Privacy Policy", href: "#" },
                  { label: "Terms", href: "#" },
                ],
              },
            ]}
            copyrightText="© 2025 | Matjokane Funeral Services"
          />
        </div>
      </ReactLenis>
    </ThemeProvider>
  );
}