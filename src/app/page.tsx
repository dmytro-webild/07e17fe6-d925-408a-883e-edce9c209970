"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import { Heart, Shield, Truck, MessageCircle } from "lucide-react";
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FeatureCardTwentySix from '@/components/sections/feature/FeatureCardTwentySix';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';
import HeroBillboard from '@/components/sections/hero/HeroBillboard';
import MetricSplitMediaAbout from '@/components/sections/about/MetricSplitMediaAbout';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import PricingCardNine from '@/components/sections/pricing/PricingCardNine';
import ProductCardFour from '@/components/sections/product/ProductCardFour';
import { useEffect } from 'react';

export default function LandingPage() {
  useEffect(() => {
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js').catch(console.error);
      });
    }
  }, []);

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
        { name: "Contact", id: "/#contact" }
      ]}
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboard
      background={{ variant: "gradient-bars" }}
      title="MINTIRHO YA VULA VULA "
      description="Matjokane Funeral Services provides professional and supportive burial arrangements at 4358 Lesedi Street, ext 4, Nellmapius, Pretoria, 0122."
      buttons={[
        { text: "View Our Plans", href: "/plans" },
        { text: "Contact Us", href: "/#contact" },
      ]}
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CFbmloG6cXAae57kfPQGZ3m3dg/uploaded-1777981255067-aehbn3xj.jpg"
      imageAlt="Matjokane Funeral Services ceremony setup"
      mediaAnimation="blur-reveal"
      avatars={[
        { src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CFbmloG6cXAae57kfPQGZ3m3dg/uploaded-1777978894588-ijj2oxn0.jpg", alt: "Staff member 1" },
        { src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CFbmloG6cXAae57kfPQGZ3m3dg/uploaded-1777978933948-rckos5wl.jpg", alt: "Staff member 2" },
        { src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CFbmloG6cXAae57kfPQGZ3m3dg/uploaded-1777979066191-suc1dpur.jpg", alt: "Staff member 3" },
        { src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CFbmloG6cXAae57kfPQGZ3m3dg/uploaded-1777979097241-ne2zfj11.jpg", alt: "Staff member 4" },
        { src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CFbmloG6cXAae57kfPQGZ3m3dg/uploaded-1777979135490-e5z7weun.jpg", alt: "Staff member 5" },
      ]}
      avatarText="Trusted by over 3,000 families"
      marqueeItems={[
        { type: "text", text: "Dignified Care" },
        { type: "text", text: "Affordable Plans" },
        { type: "text", text: "24/7 Support" },
        { type: "text", text: "Professional Transport" },
        { type: "text", text: "Bereavement Counseling" },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <MetricSplitMediaAbout
      useInvertedBackground={true}
      title="Committed to Compassionate Care"
      description="At Matjokane Funeral Services, we understand the difficulty of losing a loved one. We provide dignified funeral services with deep respect for South African traditions, ensuring your family feels supported throughout the grieving process."
      metrics={[
        { value: "17+", title: "Years Experience" },
        { value: "100%", title: "Dedication" },
        { value: "24/7", title: "Support" },
      ]}
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CFbmloG6cXAae57kfPQGZ3m3dg/uploaded-1777985713796-p1o8msjt.jpg"
      imageAlt="Professional Matjokane funeral services staff"
      mediaAnimation="slide-up"
      metricsAnimation="blur-reveal"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwentySix
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        { title: "Full Funeral Planning", description: "End-to-end management of all burial requirements.", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CFbmloG6cXAae57kfPQGZ3m3dg/uploaded-1777985685388-164osboe.jpg", buttonIcon: Heart },
        { title: "Casket Selection", description: "Diverse range of high-quality caskets and coffins.", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CFbmloG6cXAae57kfPQGZ3m3dg/uploaded-1777983932225-mfejobnu.jpg", buttonIcon: Shield },
        { title: "Funeral Transport", description: "Reliable hearse for the service for the day.", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CFbmloG6cXAae57kfPQGZ3m3dg/uploaded-1777984048197-uvxwhjmf.jpg", buttonIcon: Truck },
        { title: "Bereavement Support", description: "Professional counseling for your grieving family.", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CFbmloG6cXAae57kfPQGZ3m3dg/uploaded-1777984691781-rw68ld0h.jpg", buttonIcon: MessageCircle },
      ]}
      title="Our Professional Services"
      description="Comprehensive funeral solutions tailored to honor your loved one's memory with tradition and excellence."
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardNine
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={true}
      plans={[
        {
          id: "standard",          title: "Standard Plan",          period: "/month",          price: "R300",          features: ["Flat lid casket", "Three-tie design", "Main member coverage", "10 dependants cover", "3 months probation"],
          button: { text: "Choose Standard" },
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CFbmloG6cXAae57kfPQGZ3m3dg/uploaded-1777984835014-jb3dphbh.jpg",          imageAlt: "Family visiting grave of loved one"},
        {
          id: "casket",          title: "Casket Plan",          period: "/month",          price: "R1000",          features: ["Premium casket", "Full casket honours", "Main member coverage", "6 dependants cover", "3 months probation"],
          button: { text: "Choose Premium" },
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CFbmloG6cXAae57kfPQGZ3m3dg/uploaded-1777984873938-owmu9gbr.jpg",          imageAlt: "Family visiting grave of loved one"},
      ]}
      title="Funeral Plans & Packages"
      description="Transparent, affordable packages designed to provide peace of mind for you and your family."
    />
  </div>

  <div id="gallery" data-section="gallery">
      <ProductCardFour
      textboxLayout="default"
      gridVariant="four-items-2x2-equal-grid"
      useInvertedBackground={false}
      animationType="blur-reveal"
      products={[
        { id: "g1", name: "Facility Presentation", price: "View", variant: "Gallery", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CFbmloG6cXAae57kfPQGZ3m3dg/uploaded-1777984935370-e6x0p6if.jpg" },
        { id: "g2", name: "Ceremony Setup", price: "View", variant: "Gallery", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CFbmloG6cXAae57kfPQGZ3m3dg/uploaded-1777984986247-h1nbs2z9.jpg" },
        { id: "g3", name: "Funeral Fleet", price: "View", variant: "Gallery", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CFbmloG6cXAae57kfPQGZ3m3dg/uploaded-1777985051824-vowaiigi.jpg" },
        { id: "g4", name: "Professional Staff", price: "View", variant: "Gallery", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CFbmloG6cXAae57kfPQGZ3m3dg/uploaded-1777985247485-gcjbv23y.jpg" },
        { id: "g5", name: "Ceremony Site", price: "View", variant: "Gallery", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CFbmloG6cXAae57kfPQGZ3m3dg/uploaded-1777985296900-6elzdywo.jpg" },
        { id: "g6", name: "Transport Fleet", price: "View", variant: "Gallery", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CFbmloG6cXAae57kfPQGZ3m3dg/uploaded-1777985347248-056rjvip.jpg" },
      ]}
      title="Service Gallery"
      description="Visual highlights of our commitment to dignified service."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplit
      useInvertedBackground={true}
      background={{ variant: "gradient-bars" }}
      tag="Contact Us"
      title="We are here to support you"
      description="4358 Lesedi Street, Extension 4, Pretoria, 0122. Operating hours: Mon-Fri 08:00–17:00, Sat 08:00–15:00, Sun 08:00–14:30. Call Now: 083 304 2400 for urgent inquiries."
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CFbmloG6cXAae57kfPQGZ3m3dg/uploaded-1777985400123-6tg5n05w.jpg"
      mediaAnimation="slide-up"
      buttonText="Send Message"
      inputPlaceholder=""
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseCard
      logoText="Matjokane Funeral Services"
      columns={[
        {
          title: "Quick Links",          items: [
            { label: "Home", href: "/" },
            { label: "About", href: "/#about" },
            { label: "Contact Us", href: "/#contact" },
          ],
        },
        {
          title: "Services",          items: [
            { label: "Funeral Planning", href: "/#features" },
            { label: "Pricing", href: "/plans" },
          ],
        },
        {
          title: "Legal",          items: [
            { label: "Privacy Policy", href: "#" },
            { label: "Terms", href: "#" },
          ],
        },
      ]}
      copyrightText="© 2026 | Matjokane Funeral Services"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}