function Forecast({ forecast }) {


const dailyForecast = forecast.filter((item) =>
  item.dt_txt.includes("12:00:00")
);

  return (
    <div className="grid grid-cols-5 gap-2 mt-6">
      {dailyForecast.slice(0,5).map((day, index) => (
        <div key={index} className="bg-white text-black p-2 rounded text-center">
         <p>
            {new Date(day.dt_txt).toLocaleDateString("en-US", {
              weekday: "short",
            })}
          </p>
          <img
            src={`https://openweathermap.org/img/wn/${day.weather[0].icon}.png`}
            alt="icon"
            className="mx-auto"
          />
          <p>{Math.round(day.main.temp)}°C</p>
        </div>
      ))}
    </div>
  );
}

export default Forecast;