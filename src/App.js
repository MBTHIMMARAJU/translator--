import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Translator from "../src/components/Translator";
import RandomString from "../src/components/RandomString";

export default function App() {
  return (
    <Router>
      <nav className="p-4 bg-gray-800 text-white flex gap-4">
        <Link to="/">Home</Link>
        <Link to="/translator">Translator</Link>
        <Link to="/random">Random String</Link>
        <Link to="/about">About</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/translator" element={<Translator />} />
        <Route path="/random" element={<RandomString />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </Router>
  );
}
