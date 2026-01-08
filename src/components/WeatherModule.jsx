import { useState, useEffect } from "react";
import axios from "axios";
import {
  WiDaySunny,
  WiDayCloudy,
  WiCloud,
  WiFog,
  WiRain,
  WiShowers,
  WiThunderstorm,
  WiSnow,
  WiNightAltThunderstorm,
} from "react-icons/wi";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Wind, Navigation, MapPin, Calendar } from "lucide-react";

// 🎨 Weather mappings with enhanced styling
const weatherStyles = {
  0:  { icon: <WiDaySunny className="text-yellow-300" />, label: "Clear sky", gradient: "from-yellow-400 via-orange-400 to-red-400", iconBg: "from-yellow-200 to-orange-300" },
  1:  { icon: <WiDayCloudy className="text-yellow-200" />, label: "Mainly clear", gradient: "from-blue-400 via-sky-400 to-cyan-400", iconBg: "from-blue-200 to-sky-300" },
  2:  { icon: <WiDayCloudy className="text-gray-300" />, label: "Partly cloudy", gradient: "from-slate-400 via-gray-400 to-blue-400", iconBg: "from-slate-200 to-blue-200" },
  3:  { icon: <WiCloud className="text-gray-400" />, label: "Overcast", gradient: "from-gray-500 via-slate-500 to-gray-600", iconBg: "from-gray-300 to-slate-400" },
  45: { icon: <WiFog className="text-gray-300" />, label: "Fog", gradient: "from-gray-400 via-slate-400 to-gray-500", iconBg: "from-gray-200 to-slate-300" },
  61: { icon: <WiRain className="text-blue-400" />, label: "Slight rain", gradient: "from-blue-500 via-cyan-500 to-sky-500", iconBg: "from-blue-300 to-cyan-400" },
  63: { icon: <WiRain className="text-blue-500" />, label: "Moderate rain", gradient: "from-blue-600 via-indigo-600 to-blue-700", iconBg: "from-blue-400 to-indigo-500" },
  65: { icon: <WiRain className="text-blue-600" />, label: "Heavy rain", gradient: "from-slate-700 via-blue-800 to-indigo-900", iconBg: "from-slate-500 to-blue-600" },
  71: { icon: <WiSnow className="text-blue-200" />, label: "Snowfall", gradient: "from-blue-200 via-cyan-300 to-sky-200", iconBg: "from-blue-100 to-cyan-200" },
  95: { icon: <WiThunderstorm className="text-yellow-200" />, label: "Thunderstorm", gradient: "from-purple-700 via-indigo-700 to-slate-800", iconBg: "from-purple-500 to-indigo-600" },
  99: { icon: <WiNightAltThunderstorm className="text-yellow-100" />, label: "Heavy storm", gradient: "from-indigo-900 via-purple-900 to-slate-900", iconBg: "from-indigo-700 to-purple-800" },
};

const getWeatherStyle = (code) =>
  weatherStyles[code] || { 
    icon: <WiDaySunny />, 
    label: "Unknown", 
    gradient: "from-sky-400 via-blue-500 to-indigo-600", 
    iconBg: "from-sky-300 to-blue-400" 
  };

