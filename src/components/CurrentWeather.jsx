const CurrentWeather = ({weather}) => {
    if (!weather) return null;
    return ( 
        <div className="mt-6 text-center">
            <h2 className="text-2xl font-semibold">{weather.name}</h2>


            <img
                src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
                alt="weather icon"
                className="mx-auto"
            />

            <p className="text-lg">{Math.round(weather.main.temp)}°C</p>
            <p className="capitalize">{weather.weather[0].description}</p>

            <div className="mt-4 text-sm">
                <p>Humidity: {weather.main.humidity}%</p>
                <p>Wind: {weather.wind.speed} m/s</p>
                <p>Feels Like: {Math.round(weather.main.feels_like)}°C</p>
            </div>
        </div>
     );
}
 
export default CurrentWeather;