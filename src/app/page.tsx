"use client";

import { ThemeProvider } from "@/providers/ThemeProvider";
import NavbarStyleMinimal from '@/components/navbar/NavbarStyleMinimal';
import { Cake } from "lucide-react";

export default function Home() {
  return (
    <ThemeProvider
      defaultButtonVariant="shift-hover"
      defaultTextAnimation="background-highlight"
      borderRadius="sharp"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleMinimal
          brandName="Bulochka"
          button={{
            text: "Order Now",
            href: "contact"
          }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroBillboard
          title="Fresh Bread & Pastries Daily"
          description="Handcrafted with love using traditional recipes and premium ingredients"
          tag="Bakery"
          tagIcon={Cake}
          imageSrc="https://images.pexels.com/photos/4906454/pexels-photo-4906454.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
          buttons={[
            { text: "Our Menu", href: "products" },
            { text: "About Us", href: "about" }
          ]}
        />
      </div>

      <div id="about" data-section="about">
        <TextSplitAbout
          title="Traditional Recipes, Modern Taste"
          description={[
            "For over 20 years, we've been baking fresh bread and pastries using time-honored Ukrainian recipes.",
            "Every product is made with care using premium ingredients and traditional techniques passed down through generations."
          ]}
          showBorder={true}
        />
      </div>

      <div id="products" data-section="products">
        <ProductCardOne
          title="Our Fresh Selection"
          description="Discover our daily-baked breads and pastries"
          tag="Menu"
          products={[
            {
              id: "1",
              name: "Classic Croissant",
              price: "₴45",
              imageSrc: "https://images.pexels.com/photos/1775034/pexels-photo-1775034.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
            },
            {
              id: "2",
              name: "Sourdough Bread",
              price: "₴85",
              imageSrc: "https://images.pexels.com/photos/1775043/pexels-photo-1775043.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
            },
            {
              id: "3",
              name: "Ukrainian Paska",
              price: "₴120",
              imageSrc: "https://images.pexels.com/photos/7746695/pexels-photo-7746695.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
            }
          ]}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardOne
          title="What Our Customers Say"
          description="Reviews from our valued patrons"
          testimonials={[
            {
              id: "1",
              name: "Maria K.",
              role: "Regular Customer",
              company: "Kyiv",
              rating: 5,
              imageSrc: "https://images.pexels.com/photos/30174387/pexels-photo-30174387.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
            },
            {
              id: "2",
              name: "Oleg P.",
              role: "Food Blogger",
              company: "FoodGuide UA",
              rating: 5,
              imageSrc: "https://images.pexels.com/photos/6333673/pexels-photo-6333673.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
            },
            {
              id: "3",
              name: "Nina V.",
              role: "Local Resident",
              company: "Lviv",
              rating: 5,
              imageSrc: "https://images.pexels.com/photos/7959657/pexels-photo-7959657.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
            },
            {
              id: "4",
              name: "Andriy S.",
              role: "Restaurant Owner",
              company: "Cafe Europa",
              rating: 5,
              imageSrc: "https://images.pexels.com/photos/4060881/pexels-photo-4060881.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
            }
          ]}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactSplitForm
          title="Place Your Order"
          description="Contact us to place your order or ask any questions"
          imageSrc="https://images.pexels.com/photos/32459865/pexels-photo-32459865.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
          inputs={[
            {
              name: "name",
              type: "text",
              placeholder: "Your Name",
              required: true
            },
            {
              name: "phone",
              type: "tel",
              placeholder: "Phone Number",
              required: true
            },
            {
              name: "email",
              type: "email",
              placeholder: "Email Address",
              required: true
            }
          ]}
          textarea={{
            name: "message",
            placeholder: "Your Order Details",
            rows: 5,
            required: true
          }}
          buttonText="Send Order"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterLogoEmphasis
          logoText="Bulochka"
          columns={[
            {
              items: [
                { label: "Menu", href: "products" },
                { label: "About", href: "about" },
                { label: "Contact", href: "contact" }
              ]
            },
            {
              items: [
                { label: "Terms", href: "/terms" },
                { label: "Privacy", href: "/privacy" }
              ]
            }
          ]}
        />
      </div>
    </ThemeProvider>
  );
}

import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import HeroBillboard from '@/components/sections/hero/HeroBillboard';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import TestimonialCardOne from '@/components/sections/testimonial/TestimonialCardOne';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';