export default function WeatherModule({ onWeatherChange }) {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchWeather = async () => {
    if (!city.trim()) return;
    setLoading(true);
    setError("");
    setWeather(null);

    try {
      // Get coordinates from Open-Meteo geocoding API
      const geo = await axios.get(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}`
      );
      if (!geo.data.results || geo.data.results.length === 0) {
        setError("City not found. Please try again.");
        setLoading(false);
        return;
      }

      const { latitude, longitude, name, country } = geo.data.results[0];

      // Get weather data
      const weatherRes = await axios.get(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`
      );

      const data = weatherRes.data.current_weather;
      setWeather({
        name,
        country,
        temperature: data.temperature,
        windspeed: data.windspeed,
        winddirection: data.winddirection,
        time: data.time,
        weathercode: data.weathercode,
      });
    } catch (err) {
      const msg = err.response?.data?.error || err.message || "Failed to fetch weather data.";
      setError(msg);
    }

    setLoading(false);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") fetchWeather();
  };

  const weatherStyle = weather ? getWeatherStyle(weather.weathercode) : getWeatherStyle(0);

  useEffect(() => {
    if (weather && onWeatherChange) {
      onWeatherChange(weatherStyle.gradient);
    }
  }, [weather]);

  return (
    <div className="w-full text-white">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-8"
      >
        <div className="inline-flex items-center justify-center gap-3 mb-3">
          <div className={`bg-gradient-to-br ${weatherStyle.iconBg} p-3 rounded-2xl shadow-lg`}>
            <WiDaySunny className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold">Weather Now</h1>
        </div>
        <p className="text-white/80 text-sm sm:text-base">Get real-time weather information</p>
      </motion.div>

      {/* Search Bar */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="mb-8"
      >
        <div className="relative">
          <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input
            type="text"
            placeholder="Enter city name... (e.g., London, Tokyo, Paris)"
            className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white text-gray-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-white/50 shadow-lg transition-all"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            onKeyDown={handleKeyPress}
          />
        </div>
        <button
          onClick={fetchWeather}
          disabled={loading}
          className="w-full mt-3 bg-white/20 hover:bg-white/30 backdrop-blur-md text-white px-6 py-4 rounded-2xl font-semibold shadow-lg transition-all active:scale-95 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed border border-white/30"
        >
          <Search className="w-5 h-5" />
          {loading ? "Searching..." : "Search Weather"}
        </button>
      </motion.div>

      {/* Loading */}
      <AnimatePresence>
        {loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="text-center py-12"
          >
            <div className="w-16 h-16 border-4 border-white/30 border-t-white rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-lg font-medium text-white/90">Fetching weather data...</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Error */}
      <AnimatePresence>
        {error && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="bg-red-500/20 backdrop-blur-lg border border-red-500/30 text-red-100 px-6 py-4 rounded-2xl shadow-xl"
          >
            <p className="font-semibold text-center">{error}</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Weather Info */}
      <AnimatePresence mode="wait">
        {weather && (
          <motion.div
            key={weather.name}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            {/* Main Weather Card */}
            <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-6 sm:p-8 border border-white/20 shadow-2xl">
              {/* Location */}
              <div className="text-center mb-6">
                <div className="flex items-center justify-center gap-2 text-white/80 mb-2">
                  <MapPin className="w-5 h-5" />
                  <span className="text-lg font-medium">{weather.country}</span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-bold">{weather.name}</h2>
              </div>

              {/* Weather Icon & Temp */}
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="text-center mb-8"
              >
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                  className="inline-block"
                >
                  <div className={`bg-gradient-to-br ${weatherStyle.iconBg} p-6 rounded-full shadow-xl mb-4 inline-block`}>
                    <span className="text-8xl">{weatherStyle.icon}</span>
                  </div>
                </motion.div>
                <p className="text-xl font-medium text-white/90 mb-3">{weatherStyle.label}</p>
                <div className="text-6xl sm:text-7xl font-bold mb-2">{weather.temperature}°C</div>
                <p className="text-white/70 text-lg">Feels like {Math.round(weather.temperature - 2)}°C</p>
              </motion.div>

              {/* Weather Details Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 }}
                  className="bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/20 hover:bg-white/15 transition-all"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div className="bg-white/20 p-2 rounded-xl">
                      <Wind className="w-6 h-6 text-white" />
                    </div>
                    <span className="text-white/70 font-medium">Wind Speed</span>
                  </div>
                  <p className="text-3xl font-bold">{weather.windspeed} <span className="text-xl text-white/70">km/h</span></p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 }}
                  className="bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/20 hover:bg-white/15 transition-all"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div className="bg-white/20 p-2 rounded-xl">
                      <Navigation className="w-6 h-6 text-white" />
                    </div>
                    <span className="text-white/70 font-medium">Wind Direction</span>
                  </div>
                  <p className="text-3xl font-bold">{weather.winddirection}<span className="text-xl text-white/70">°</span></p>
                </motion.div>
              </div>

              {/* Last Updated */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="mt-6 text-center"
              >
                <div className="inline-flex items-center gap-2 text-white/60 text-sm bg-white/5 px-4 py-2 rounded-full border border-white/10">
                  <Calendar className="w-4 h-4" />
                  <span>Updated: {new Date(weather.time).toLocaleString()}</span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}