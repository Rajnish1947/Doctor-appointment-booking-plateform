import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Docter from "./pages/Docter";
import Login from "./pages/Login";
import MyApoint from "./pages/MyApoint";
import MyProfiles from "./pages/MyProfiles"
import Apointment from "./pages/Apointment";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
const App = () => {
  return (
    <div className="mx-4 md:mx-[20%]">
      <Navbar/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About/>} />
        <Route path="/contact" element={<Contact/>} />
        <Route path="/docter" element={<Docter/>} />
        <Route path="/docter/:speciality" element={<Docter/>} />

        <Route path="/Login" element={<Login/>} />
        <Route path="/myApoint" element={<MyApoint/>} />
        <Route path="/myprofile" element={<MyProfiles/>} />
       
        <Route path="/appointment/:docId" element={<Apointment />} />
  
        
        
        
      </Routes>
      <Footer/>
    </div>
  );
};

export default App;
