import { fetchWeatherApi } from "openmeteo";
import './App.css';
import { useState, useEffect } from "react";
import WeatherApp from "./Weather";
function App() {
  return(
    <>
    <WeatherApp />
    </>
  )
}

export default App;