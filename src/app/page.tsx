"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FeatureCardTwentySix from '@/components/sections/feature/FeatureCardTwentySix';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';
import HeroBillboard from '@/components/sections/hero/HeroBillboard';
import MetricSplitMediaAbout from '@/components/sections/about/MetricSplitMediaAbout';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import PricingCardNine from '@/components/sections/pricing/PricingCardNine';
import ProductCardFour from '@/components/sections/product/ProductCardFour';

export default function LandingPage() {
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
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Services",
          id: "features",
        },
        {
          name: "Plans",
          id: "pricing",
        },
        {
          name: "Gallery",
          id: "gallery",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Matjokane Funeral Services"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboard
      background={{
        variant: "gradient-bars",
      }}
      title="Honoring Lives with Dignity and Compassion"
      description="Matjokane Funeral Services provides professional and supportive burial arrangements at 4358 Lesedi Street, Pretoria."
      buttons={[
        {
          text: "View Our Plans",
          href: "#pricing",
        },
        {
          text: "Contact Us",
          href: "#contact",
        },
      ]}
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CFbmloG6cXAae57kfPQGZ3m3dg/uploaded-1775984966345-ka81w1be.jpg?_wi=1"
      imageAlt="Matjokane Funeral Services ceremony setup"
      mediaAnimation="blur-reveal"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/family-cemetery-holding-hands-while-priest-reads-from-bible_23-2149435524.jpg",
          alt: "Staff member 1",
        },
        {
          src: "http://img.b2bpic.net/free-photo/man-psychologist-hugging-after-sharing-addiction-progress-with-aa-meeting-group-psychotherapist-congratulating-person-celebrating-achievement-with-hug-therapy-session_482257-34871.jpg",
          alt: "Staff member 2",
        },
        {
          src: "http://img.b2bpic.net/free-photo/family-visiting-grave-loved-one_23-2149125562.jpg",
          alt: "Staff member 3",
        },
        {
          src: "http://img.b2bpic.net/free-photo/packages-wrapped_1122-834.jpg",
          alt: "Staff member 4",
        },
        {
          src: "http://img.b2bpic.net/free-photo/mourning-family-together-cemetery_23-2149435485.jpg",
          alt: "Staff member 5",
        },
      ]}
      avatarText="Trusted by over 5,000 families"
      marqueeItems={[
        {
          type: "text",
          text: "Dignified Care",
        },
        {
          type: "text",
          text: "Affordable Plans",
        },
        {
          type: "text",
          text: "24/7 Support",
        },
        {
          type: "text",
          text: "Professional Transport",
        },
        {
          type: "text",
          text: "Bereavement Counseling",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <MetricSplitMediaAbout
      useInvertedBackground={true}
      title="Committed to Compassionate Care"
      description="At Matjokane Funeral Services, we understand the difficulty of losing a loved one. We provide dignified funeral services with deep respect for South African traditions, ensuring your family feels supported throughout the grieving process."
      metrics={[
        {
          value: "20+",
          title: "Years Experience",
        },
        {
          value: "100%",
          title: "Dedication",
        },
        {
          value: "24/7",
          title: "Support",
        },
      ]}
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CFbmloG6cXAae57kfPQGZ3m3dg/uploaded-1775984966345-6me0zu71.png"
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
        {
          title: "Full Funeral Planning",
          description: "End-to-end management of all burial requirements.",
          imageSrc: "http://img.b2bpic.net/free-photo/couple-having-date-together-luxurious-restaurant_23-2150517454.jpg",
          buttonIcon: "Heart",
        },
        {
          title: "Casket Selection",
          description: "Diverse range of high-quality caskets and coffins.",
          imageSrc: "http://img.b2bpic.net/free-photo/graveyard-background-concept_23-2149585191.jpg",
          buttonIcon: "Shield",
        },
        {
          title: "Funeral Transport",
          description: "Reliable hearse and limousine service for the day.",
          imageSrc: "http://img.b2bpic.net/free-photo/taxi-driver-getting-ready-customer_23-2149273222.jpg",
          buttonIcon: "Truck",
        },
        {
          title: "Bereavement Support",
          description: "Professional counseling for your grieving family.",
          imageSrc: "http://img.b2bpic.net/free-photo/mourning-family-dressed-black-crying-grave-cemetery_23-2149435451.jpg",
          buttonIcon: "MessageCircle",
        },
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
          id: "standard",
          title: "Standard Plan",
          period: "/month",
          price: "R300",
          features: [
            "Flat lid casket",
            "Three-tie design",
            "Main member coverage",
            "10 dependants cover",
            "3 months probation",
          ],
          button: {
            text: "Choose Standard",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/family-visiting-grave-loved-one_23-2149125634.jpg",
          imageAlt: "Family visiting grave of loved one",
        },
        {
          id: "casket",
          title: "Casket Plan",
          period: "/month",
          price: "R1000",
          features: [
            "Premium casket",
            "Full casket honours",
            "Main member coverage",
            "6 dependants cover",
            "3 months probation",
          ],
          button: {
            text: "Choose Premium",
          },
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CFbmloG6cXAae57kfPQGZ3m3dg/uploaded-1775984966345-ka81w1be.jpg?_wi=2",
          imageAlt: "Family visiting grave of loved one",
        },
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
      products={[
        {
          id: "g1",
          name: "Facility Presentation",
          price: "View",
          variant: "Gallery",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CFbmloG6cXAae57kfPQGZ3m3dg/uploaded-1775984966345-5qn1yy9o.png",
        },
        {
          id: "g2",
          name: "Ceremony Setup",
          price: "View",
          variant: "Gallery",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CFbmloG6cXAae57kfPQGZ3m3dg/uploaded-1775984966345-2ojgj5vv.png",
        },
        {
          id: "g3",
          name: "Funeral Fleet",
          price: "View",
          variant: "Gallery",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CFbmloG6cXAae57kfPQGZ3m3dg/uploaded-1775984966345-41as0oq2.png",
        },
        {
          id: "g4",
          name: "Professional Staff",
          price: "View",
          variant: "Gallery",
          imageSrc: "http://img.b2bpic.net/free-photo/people-visiting-praying-church-building_23-2151103971.jpg",
        },
        {
          id: "g5",
          name: "Ceremony Site",
          price: "View",
          variant: "Gallery",
          imageSrc: "http://img.b2bpic.net/free-photo/bouquet-pot_1157-784.jpg",
        },
        {
          id: "g6",
          name: "Transport Fleet",
          price: "View",
          variant: "Gallery",
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-valet-parking-woman-s-car_23-2149901443.jpg",
        },
      ]}
      title="Service Gallery"
      description="Visual highlights of our commitment to dignified service."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplit
      useInvertedBackground={true}
      background={{
        variant: "gradient-bars",
      }}
      tag="Contact Us"
      title="We are here to support you"
      description="4358 Lesedi Street, Extension 4, Pretoria, 0122. Operating hours: Mon-Fri 08:00–17:00, Sat 08:00–15:00, Sun 08:00–14:30."
      imageSrc="http://img.b2bpic.net/free-photo/smiling-woman-looking-tablet_1157-1983.jpg"
      mediaAnimation="slide-up"
      buttonText="Send Message"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseCard
      logoText="Matjokane Funeral Services"
      columns={[
        {
          title: "Quick Links",
          items: [
            {
              label: "Home",
              href: "#hero",
            },
            {
              label: "About",
              href: "#about",
            },
            {
              label: "Contact",
              href: "#contact",
            },
          ],
        },
        {
          title: "Services",
          items: [
            {
              label: "Funeral Planning",
              href: "#features",
            },
            {
              label: "Pricing",
              href: "#pricing",
            },
          ],
        },
        {
          title: "Legal",
          items: [
            {
              label: "Privacy Policy",
              href: "#",
            },
            {
              label: "Terms",
              href: "#",
            },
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
