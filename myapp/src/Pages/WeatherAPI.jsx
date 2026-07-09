import { useState } from "react";
const WeatherAPI = () => {
    // baseUrl:http://api.weatherapi.com/v1
    // key:5d0895216a754df4abc50204260907


    const[city, setCity] = useState('');

    const handleSubmit=async(e)=>{
        try{
        e.preventDefault();
        const apiKey = "5d0895216a754df4abc50204260907";
        const baseUrl = "http://api.weatherapi.com/v1";
        const response = await fetch(`${baseUrl}/current.json?key=${apiKey}&q=${city}`);

        if (!response.ok) {
            throw new Error("Failed to fetch weather data");
        }

        const data = await response.json();
        alert(`Weather in ${data.location.name}: ${data.current.temp_c}°C, ${data.current.condition.text}`);
        console.log(data);
        }
        catch(error){
            console.error("Error fetching weather data:", error);
        }
    }

    
  return (
    // design a better UI for this page
    <div className="flex flex-col items-center justify-center h-screen bg-blue-100">
      <h1 className="text-4xl font-bold mb-4">Weather API</h1>
      <p className="text-lg text-gray-700 mb-8">
        Get real-time weather information for any location.
      </p>

      <form onSubmit={handleSubmit} className="w-full max-w-md">
      <div className="bg-white p-6 rounded-lg shadow-md w-full max-w-md">
        <input
          type="text"
          placeholder="Enter city name"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="w-full p-3 border border-gray-300 rounded mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <button className="w-full bg-blue-500 text-white p-3 rounded hover:bg-blue-600 transition">
          Get Weather
        </button>
      </div>
      </form>
    </div>
  );
};

export default WeatherAPI;
