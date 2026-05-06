"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import AboutMetric from '@/components/sections/about/AboutMetric';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeatureCardTwelve from '@/components/sections/feature/FeatureCardTwelve';
import HeroOverlayTestimonial from '@/components/sections/hero/HeroOverlayTestimonial';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import PricingCardTwo from '@/components/sections/pricing/PricingCardTwo';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import TestimonialCardTwo from '@/components/sections/testimonial/TestimonialCardTwo';
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import { Award, Users, Waves } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="icon-arrow"
        defaultTextAnimation="entrance-slide"
        borderRadius="pill"
        contentWidth="smallMedium"
        sizing="mediumLarge"
        background="grid"
        cardStyle="inset"
        primaryButtonStyle="gradient"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="light"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingOverlay
      navItems={[
        { name: "Home", id: "hero" },
        { name: "About", id: "about" },
        { name: "Features", id: "features" },
        { name: "Rooms", id: "products" },
        { name: "Contact", id: "contact" },
      ]}
      brandName="Burera Beach"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroOverlayTestimonial
      title="Escape to Burera Beach Resort"
      description="Experience unparalleled luxury where the turquoise waters meet pristine sands. Your sanctuary of calm awaits."
      testimonials={[
        { name: "Elena V.", handle: "@elena_v", testimonial: "The best resort I've ever visited. Absolutely stunning.", rating: 5, imageSrc: "http://img.b2bpic.net/free-photo/cheerful-tanned-student-with-thick-beard-having-good-coffee-lunch-smiling-happily-enjoying-summer-vacations-tropical-country_273609-1756.jpg" },
        { name: "Marcus J.", handle: "@marcus_j", testimonial: "Flawless service, incredible food, and breathtaking views.", rating: 5, imageSrc: "http://img.b2bpic.net/free-photo/smiling-businessman-leaning-cafe-counter_1262-1969.jpg" },
        { name: "Sarah & Tom", handle: "@travel_duo", testimonial: "Perfect romantic getaway. We will definitely be back.", rating: 5, imageSrc: "http://img.b2bpic.net/free-photo/young-couple-love-happy-summer-beach-together-having-fun_285396-6469.jpg" },
        { name: "Julia M.", handle: "@julia_m", testimonial: "Luxury redefined. Everything was simply perfect.", rating: 5, imageSrc: "http://img.b2bpic.net/free-photo/portrait-funny-brunette-woman-wears-straw-hat-poses-selfie-shows-tongue-drinks-refreshing-cocktail-stands-against-cafe-interior-beautiful-young-female-model-enjoys-summer-holiday_273609-2356.jpg" },
        { name: "David W.", handle: "@david_w", testimonial: "A true tropical paradise. Highly recommend.", rating: 5, imageSrc: "http://img.b2bpic.net/free-photo/man-traveling-alone-montenegro_23-2149040727.jpg" },
      ]}
      buttons={[{ text: "Book Your Stay", href: "#contact" }]}
      imageSrc="http://img.b2bpic.net/free-photo/patio-vacation-house-outdoor-beach_1203-5083.jpg?_wi=1"
      imageAlt="luxury resort beach view"
      avatars={[
        { src: "http://img.b2bpic.net/free-photo/pov-employee-calling-manager_482257-78578.jpg", alt: "POV of employee calling manager" },
        { src: "http://img.b2bpic.net/free-photo/smiling-handsome-man-looking-camera-beach_1262-3102.jpg", alt: "Smiling handsome man looking at camera on beach" },
      ]}
      avatarText="Join 5,000+ happy guests"
    />
  </div>

  <div id="about" data-section="about">
      <AboutMetric
      useInvertedBackground={false}
      title="A Legacy of Hospitality"
      metrics={[
        { icon: Waves, label: "Private Beach", value: "2km" },
        { icon: Users, label: "Guest Satisfaction", value: "99%" },
        { icon: Award, label: "Travel Awards", value: "15" },
      ]}
      metricsAnimation="slide-up"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwelve
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        { id: "f1", label: "Wellness", title: "World-Class Spa", items: ["Deep tissue massage", "Organic treatments", "Steam therapy"] },
        { id: "f2", label: "Dining", title: "Gourmet Cuisine", items: ["Oceanfront dining", "Fresh local seafood", "Private chef options"] },
        { id: "f3", label: "Leisure", title: "Excursions", items: ["Island boat tours", "Snorkeling trips", "Sunset cruises"] },
      ]}
      title="Resort Experiences"
      description="Discover amenities designed to pamper your senses."
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardTwo
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="two-columns-alternating-heights"
      useInvertedBackground={false}
      products={[
        { id: "p1", brand: "Suite", name: "Oceanfront Suite", price: "$450/nt", rating: 5, reviewCount: "120", imageSrc: "http://img.b2bpic.net/free-photo/spa-salon-with-beach-view_53876-31335.jpg" },
        { id: "p2", brand: "Villa", name: "Private Beach Villa", price: "$800/nt", rating: 5, reviewCount: "85", imageSrc: "http://img.b2bpic.net/free-photo/full-lenght-photo-elegant-brunette-woman-stylish-boho-dress-posing-luxury-tropical-villa-bali-style_273443-5498.jpg" },
      ]}
      title="Luxury Accommodations"
      description="Choose your perfect seaside sanctuary."
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardTwo
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      plans={[
        { id: "1", badge: "Popular", price: "$1,200", subtitle: "3 nights, all-inclusive", features: ["Spa credit", "Free breakfast", "Airport transfer"], buttons: [{ text: "Select", href: "#contact" }] },
        { id: "2", badge: "Premium", price: "$2,500", subtitle: "7 nights, luxury", features: ["Full board", "Private tours", "Butler service"], buttons: [{ text: "Select", href: "#contact" }] },
      ]}
      title="Stay Packages"
      description="All-inclusive packages for a stress-free getaway."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTwo
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        { id: "1", name: "Anna S.", role: "Traveler", testimonial: "Everything was seamless from booking to checkout.", imageSrc: "http://img.b2bpic.net/free-photo/businesswoman-handing-his-boarding-pass-counter_107420-63586.jpg" },
        { id: "2", name: "John B.", role: "Traveler", testimonial: "Best resort service I've ever experienced.", imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-transgender-wearing-shells-necklace_23-2149105401.jpg" },
      ]}
      title="Guest Reviews"
      description="What our guests say about us."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitMedia
      faqs={[
        { id: "1", title: "Is early check-in available?", content: "Yes, subject to availability. Please notify our concierge 24 hours in advance." },
        { id: "2", title: "Can I book private excursions?", content: "Absolutely! We have an on-site activity center to arrange boat tours, diving, and guided treks." },
        { id: "3", title: "Are dietary restrictions accommodated?", content: "Our gourmet kitchen caters to all allergies and dietary preferences with prior notice." },
      ]}
      title="Resort FAQ"
      description="Answers to your most frequently asked questions."
      faqsAnimation="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      imageSrc="http://img.b2bpic.net/free-photo/view-beautiful-beach-with-resort_181624-31155.jpg"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplitForm
        title="Start Your Escape"
        description="Ready to book your dream stay? Fill out this form and our booking team will reach out with the best rates and personalized offers."
        inputs={[
          { name: "name", type: "text", placeholder: "Full Name", required: true },
          { name: "email", type: "email", placeholder: "Email Address", required: true },
          { name: "checkin", type: "date", placeholder: "Check-in Date" }
        ]}
        textarea={{ name: "requests", placeholder: "Special Requests or Inquiries...", rows: 4 }}
        useInvertedBackground={true}
        imageSrc="http://img.b2bpic.net/free-photo/luxury-resort-swimming-pool-sunset_181624-49537.jpg"
        mediaPosition="left"
      />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoReveal
        logoText="Burera Beach Resort"
        leftLink={{ text: "Privacy Policy", href: "#" }}
        rightLink={{ text: "Terms of Service", href: "#" }}
      />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}