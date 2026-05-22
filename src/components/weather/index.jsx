import { useState, useEffect } from 'react';
import Search from '../search';

export default function Weather() {
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);
  const [weatherData, setWeatherData] = useState(null);

  async function fetchWeatherData(param) {
    try {
      const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${param}&appid=e34b4c51d8c2b7bf48d5217fe52ff79e`);
      const data = await response.json();
      
      if (data) {
        setLoading(false);
        setWeatherData(data);
      }
    } catch (error) {
      setLoading(false);
      console.log(error.message);
    }
  } 

  async function handleSearch() {
    fetchWeatherData(search);
  }

  function getCurrentDate() {
    return new Date().toLocaleDateString('en-us', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });
  }

  useEffect(() => {
    fetchWeatherData('bangalore');
  }, []);

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-100 via-white to-blue-200 pt-10 flex flex-col items-center gap-10 px-4">
      <Search
        search={search}
        setSearch={setSearch}
        handleSearch={handleSearch}
      />

      {loading ? (
        <div className="rounded-2xl bg-white px-6 py-4 shadow-md font-bold text-blue-600">
          Loading...
        </div>
      ) : (
        <div className="w-full max-w-md rounded-3xl bg-white/80 backdrop-blur-md shadow-xl p-8 flex flex-col items-center gap-4 text-gray-700">
          <p className="text-2xl font-bold text-gray-800">
            {weatherData?.name}, {weatherData?.sys?.country}
          </p>

          <p className="text-sm text-gray-500">{getCurrentDate()}</p>

          <p className="text-6xl font-bold text-blue-600">
            {Math.round(weatherData?.main?.temp)}F°
          </p>

          <p className="capitalize text-lg font-medium">
            {weatherData?.weather?.[0]?.description}
          </p>

          <div className="mt-4 grid grid-cols-2 gap-4 w-full">
            <div className="rounded-2xl bg-blue-50 p-4 text-center">
              <p className="text-sm text-gray-500">Wind Speed</p>
              <p className="font-bold">{weatherData?.wind?.speed} m/s</p>
            </div>

            <div className="rounded-2xl bg-blue-50 p-4 text-center">
              <p className="text-sm text-gray-500">Humidity</p>
              <p className="font-bold">{weatherData?.main?.humidity}%</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}