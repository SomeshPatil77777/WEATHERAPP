import { useContext, useState } from "react";
import { WeatherContext } from "../context/WeatherContext";

function SearchForm() {
  const { setCity, setWeather, setLoading, setError } = useContext(WeatherContext);
  const [input, setInput] = useState("");

  // Add your API key here
  const API_KEY = "e47f817c9c9d758d68d578f520b604ea";

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!input) return;

    setLoading(true);
    setError(null);

    try {
      // Step 1: Get city coordinates
      const geoResponse = await fetch(
        `http://api.openweathermap.org/geo/1.0/direct?q=${input}&limit=1&appid=${API_KEY}`
      );
      const geoData = await geoResponse.json();

      if (!geoData.length) throw new Error("City not found");

      const { lat, lon, name } = geoData[0];
      setCity(name);

      // Step 2: Fetch weather using lat & lon
      const weatherResponse = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
      );

      if (!weatherResponse.ok) throw new Error("Failed to fetch weather");

      const weatherData = await weatherResponse.json(); // define before using
      setWeather(weatherData); // use the defined variable
    } catch (err) {
      setError(err.message);
      setWeather(null);
    }

    setLoading(false);
  };

  return (
    <form onSubmit={handleSearch} style={{ textAlign: "center", margin: "1rem" }}>
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter city"
      />
      <button type="submit">Search</button>
    </form>
  );
}

export default SearchForm;
