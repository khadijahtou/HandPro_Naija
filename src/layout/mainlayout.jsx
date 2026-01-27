import React from "react";
import Nav from "../nav.jsx";
import { Link, Outlet } from "react-router-dom";

function Mainlayout() {
  return (
    <div>
      <Nav />
      <Outlet />
    </div>
  );
}

export default Mainlayout;
