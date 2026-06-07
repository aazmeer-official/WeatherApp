import { fetchWeatherApi } from "openmeteo";
import './App.css';
import { useState, useEffect } from "react";
import WeatherApp from "./Weather";
import { Route, Routes} from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import NavBar from "./pages/NavBar";
function App() {
  return(
    <>
    <NavBar />
    <Routes>
    <Route path="/" element={<Home />}/>
    <Route path="/about" element={<About />}/>
    </Routes>
    <WeatherApp />
    </>
  )
}

export default App;