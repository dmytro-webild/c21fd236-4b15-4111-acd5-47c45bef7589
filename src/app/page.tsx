"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FeatureCardTwentySix from '@/components/sections/feature/FeatureCardTwentySix';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import HeroOverlayTestimonial from '@/components/sections/hero/HeroOverlayTestimonial';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import TestimonialCardTwo from '@/components/sections/testimonial/TestimonialCardTwo';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-magnetic"
        defaultTextAnimation="entrance-slide"
        borderRadius="soft"
        contentWidth="smallMedium"
        sizing="largeSmallSizeMediumTitles"
        background="noiseDiagonalGradient"
        cardStyle="gradient-bordered"
        primaryButtonStyle="diagonal-gradient"
        secondaryButtonStyle="layered"
        headingFontWeight="medium"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingOverlay
      navItems={[
        {
          name: "Shop",
          id: "#products",
        },
        {
          name: "Philosophy",
          id: "#philosophy",
        },
        {
          name: "Reviews",
          id: "#testimonials",
        },
      ]}
      brandName="Lumina Skincare"
      button={{
        text: "Shop Now",
        href: "#products",
      }}
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroOverlayTestimonial
      title="Natural Radiance, Elevated."
      description="Experience the purity of botanical science. Our premium skincare collection is crafted to nourish, revitalize, and illuminate your natural beauty."
      testimonials={[
        {
          name: "Elena V.",
          handle: "@elena_skincare",
          testimonial: "My skin has never felt more hydrated or looked more radiant.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/cheerful-young-woman-kitchen-holds-leek-her-hands_169016-23772.jpg",
        },
        {
          name: "Marcus T.",
          handle: "@mt_health",
          testimonial: "Finally, a clean routine that delivers visible results without harsh additives.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-beautiful-happy-woman-standing-kitchen-bathrobe-posing-smiling-camera_1258-197939.jpg",
        },
        {
          name: "Sarah J.",
          handle: "@sarah_glow",
          testimonial: "Absolute luxury in a bottle. The serum is a total game changer.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-portrait-happy-smiling-woman-talking-mobile-phone-from-her-kitchen-chatty-girl-with_1258-184102.jpg",
        },
        {
          name: "David L.",
          handle: "@david_skin",
          testimonial: "The texture is incredible, non-greasy and so refreshing.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/green-eyed-woman-white-t-shirt-pink-jacket-with-snow-white-smile-looks-front-posing-street_197531-17040.jpg",
        },
        {
          name: "Anna K.",
          handle: "@anna_beauty",
          testimonial: "My morning ritual is finally complete. Simply glowing.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/gentle-beauty-model-applying-face-cream-camera-posing-skincare-routine-campaign-bamboo-trees-young-glamorous-woman-with-natural-bare-skin-using-moisturizer-cosmetics_482257-62836.jpg",
        },
      ]}
      buttons={[
        {
          text: "Shop Now",
          href: "#products",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/skincare-essentials-towel-mirrored-tray_23-2152029120.jpg"
      imageAlt="Premium skincare product display"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/charming-tender-lovely-coquettish-blond-woman-close-eyes-smiling-relaxed-flirty-touch-face-dreaming_1258-128885.jpg",
          alt: "User avatar",
        },
        {
          src: "http://img.b2bpic.net/free-photo/woman-s-portrait-watching-camera_633478-1360.jpg",
          alt: "User avatar",
        },
        {
          src: "http://img.b2bpic.net/free-photo/portrait-beautiful-woman-happy-fit-girl-sportswear-laughing_1153-7827.jpg",
          alt: "User avatar",
        },
        {
          src: "http://img.b2bpic.net/free-photo/portrait-beautiful-woman-happy-fit-girl-sportswear-laughing_1153-7828.jpg",
          alt: "User avatar",
        },
        {
          src: "http://img.b2bpic.net/free-photo/young-woman-beauty-portrait_23-2149400943.jpg",
          alt: "User avatar",
        },
      ]}
      avatarText="Loved by 5,000+ customers"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwentySix
      textboxLayout="default"
      useInvertedBackground={true}
      features={[
        {
          title: "Organic Purity",
          description: "Sourced from the world's most pristine organic gardens.",
          imageSrc: "http://img.b2bpic.net/free-photo/spa-composition-with-wellness-items-body-care_169016-5853.jpg",
          buttonIcon: "Leaf",
        },
        {
          title: "Clinical Efficacy",
          description: "Formula tested to meet the highest standards of safety.",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-laboratory-samples-arrangement_23-2151134989.jpg",
          buttonIcon: "FlaskConical",
        },
        {
          title: "Deep Hydration",
          description: "Advanced delivery systems ensure deep skin saturation.",
          imageSrc: "http://img.b2bpic.net/free-photo/side-view-woman-getting-massaged-spa_23-2149871235.jpg",
          buttonIcon: "Droplets",
        },
        {
          title: "Sustainable Luxury",
          description: "Eco-conscious packaging for a cleaner tomorrow.",
          imageSrc: "http://img.b2bpic.net/free-photo/still-life-beauty-products-based-regenerative-agriculture_23-2150721389.jpg",
          buttonIcon: "Sparkles",
        },
      ]}
      title="The Lumina Difference"
      description="We blend rare botanical extracts with clinical rigor to ensure your skin receives the purest form of nourishment."
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardThree
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      products={[
        {
          id: "p1",
          name: "Radiance Cleanser",
          price: "$48",
          imageSrc: "http://img.b2bpic.net/free-photo/foundation-bottles-advertising-arrangement_23-2149511243.jpg",
        },
        {
          id: "p2",
          name: "Night Recovery Cream",
          price: "$85",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-body-butter-recipient_23-2148543017.jpg",
        },
        {
          id: "p3",
          name: "Hydration Serum",
          price: "$92",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-hyaluronic-acid-tratment_23-2149286726.jpg",
        },
        {
          id: "p4",
          name: "Brightening Eye Cream",
          price: "$65",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-elegant-skincare-container-with-pearls_181624-30633.jpg",
        },
        {
          id: "p5",
          name: "Rosewater Toner",
          price: "$42",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-skin-regeneration-products_23-2151242148.jpg",
        },
        {
          id: "p6",
          name: "Daily Moisturizer",
          price: "$74",
          imageSrc: "http://img.b2bpic.net/free-photo/cosmetic-jars-isolated-white_93675-132054.jpg",
        },
      ]}
      title="Our Collection"
      description="Curated essentials for your daily ritual."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTwo
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "t1",
          name: "Jane D.",
          role: "Skincare Blogger",
          testimonial: "A truly transformative routine.",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-portrait-young-woman-talking-mobile-phone-looking-surprised-hears-amazing-news_1258-200261.jpg",
        },
        {
          id: "t2",
          name: "Alex R.",
          role: "Esthetician",
          testimonial: "I recommend these products to all my clients.",
          imageSrc: "http://img.b2bpic.net/free-photo/happy-serene-young-woman-with-beautiful-olive-skin-curly-hair-ideal-skin-brown-eyes-studio_633478-1098.jpg",
        },
        {
          id: "t3",
          name: "Chloe M.",
          role: "Fashion Model",
          testimonial: "Perfectly suited for my sensitive skin.",
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-smiley-athlete-with-closed-eyes_23-2148267274.jpg",
        },
        {
          id: "t4",
          name: "Sam K.",
          role: "Dermatology Student",
          testimonial: "Evidence-based, pure, and effective.",
          imageSrc: "http://img.b2bpic.net/free-photo/woman-spa-center_23-2148099214.jpg",
        },
        {
          id: "t5",
          name: "Mia L.",
          role: "Content Creator",
          testimonial: "My skin glows like never before.",
          imageSrc: "http://img.b2bpic.net/free-photo/photo-pleased-young-womann-with-curly-bushy-hair-keeps-hand-face-smiles-happily-has-eyes-closed-holds-green-plant-applies-beauty-patches-eyes-uses-natural-cosmetic-skin-care-concept_273609-60711.jpg",
        },
      ]}
      title="Loved by Thousands"
      description="Discover why beauty enthusiasts choose Lumina for their daily skin health."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCTA
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      tag="Stay Updated"
      title="Join the Glow Circle"
      description="Get exclusive early access, skin-care tips, and seasonal offers delivered to your inbox."
      buttons={[
        {
          text: "Sign Up",
          href: "#",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoEmphasis
      columns={[
        {
          items: [
            {
              label: "Shop All",
              href: "#products",
            },
            {
              label: "About Us",
              href: "#",
            },
            {
              label: "Our Philosophy",
              href: "#",
            },
          ],
        },
        {
          items: [
            {
              label: "Customer Support",
              href: "#",
            },
            {
              label: "Returns",
              href: "#",
            },
            {
              label: "FAQ",
              href: "#",
            },
          ],
        },
        {
          items: [
            {
              label: "Instagram",
              href: "#",
            },
            {
              label: "Pinterest",
              href: "#",
            },
            {
              label: "Twitter",
              href: "#",
            },
          ],
        },
      ]}
      logoText="Lumina Skincare"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
