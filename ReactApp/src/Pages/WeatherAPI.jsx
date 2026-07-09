import {useState} from "react";
const WeatherAPI = () => {
    // base api for the weather api is:http://api.weatherapi.com/v1
    // api key is:5d0895216a754df4abc50204260907

    const [city, setCity] = useState("");

    const fetchWeatherData = async (e) => {
        try {
            e.preventDefault();
            const response = await fetch(
                `http://api.weatherapi.com/v1/current.json?key=5d0895216a754df4abc50204260907&q=${city}`
            );
            const data = await response.json();
            console.log(data);
            alert(`Weather in ${data.location.name}: ${data.current.temp_c}°C, ${data.current.condition.text}`);
        } catch (error) {
            console.error("Error fetching weather data:", error);
            alert("Failed to fetch weather data. Please try again.");
        }
    };
 
  return (
    //    make a better page with react and tailwindcss for the weather api demnostration page
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded shadow-md w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-center">
          Weather API Demonstration
        </h2>
        <p className="text-gray-700 mb-4">
          This page demonstrates the use of a Weather API. You can fetch weather
          data for different locations and display it here.
        </p>
        <p className="text-gray-700 mb-4">
          To get started, please enter a city name below and click "Get
          Weather".
        </p>
        <form onSubmit={fetchWeatherData}  className="space-y-4">
          <div className="mb-4">
            <label htmlFor="city" className="block text-gray-700 mb-2">
              City
            </label>
            <input
              type="text"
              id="city"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="w-full px-3 py-2 border rounded focus:outline-none focus:ring focus:border-blue-300"
              placeholder="Enter city name"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600 transition"
          >
            Get Weather
          </button>
        </form>
      </div>
    </div>
  );
};

export default WeatherAPI;
