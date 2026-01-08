import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Globe, MapPin, Users, DollarSign, MessageCircle } from "lucide-react";

export default function CountryExplorer() {
  const [searchTerm, setSearchTerm] = useState("");
  const [country, setCountry] = useState(null);
  const [searchResults, setSearchResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const searchCountry = async () => {
    if (!searchTerm.trim()) return;
    
    setLoading(true);
    setError("");
    setCountry(null);
    setSearchResults([]);

    try {
      const res = await fetch(`https://restcountries.com/v3.1/name/${encodeURIComponent(searchTerm)}`);
      
      if (!res.ok) {
        setError("Country not found. Try a different name!");
        setLoading(false);
        return;
      }

      const data = await res.json();
      
      if (data.length === 1) {
        setCountry(data[0]);
      } else {
        setSearchResults(data);
      }
    } catch (err) {
      setError("Failed to fetch country data. Please try again.");
      console.error(err);
    }
    
    setLoading(false);
  };

  const selectCountry = (selectedCountry) => {
    setCountry(selectedCountry);
    setSearchResults([]);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") searchCountry();
  };

  const formatNumber = (num) => {
    return new Intl.NumberFormat().format(num);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <motion.h2
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl sm:text-4xl font-bold text-white mb-2"
        >
          Country Explorer
        </motion.h2>
        <p className="text-slate-300 text-sm sm:text-base">
          Discover comprehensive information about countries worldwide 🌍
        </p>
      </div>

      {/* Search Bar */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="Search for a country... (e.g., Japan, Brazil, France)"
              className="w-full pl-12 pr-4 py-3 rounded-xl bg-white/90 text-gray-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-400 shadow-lg transition-all"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyDown={handleKeyPress}
            />
          </div>
          <button
            onClick={searchCountry}
            className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white px-6 py-3 rounded-xl font-semibold shadow-lg transition-all active:scale-95 flex items-center justify-center gap-2 whitespace-nowrap"
          >
            <Search className="w-5 h-5" />
            <span className="hidden sm:inline">Search</span>
          </button>
        </div>
      </motion.div>

      {/* Loading */}
      {loading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center text-white mt-8"
        >
          <div className="w-12 h-12 border-4 border-cyan-400 border-t-transparent rounded-full animate-spin mx-auto mb-3"></div>
          <p className="text-base font-medium">Loading country data...</p>
        </motion.div>
      )}

      {/* Error */}
      {error && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-red-500/20 backdrop-blur-lg border border-red-500/30 text-red-100 px-5 py-3 rounded-xl shadow-xl"
        >
          <p className="font-semibold text-center text-sm">{error}</p>
        </motion.div>
      )}

      {/* Search Results List */}
      {searchResults.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-3"
        >
          <h3 className="text-lg font-semibold text-white text-center mb-4">
            Select a country ({searchResults.length} found):
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-96 overflow-y-auto pr-2">
            {searchResults.map((result, idx) => (
              <motion.button
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                onClick={() => selectCountry(result)}
                className="bg-white/90 hover:bg-white p-4 rounded-xl shadow-lg hover:shadow-xl transition-all active:scale-95 text-left group"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={result.flags.svg}
                    alt={`${result.name.common} flag`}
                    className="w-12 h-8 object-cover rounded shadow-md"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-gray-800 group-hover:text-cyan-600 transition-colors truncate">
                      {result.name.common}
                    </h4>
                    <p className="text-sm text-gray-600 truncate">
                      {result.region} • {result.capital?.[0] || "N/A"}
                    </p>
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
        </motion.div>
      )}

      {/* Country Details */}
      <AnimatePresence>
        {country && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.5 }}
            className="bg-white/95 backdrop-blur-xl rounded-2xl p-5 sm:p-6 lg:p-8 shadow-2xl"
          >
            {/* Flag and Basic Info */}
            <div className="flex flex-col lg:flex-row gap-6 mb-6">
              <div className="lg:w-2/5">
                <motion.img
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  src={country.flags.svg}
                  alt={`${country.name.common} flag`}
                  className="w-full rounded-xl shadow-xl border-4 border-white"
                />
                {country.coatOfArms?.svg && (
                  <motion.img
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    src={country.coatOfArms.svg}
                    alt="Coat of arms"
                    className="w-24 h-24 mx-auto mt-4 object-contain"
                  />
                )}
              </div>

              <div className="lg:w-3/5">
                <motion.h2
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 }}
                  className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-2 bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent"
                >
                  {country.name.common}
                </motion.h2>
                <motion.p
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 }}
                  className="text-base sm:text-lg text-gray-600 mb-5 italic"
                >
                  {country.name.official}
                </motion.p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="bg-gradient-to-br from-blue-50 to-cyan-50 p-4 rounded-xl shadow-sm hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <MapPin className="w-4 h-4 text-blue-600" />
                      <span className="font-semibold text-gray-700 text-sm">Capital</span>
                    </div>
                    <p className="text-lg font-bold text-gray-800">
                      {country.capital?.[0] || "N/A"}
                    </p>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    className="bg-gradient-to-br from-green-50 to-emerald-50 p-4 rounded-xl shadow-sm hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <Users className="w-4 h-4 text-green-600" />
                      <span className="font-semibold text-gray-700 text-sm">Population</span>
                    </div>
                    <p className="text-lg font-bold text-gray-800">
                      {formatNumber(country.population)}
                    </p>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7 }}
                    className="bg-gradient-to-br from-purple-50 to-pink-50 p-4 rounded-xl shadow-sm hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <Globe className="w-4 h-4 text-purple-600" />
                      <span className="font-semibold text-gray-700 text-sm">Region</span>
                    </div>
                    <p className="text-lg font-bold text-gray-800">
                      {country.region} {country.subregion && `(${country.subregion})`}
                    </p>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 }}
                    className="bg-gradient-to-br from-orange-50 to-yellow-50 p-4 rounded-xl shadow-sm hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <MapPin className="w-4 h-4 text-orange-600" />
                      <span className="font-semibold text-gray-700 text-sm">Area</span>
                    </div>
                    <p className="text-lg font-bold text-gray-800">
                      {formatNumber(country.area)} km²
                    </p>
                  </motion.div>
                </div>
              </div>
            </div>

            {/* Additional Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Languages */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9 }}
                className="bg-gradient-to-br from-indigo-50 to-purple-50 p-5 rounded-xl shadow-sm hover:shadow-md transition-all"
              >
                <div className="flex items-center gap-2 mb-3">
                  <MessageCircle className="w-5 h-5 text-indigo-600" />
                  <h3 className="text-lg font-bold text-gray-800">Languages</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {country.languages ? (
                    Object.values(country.languages).map((lang, idx) => (
                      <span
                        key={idx}
                        className="bg-indigo-100 text-indigo-700 px-3 py-1.5 rounded-full text-sm font-semibold shadow-sm"
                      >
                        {lang}
                      </span>
                    ))
                  ) : (
                    <span className="text-gray-500">N/A</span>
                  )}
                </div>
              </motion.div>

              {/* Currencies */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.0 }}
                className="bg-gradient-to-br from-green-50 to-teal-50 p-5 rounded-xl shadow-sm hover:shadow-md transition-all"
              >
                <div className="flex items-center gap-2 mb-3">
                  <DollarSign className="w-5 h-5 text-green-600" />
                  <h3 className="text-lg font-bold text-gray-800">Currencies</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {country.currencies ? (
                    Object.entries(country.currencies).map(([code, curr], idx) => (
                      <span
                        key={idx}
                        className="bg-green-100 text-green-700 px-3 py-1.5 rounded-full text-sm font-semibold shadow-sm"
                      >
                        {curr.name} ({curr.symbol || code})
                      </span>
                    ))
                  ) : (
                    <span className="text-gray-500">N/A</span>
                  )}
                </div>
              </motion.div>

              {/* Timezones */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.1 }}
                className="bg-gradient-to-br from-amber-50 to-orange-50 p-5 rounded-xl shadow-sm hover:shadow-md transition-all"
              >
                <h3 className="text-lg font-bold text-gray-800 mb-3">⏰ Timezones</h3>
                <div className="flex flex-wrap gap-2">
                  {country.timezones.slice(0, 5).map((tz, idx) => (
                    <span
                      key={idx}
                      className="bg-amber-100 text-amber-700 px-3 py-1.5 rounded-full text-sm font-medium shadow-sm"
                    >
                      {tz}
                    </span>
                  ))}
                  {country.timezones.length > 5 && (
                    <span className="text-gray-500 text-sm self-center">+{country.timezones.length - 5} more</span>
                  )}
                </div>
              </motion.div>

              {/* Borders */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2 }}
                className="bg-gradient-to-br from-slate-50 to-gray-50 p-5 rounded-xl shadow-sm hover:shadow-md transition-all"
              >
                <h3 className="text-lg font-bold text-gray-800 mb-3">🗺️ Borders</h3>
                <div className="flex flex-wrap gap-2">
                  {country.borders ? (
                    country.borders.map((border, idx) => (
                      <span
                        key={idx}
                        className="bg-slate-100 text-slate-700 px-3 py-1.5 rounded-full text-sm font-medium shadow-sm"
                      >
                        {border}
                      </span>
                    ))
                  ) : (
                    <span className="text-gray-500">No land borders</span>
                  )}
                </div>
              </motion.div>
            </div>

            {/* Map Link */}
            {country.maps?.googleMaps && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.3 }}
                className="mt-6 text-center"
              >
                <a
                  href={country.maps.googleMaps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white px-6 py-3 rounded-xl font-semibold transition-all shadow-lg hover:shadow-xl active:scale-95"
                >
                  🗺️ View on Google Maps
                </a>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}