import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import WhatWeDo from "./components/WhatWeDo.jsx";
import HowWeWork from "./components/HowWeWork.jsx";
import Solutions from "./components/Solutions.jsx";
import Products from "./components/Products.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import LegalPage from "./components/LegalPage.jsx";

export default function App() {
  const path = window.location.pathname.replace(/\/+$/, "") || "/";
  if (path === "/privacy-policy") return <LegalPage doc="privacy" />;
  if (path === "/terms-of-service") return <LegalPage doc="terms" />;

  return (
    <>
      <Header />
      <main id="top">
        <Hero />
        <WhatWeDo />
        <HowWeWork />
        <Solutions />
        <Products />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
