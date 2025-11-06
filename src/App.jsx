import { useState } from "react";
import "./App.css";
import Home from "./Home";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Navbara from "./Navbar";
import "../node_modules/bootstrap/dist/css/bootstrap.min.css";
import Products from "./Products";
import Add from "./Add";
import Update from "./Update";

function App() {
  return (
    <>
      <Router>
        <Navbara />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/add" element={<Add />} />
          <Route path="/update/:id" element={<Update />} />
        </Routes>
      </Router>
    </>
  );
}

export default App;
