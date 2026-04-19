import { fetchWeatherApi } from "openmeteo";
import { useState } from "react";

function WeatherApp() {
  // 1. State for the inputs (Latitude/Longitude)
  const [inputs, setInputs] = useState({ lat: "30.63", lon: "72.03" });
  // 2. State for the results
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchWeather = async (e) => {
    if (e) e.preventDefault(); // Stop page refresh on submit
    
    setLoading(true);
    const url = "https://api.open-meteo.com/v1/forecast";
    const params = {
      latitude: parseFloat(inputs.lat),
      longitude: parseFloat(inputs.lon),
      hourly: "temperature_2m",
    };

    try {
      const responses = await fetchWeatherApi(url, params);
      const response = responses[0];
      const utcOffsetSeconds = response.utcOffsetSeconds();
      const hourly = response.hourly();

      const data = {
        temp: hourly.variables(0).valuesArray()[0].toFixed(1), // Current hour temp
        location: `${params.latitude}, ${params.longitude}`
      };
      setWeather(data);
    } catch (err) {
      alert("Invalid coordinates, Aazmeer. Check your path.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      <h2>Set Your Destination</h2>
      
      {/* FORM FOR DYNAMIC INPUT */}
      <form onSubmit={fetchWeather} style={{ marginBottom: "20px" }}>
        <input 
          type="number" step="any" placeholder="Latitude" 
          value={inputs.lat} 
          onChange={(e) => setInputs({...inputs, lat: e.target.value})} 
        />
        <input 
          type="number" step="any" placeholder="Longitude" 
          value={inputs.lon} 
          onChange={(e) => setInputs({...inputs, lon: e.target.value})} 
        />
        <button type="submit">Check Weather</button>
      </form>

      {/* DISPLAY RESULTS */}
      {loading && <p>Scanning horizon...</p>}
      
      {weather && !loading && (
        <div style={{ border: "1px solid #ccc", padding: "10px", borderRadius: "8px" }}>
          <h3>Location: {weather.location}</h3>
          <p style={{ fontSize: "2rem" }}>{weather.temp}°C</p>
        </div>
      )}
    </div>
  );
}

export default WeatherApp;