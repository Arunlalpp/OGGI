import Navbar from "@/components/Navbar/Navbar";
import Hero from "@/components/Hero/Hero";
import BrandStory from "@/components/BrandStory/BrandStory";
import Collection from "@/components/Collection/Collection";
import Products from "@/components/Products/Products";
import Craftsmanship from "@/components/Craftsmanship/Craftsmanship";
import WhyOggi from "@/components/WhyOggi/WhyOggi";
import Gallery from "@/components/Gallery/Gallery";
import CTA from "@/components/CTA/CTA";
import Footer from "@/components/Footer/Footer";

export default function Home() {
  return (
    <main className="relative">
      <Navbar />
      <Hero />
      <BrandStory />
      <Collection />
      <Products />
      <Craftsmanship />
      <WhyOggi />
      <Gallery />
      <CTA />
      <Footer />
    </main>
  );
}
