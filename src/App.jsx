
import { useState } from 'react'
import './App.css'
import SearchBar from './components/SearchBar'
import Forecast from './components/Forecast';
import CurrentWeather from './components/CurrentWeather';

function App() {
 const [weather, setWeather] = useState(null);
 const [forecast, setForecast] = useState([]);
 const [loading, setLoading] = useState(false);
 const [error, setError] = useState("");

const API_KEY = import.meta.env.VITE_API_KEY;
const API_URL = `https://api.openweathermap.org/data/2.5/weather`;
const FORECAST_URL = `https://api.openweathermap.org/data/2.5/forecast`;

const fetchWeather = async (city) => {
  try {
    setLoading(true);
    setError("");
    const response = await fetch(
      `${API_URL}?q=${city}&appid=${API_KEY}&units=metric`
    );

    if (!response.ok) {
      throw new Error("City not found");
    }

    const data = await response.json();
    setWeather(data);

    const forecastResponse = await fetch(
    `${FORECAST_URL}?q=${city}&appid=${API_KEY}&units=metric`
    );

    if(!forecastResponse.ok) {
      throw new Error('Forecast not found');
    }

    const forecastData = await forecastResponse.json();

   setForecast(forecastData.list)


  } catch (error) {
    console.error("Error fetching weather:", error);
    setError(error.message); 

    
  }finally {
    setLoading(false); 
  }



  
};

  return (
    <div className='min-h-screen flex flex-col items-center justify-center bg-blue-100'>
      <div className="bg-black/90 text-white rounded-lg shadow-lg p-8 max-w-md w-full">
        <h1 className="text-3xl font-bold text-center mb-6">Weather App</h1>
        <SearchBar  onSearch={fetchWeather} />

        {loading && (
        <p className="text-center mt-4">Loading...</p>
        )}

        {error && (
          <p className="text-red-400 text-center mt-4">{error}</p>
        )}

     
        {weather && <CurrentWeather weather={weather} />}
        {forecast.length > 0 && <Forecast forecast={forecast} />}
     </div>
    </div>
  )
}

export default App
