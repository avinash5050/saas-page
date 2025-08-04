import { Header } from "@/sections/Header";
import { Hero } from "@/sections/Hero";
import { Feature } from "@/sections/Feature";
import { Pricing } from "@/sections/Pricing";
import { Testimonial } from "@/sections/Testimonial";
import { FAQ } from "@/sections/FAQ";
import { Footer } from "@/sections/Footer";
import { ContactForm } from "@/sections/contactForm";

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      
      <Feature />
      <Pricing />
      <Testimonial />
      <FAQ />
      <ContactForm />
      <Footer />
    </main>
  );
}
