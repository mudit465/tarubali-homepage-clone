import { Navbar } from "./components/layout/Navbar";
import Hero from "./components/sections/Hero";
import HeroMarquee from "./components/sections/HeroMarquee";
import About from "./components/sections/About";
import ProductShowcase from "./components/sections/ProductShowcase";
import FAQ from "./components/sections/FAQ";
import Footer from "./components/sections/Footer";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <HeroMarquee />
      <About />
      <ProductShowcase />
      <FAQ />
      <Footer />
    </>
  );
}

export default App;