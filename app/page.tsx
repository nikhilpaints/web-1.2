import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import BrandIntro from "@/components/BrandIntro";
import Services from "@/components/Services";
import Products from "@/components/Products";
import ColourStudio from "@/components/ColourStudio";
import Portfolio from "@/components/Portfolio";
import Audiences from "@/components/Audiences";
import WhyUs from "@/components/WhyUs";
import Process from "@/components/Process";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import InstagramSection from "@/components/InstagramSection";
import ParallaxBand from "@/components/ParallaxBand";
import Footer from "@/components/Footer";
import FloatingActions from "@/components/FloatingActions";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <BrandIntro />
        <Services />
        <Products />
        <ColourStudio />
        <Portfolio />
        <ParallaxBand />
        <Audiences />
        <WhyUs />
        <Process />
        <Testimonials />
        <Contact />
        <InstagramSection />
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}
