import { useState } from "react";

export default function Weather() {
  const [city, setCity] = useState("");
  const [data, setData] = useState(null);

  const API_KEY = "41f5551d8b6bdf0a9226bb2f1d042848";

  const getWeather = async () => {
    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
    );

    const result = await res.json();
    setData(result);
  };

  return (
    <div>
      <h2>Weather Page</h2>

      <input
        type="text"
        placeholder="Enter city"
        onChange={(e) => setCity(e.target.value)}
      />

      <button onClick={getWeather}>Search</button>

      {data && data.main && (
        <div>
          <h3>{data.name}</h3>
          <p>Temperature: {data.main.temp} °C</p>
          <p>Weather: {data.weather[0].description}</p>
          <p>Humidity: {data.main.humidity}%</p>
        </div>
      )}
    </div>
  );
}