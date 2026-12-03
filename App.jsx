import Navbar from "./Navbar";
import Hero from "./Hero";
import About from "./About";
import Services from "./Services";
import Portfolio from "./Portfolio";
import Experience from "./Experience";
import Tools from "./Tools";
import Contact from "./Contact";
import Footer from "./Footer";

export default function App() {
  return (
    <div id="top">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Portfolio />
        <Experience />
        <Tools />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
