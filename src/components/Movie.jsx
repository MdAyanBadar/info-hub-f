import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Film, Tv, Star, Calendar, Clock } from "lucide-react";

export default function MovieSearch() {
  const [searchTerm, setSearchTerm] = useState("");
  const [searchType, setSearchType] = useState("movie");
  const [results, setResults] = useState([]);
  const [selectedItem, setSelectedItem] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Note: OMDB requires an API key. Using the free tier key for demo
  // Users should get their own key from https://www.omdbapi.com/apikey.aspx
  const API_KEY = "1f468885"; // Demo key with limited requests

  const searchMovies = async () => {
    if (!searchTerm.trim()) return;
    
    setLoading(true);
    setError("");
    setResults([]);
    setSelectedItem(null);

    try {
      const res = await fetch(
        `https://www.omdbapi.com/?s=${encodeURIComponent(searchTerm)}&type=${searchType}&apikey=${API_KEY}`
      );
      const data = await res.json();
      
      if (data.Response === "True") {
        setResults(data.Search);
      } else {
        setError(data.Error || "No results found. Try a different search!");
      }
    } catch (err) {
      setError("Failed to fetch data. Please try again.");
      console.error(err);
    }
    
    setLoading(false);
  };

  const fetchDetails = async (imdbID) => {
    setLoading(true);
    try {
      const res = await fetch(
        `https://www.omdbapi.com/?i=${imdbID}&plot=full&apikey=${API_KEY}`
      );
      const data = await res.json();
      
      if (data.Response === "True") {
        setSelectedItem(data);
      }
    } catch (err) {
      setError("Failed to load details.");
      console.error(err);
    }
    setLoading(false);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") searchMovies();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="w-full max-w-6xl mx-auto rounded-3xl p-6 sm:p-8 text-white bg-gradient-to-br from-purple-500 via-pink-500 to-red-500"
    >
      <h1 className="text-4xl font-bold mb-2 drop-shadow-md flex justify-center items-center gap-2">
        <Film className="w-10 h-10" /> Movie & TV Search
      </h1>
      <p className="text-white/90 text-center mb-6 italic">Search millions of movies and TV shows 🎬</p>

      {/* Search Controls */}
      <div className="bg-white/20 backdrop-blur-md rounded-2xl p-4 mb-6">
        <div className="flex gap-2 mb-3 justify-center">
          <button
            onClick={() => setSearchType("movie")}
            className={`px-4 py-2 rounded-lg font-medium transition-all flex items-center gap-2 ${
              searchType === "movie" ? "bg-white text-purple-600" : "bg-white/30 hover:bg-white/40"
            }`}
          >
            <Film className="w-4 h-4" /> Movies
          </button>
          <button
            onClick={() => setSearchType("series")}
            className={`px-4 py-2 rounded-lg font-medium transition-all flex items-center gap-2 ${
              searchType === "series" ? "bg-white text-purple-600" : "bg-white/30 hover:bg-white/40"
            }`}
          >
            <Tv className="w-4 h-4" /> TV Series
          </button>
        </div>

        <div className="flex gap-2">
          <input
            type="text"
            placeholder={`Search for ${searchType === "movie" ? "movies" : "TV shows"}... (e.g., Inception, Breaking Bad)`}
            className="flex-1 px-4 py-3 rounded-xl bg-white/90 text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-300"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onKeyDown={handleKeyPress}
          />
          <button
            onClick={searchMovies}
            className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-xl font-medium shadow-md transition-all active:scale-95 flex items-center gap-2"
          >
            <Search className="w-5 h-5" /> Search
          </button>
        </div>
      </div>

      {/* Loading */}
      {loading && (
        <div className="text-center text-white mt-6">
          <div className="w-10 h-10 border-4 border-white border-t-transparent rounded-full animate-spin mx-auto mb-3"></div>
          Loading...
        </div>
      )}

      {/* Error */}
      {error && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-red-200 font-semibold bg-red-500/30 px-4 py-3 rounded-lg mt-4"
        >
          {error}
        </motion.p>
      )}

      {/* Results Grid */}
      {!selectedItem && results.length > 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 mt-6"
        >
          {results.map((item) => (
            <motion.div
              key={item.imdbID}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => fetchDetails(item.imdbID)}
              className="bg-white/90 rounded-xl overflow-hidden cursor-pointer shadow-lg hover:shadow-xl transition-all"
            >
              <div className="relative pb-[150%]">
                {item.Poster !== "N/A" ? (
                  <img
                    src={item.Poster}
                    alt={item.Title}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                ) : (
                  <div className="absolute inset-0 bg-gradient-to-br from-gray-300 to-gray-400 flex items-center justify-center">
                    <Film className="w-12 h-12 text-gray-500" />
                  </div>
                )}
              </div>
              <div className="p-3">
                <h3 className="text-sm font-bold text-gray-800 mb-1 line-clamp-2">{item.Title}</h3>
                <p className="text-xs text-gray-600">{item.Year}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      )}

      {/* Detailed View */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="bg-white/95 rounded-2xl p-6 mt-6 text-gray-800 shadow-xl"
          >
            <button
              onClick={() => setSelectedItem(null)}
              className="mb-4 text-purple-600 hover:text-purple-700 font-semibold"
            >
              ← Back to Results
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Poster */}
              <div>
                {selectedItem.Poster !== "N/A" ? (
                  <img
                    src={selectedItem.Poster}
                    alt={selectedItem.Title}
                    className="w-full rounded-xl shadow-md"
                  />
                ) : (
                  <div className="w-full aspect-[2/3] bg-gradient-to-br from-gray-300 to-gray-400 rounded-xl flex items-center justify-center">
                    <Film className="w-20 h-20 text-gray-500" />
                  </div>
                )}
              </div>

              {/* Details */}
              <div className="lg:col-span-2">
                <h2 className="text-3xl font-bold mb-2">{selectedItem.Title}</h2>
                <p className="text-gray-600 italic mb-4">{selectedItem.Year}</p>

                {/* Rating */}
                {selectedItem.imdbRating !== "N/A" && (
                  <div className="flex items-center gap-2 mb-4">
                    <div className="flex items-center bg-yellow-100 px-3 py-1 rounded-full">
                      <Star className="w-5 h-5 text-yellow-500 fill-yellow-500 mr-1" />
                      <span className="font-bold text-gray-800">{selectedItem.imdbRating}</span>
                      <span className="text-gray-600 text-sm ml-1">/10</span>
                    </div>
                    {selectedItem.imdbVotes !== "N/A" && (
                      <span className="text-sm text-gray-600">({selectedItem.imdbVotes} votes)</span>
                    )}
                  </div>
                )}

                {/* Info Grid */}
                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <div className="flex items-center gap-2 mb-1">
                      <Calendar className="w-4 h-4 text-blue-600" />
                      <span className="text-sm font-semibold text-gray-700">Released</span>
                    </div>
                    <p className="text-sm text-gray-800">{selectedItem.Released}</p>
                  </div>

                  <div className="bg-gray-50 p-3 rounded-lg">
                    <div className="flex items-center gap-2 mb-1">
                      <Clock className="w-4 h-4 text-green-600" />
                      <span className="text-sm font-semibold text-gray-700">Runtime</span>
                    </div>
                    <p className="text-sm text-gray-800">{selectedItem.Runtime}</p>
                  </div>
                </div>

                {/* Genre */}
                <div className="mb-4">
                  <h3 className="text-sm font-semibold text-gray-700 mb-2">Genre</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedItem.Genre.split(", ").map((genre, idx) => (
                      <span
                        key={idx}
                        className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm"
                      >
                        {genre}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Director & Cast */}
                {selectedItem.Director !== "N/A" && (
                  <div className="mb-3">
                    <h3 className="text-sm font-semibold text-gray-700">Director</h3>
                    <p className="text-gray-800">{selectedItem.Director}</p>
                  </div>
                )}

                {selectedItem.Actors !== "N/A" && (
                  <div className="mb-3">
                    <h3 className="text-sm font-semibold text-gray-700">Cast</h3>
                    <p className="text-gray-800">{selectedItem.Actors}</p>
                  </div>
                )}

                {/* Plot */}
                {selectedItem.Plot !== "N/A" && (
                  <div className="mt-4">
                    <h3 className="text-lg font-bold text-gray-800 mb-2">Plot</h3>
                    <p className="text-gray-700 leading-relaxed">{selectedItem.Plot}</p>
                  </div>
                )}

                {/* Awards */}
                {selectedItem.Awards !== "N/A" && selectedItem.Awards !== "N/A" && (
                  <div className="mt-4 bg-yellow-50 p-3 rounded-lg">
                    <h3 className="text-sm font-semibold text-gray-700 mb-1">🏆 Awards</h3>
                    <p className="text-sm text-gray-800">{selectedItem.Awards}</p>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}