import React from "react";
import Hero from "../components/hero.jsx";
import Services from "../components/services.jsx";
import Work from "../components/work.jsx";
import Features from "../components/features.jsx";
import Start from "../components/start.jsx";

function Home() {
  return (
    <div className="">
      <Hero />
      <Features />
      <Work />
      {/* <Services /> */}
      <Start />
    </div>
  );
}

export default Home;
