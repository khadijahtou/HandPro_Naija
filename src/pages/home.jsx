import React from "react";
import Hero from "../components/hero.jsx";
import Services from "../components/services.jsx";
import Work from "../components/work.jsx";

function Home() {
  return (
    <div className="bg-gray-100">
      <Hero />
      <Work />
      <Services />
    </div>
  );
}

export default Home;
