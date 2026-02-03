import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div className=" flex flex-row justify-between p-4">
      <h1 className="text-amber-900 font-bold text-2xl">HandyPro Naija</h1>
      <ul className="flex flex-row gap-2.5">
        <Link to="/">Home</Link>
        <Link to="/findArtisan">Find Artisan</Link>
        <Link to="/login">Log In / Sing Up</Link>
      </ul>
      <div className="flex flex-row gap-3">
        <button className="bg-white border rounded  px-4"> Sign Up</button>
        <button className="bg-amber-900 rounded px-4"> Get Started</button>
      </div>
    </div>
  );
}

export default Navbar;
