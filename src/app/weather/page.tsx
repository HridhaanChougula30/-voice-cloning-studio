'use client';

import React, { useState, useEffect } from 'react';
import { Cloud, CloudRain, Sun, Wind, Droplets, Eye, Gauge } from 'lucide-react';

interface WeatherData {
  city: string;
  country: string;
  temperature: number;
  feelsLike: number;
  condition: string;
  description: string;
  humidity: number;
  windSpeed: number;
  pressure: number;
  visibility: number;
  uvIndex: number;
  icon: string;
}

interface ForecastData {
  date: string;
  maxTemp: number;
  minTemp: number;
  condition: string;
  humidity: number;
  windSpeed: number;
  icon: string;
}

export default function WeatherDashboard() {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [forecast, setForecast] = useState<ForecastData[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [city, setCity] = useState('London');
  const [input, setInput] = useState('');

  // Fetch weather data from Open-Meteo API (free, no API key required)
  const fetchWeather = async (cityName: string) => {
    setLoading(true);
    setError('');
    try {
      // First, get coordinates using geocoding
      const geoResponse = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${cityName}&count=1&language=en&format=json`
      );
      const geoData = await geoResponse.json();

      if (!geoData.results || geoData.results.length === 0) {
        setError('City not found. Please try another location.');
        setLoading(false);
        return;
      }

      const { latitude, longitude, name, country } = geoData.results[0];

      // Fetch weather data
      const weatherResponse = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,pressure_msl,visibility&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,windspeed_10m_max,relative_humidity_2m_max&timezone=auto`
      );
      const weatherData = await weatherResponse.json();

      const current = weatherData.current;
      const daily = weatherData.daily;

      // Map weather codes to descriptions
      const getWeatherDescription = (code: number) => {
        const weatherCodes: { [key: number]: { condition: string; description: string } } = {
          0: { condition: 'Clear', description: 'Clear sky' },
          1: { condition: 'Mostly Clear', description: 'Mostly clear' },
          2: { condition: 'Partly Cloudy', description: 'Partly cloudy' },
          3: { condition: 'Overcast', description: 'Overcast' },
          45: { condition: 'Foggy', description: 'Foggy' },
          48: { condition: 'Foggy', description: 'Depositing rime fog' },
          51: { condition: 'Light Drizzle', description: 'Light drizzle' },
          53: { condition: 'Moderate Drizzle', description: 'Moderate drizzle' },
          55: { condition: 'Dense Drizzle', description: 'Dense drizzle' },
          61: { condition: 'Slight Rain', description: 'Slight rain' },
          63: { condition: 'Moderate Rain', description: 'Moderate rain' },
          65: { condition: 'Heavy Rain', description: 'Heavy rain' },
          71: { condition: 'Slight Snow', description: 'Slight snow' },
          73: { condition: 'Moderate Snow', description: 'Moderate snow' },
          75: { condition: 'Heavy Snow', description: 'Heavy snow' },
          77: { condition: 'Snow Grains', description: 'Snow grains' },
          80: { condition: 'Slight Rain Showers', description: 'Slight rain showers' },
          81: { condition: 'Moderate Rain Showers', description: 'Moderate rain showers' },
          82: { condition: 'Violent Rain Showers', description: 'Violent rain showers' },
          85: { condition: 'Slight Snow Showers', description: 'Slight snow showers' },
          86: { condition: 'Heavy Snow Showers', description: 'Heavy snow showers' },
          95: { condition: 'Thunderstorm', description: 'Thunderstorm' },
          96: { condition: 'Thunderstorm with Hail', description: 'Thunderstorm with slight hail' },
          99: { condition: 'Thunderstorm with Hail', description: 'Thunderstorm with heavy hail' },
        };
        return weatherCodes[code] || { condition: 'Unknown', description: 'Unknown' };
      };

      const weatherDesc = getWeatherDescription(current.weather_code);

      setWeather({
        city: name,
        country: country || 'Unknown',
        temperature: Math.round(current.temperature_2m),
        feelsLike: Math.round(current.apparent_temperature),
        condition: weatherDesc.condition,
        description: weatherDesc.description,
        humidity: current.relative_humidity_2m,
        windSpeed: Math.round(current.wind_speed_10m * 10) / 10,
        pressure: current.pressure_msl,
        visibility: current.visibility / 1000,
        uvIndex: 0,
        icon: current.weather_code,
      });

      // Process forecast
      const forecastData = daily.time.slice(1, 6).map((date: string, idx: number) => {
        const weatherDesc = getWeatherDescription(daily.weather_code[idx + 1]);
        return {
          date,
          maxTemp: Math.round(daily.temperature_2m_max[idx + 1]),
          minTemp: Math.round(daily.temperature_2m_min[idx + 1]),
          condition: weatherDesc.condition,
          humidity: daily.relative_humidity_2m_max[idx + 1],
          windSpeed: Math.round(daily.windspeed_10m_max[idx + 1] * 10) / 10,
          icon: daily.weather_code[idx + 1],
        };
      });

      setForecast(forecastData);
    } catch (err) {
      console.error('Error fetching weather:', err);
      setError('Failed to fetch weather data. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Fetch weather on component mount
  useEffect(() => {
    fetchWeather(city);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim()) {
      setCity(input.trim());
      fetchWeather(input.trim());
      setInput('');
    }
  };

  const getWeatherIcon = (code: number) => {
    if (code === 0 || code === 1) return <Sun className="w-24 h-24 text-yellow-300" />;
    if (code === 2 || code === 3) return <Cloud className="w-24 h-24 text-gray-300" />;
    if (code >= 45 && code <= 48) return <Cloud className="w-24 h-24 text-gray-400" />;
    if ((code >= 51 && code <= 65) || (code >= 80 && code <= 82))
      return <CloudRain className="w-24 h-24 text-blue-400" />;
    return <Cloud className="w-24 h-24 text-gray-300" />;
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-slate-900 p-4 md:p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">Weather Dashboard</h1>
        <p className="text-blue-200">Real-time weather information from Open-Meteo</p>
      </div>

      {/* Search Bar */}
      <div className="mb-8">
        <form onSubmit={handleSearch} className="mb-4">
          <div className="relative">
            <input
              type="text"
              placeholder="Search for a city..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="w-full px-4 py-3 pl-12 bg-white/10 border border-white/20 rounded-lg text-white placeholder-blue-200 focus:outline-none focus:border-white/50 focus:ring-2 focus:ring-blue-400/30 transition-all backdrop-blur-md"
            />
            <button
              type="submit"
              disabled={loading}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 px-4 py-1 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 disabled:opacity-50 text-white font-semibold rounded transition-all"
            >
              {loading ? 'Loading...' : 'Search'}
            </button>
          </div>
        </form>

        {/* Popular Cities */}
        <div className="flex flex-wrap gap-2">
          <span className="text-blue-200 text-sm mr-2">Popular:</span>
          {['London', 'New York', 'Tokyo', 'Paris', 'Sydney', 'Dubai'].map((c) => (
            <button
              key={c}
              onClick={() => {
                setCity(c);
                fetchWeather(c);
              }}
              disabled={loading}
              className="px-3 py-1 text-sm bg-white/10 hover:bg-white/20 border border-white/20 hover:border-white/40 text-blue-100 rounded-full transition-all disabled:opacity-50"
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="mb-6 p-4 bg-red-500/20 border border-red-500/50 rounded-lg text-red-200">
          {error}
        </div>
      )}

      {/* Loading State */}
      {loading && (
        <div className="flex justify-center items-center min-h-96">
          <div className="animate-spin">
            <Cloud className="w-16 h-16 text-blue-300" />
          </div>
        </div>
      )}

      {/* Weather Content */}
      {weather && !loading && (
        <>
          {/* Current Weather */}
          <div className="bg-gradient-to-br from-white/20 to-white/10 backdrop-blur-xl rounded-3xl border border-white/30 p-8 mb-8 shadow-2xl">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div className="flex flex-col items-center md:items-start">
                <div className="mb-6">{getWeatherIcon(Number(weather.icon))}</div>
                <h2 className="text-4xl md:text-5xl font-bold text-white mb-2">
                  {weather.city}, {weather.country}
                </h2>
                <p className="text-xl text-blue-100">{weather.condition}</p>
                <p className="text-sm text-blue-200 mt-2">{weather.description}</p>
              </div>
              <div className="text-center md:text-right">
                <div className="text-7xl md:text-8xl font-bold text-white mb-4">
                  {weather.temperature}°
                </div>
                <div className="space-y-2 text-blue-100">
                  <p>Feels like: <span className="font-semibold text-white">{weather.feelsLike}°C</span></p>
                </div>
              </div>
            </div>
          </div>

          {/* Weather Details Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {[
              { icon: <Droplets className="w-8 h-8 text-blue-400" />, label: 'Humidity', value: `${weather.humidity}%` },
              { icon: <Wind className="w-8 h-8 text-cyan-400" />, label: 'Wind Speed', value: `${weather.windSpeed} km/h` },
              { icon: <Eye className="w-8 h-8 text-purple-400" />, label: 'Visibility', value: `${weather.visibility.toFixed(1)} km` },
              { icon: <Gauge className="w-8 h-8 text-green-400" />, label: 'Pressure', value: `${weather.pressure} mb` },
            ].map((detail, idx) => (
              <div
                key={idx}
                className="bg-gradient-to-br from-white/15 to-white/5 backdrop-blur-lg rounded-2xl border border-white/20 p-6 hover:border-white/40 transition-all"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-blue-200 text-sm font-semibold">{detail.label}</span>
                  {detail.icon}
                </div>
                <div className="text-3xl font-bold text-white">{detail.value}</div>
              </div>
            ))}
          </div>

          {/* 5-Day Forecast */}
          <div className="mt-8">
            <h2 className="text-2xl font-bold text-white mb-4">5-Day Forecast</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
              {forecast.map((day, idx) => (
                <div
                  key={idx}
                  className="bg-gradient-to-br from-white/15 to-white/5 backdrop-blur-lg rounded-2xl border border-white/20 p-6 hover:border-white/40 hover:from-white/20 hover:to-white/10 transition-all"
                >
                  <div className="text-center">
                    <p className="text-sm text-blue-200 mb-4 font-semibold">{formatDate(day.date)}</p>
                    <div className="flex justify-center mb-4">{getWeatherIcon(Number(day.icon))}</div>
                    <p className="text-white font-semibold mb-4 text-sm">{day.condition}</p>
                    <div className="mb-4">
                      <div className="flex justify-center gap-3 items-center">
                        <div>
                          <p className="text-xs text-blue-300">Max</p>
                          <p className="text-2xl font-bold text-white">{day.maxTemp}°</p>
                        </div>
                        <div className="text-blue-300">/</div>
                        <div>
                          <p className="text-xs text-blue-300">Min</p>
                          <p className="text-2xl font-bold text-blue-200">{day.minTemp}°</p>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-2 text-xs text-blue-200">
                      <div className="flex justify-between">
                        <span>Humidity:</span>
                        <span className="font-semibold">{day.humidity}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Wind:</span>
                        <span className="font-semibold">{day.windSpeed} km/h</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}