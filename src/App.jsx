import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar.jsx";
import Hero from "./components/Hero/Hero.jsx";
import Stats from "./components/Stats/Stats.jsx";
import Features from "./components/Features/Features.jsx";
import Reviews from "./components/Reviews/Reviews.jsx";
import Partners from "./components/Partners/Partners.jsx";
import CTA from "./components/CTA/CTA.jsx";
import Prep from "./components/Prep/prep.jsx";
import Footer from "./components/Footer/Footer.jsx";
import Signin from "./Pages/Signin/signin.jsx";
import Test from "./Pages/Test/test.jsx";

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Stats />
      <Features />
      <Reviews />
      <Partners />
      <CTA />
      <Prep />
      <Footer />
    </>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/signin" element={<Signin />} />
      <Route path="/test" element={<Test />} />
    </Routes>
  );
}

export default App;