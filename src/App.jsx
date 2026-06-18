import React from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/home/Home";
import {Routes, Route} from 'react-router-dom'

const App = () => {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={ <Home/>}/>
        <Route path="/home" element={ <Home/>}/>
      </Routes>
      <Footer/>
    </div>
  );
};

export default App;
