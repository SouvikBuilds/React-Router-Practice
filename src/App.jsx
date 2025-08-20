import React from "react";
import { Outlet, Link } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

function App() {
  return (
    <div>
      <Navbar />

      {/* Child routes yaha render honge */}
      <Outlet />
      <div>
        <Footer />
      </div>
    </div>
  );
}

export default App;
