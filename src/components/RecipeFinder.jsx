import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, ChefHat, ArrowLeft, Youtube } from "lucide-react";

export default function RecipeFinder() {
  const [searchTerm, setSearchTerm] = useState("");
  const [recipes, setRecipes] = useState([]);
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [searchType, setSearchType] = useState("name");

  const searchRecipes = async () => {
    if (!searchTerm.trim()) return;
    
    setLoading(true);
    setError("");
    setRecipes([]);
    setSelectedRecipe(null);

    try {
      let url = "";
      if (searchType === "name") {
        url = `https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(searchTerm)}`;
      } else if (searchType === "ingredient") {
        url = `https://www.themealdb.com/api/json/v1/1/filter.php?i=${encodeURIComponent(searchTerm)}`;
      } else if (searchType === "category") {
        url = `https://www.themealdb.com/api/json/v1/1/filter.php?c=${encodeURIComponent(searchTerm)}`;
      }

      const res = await fetch(url);
      const data = await res.json();
      
      if (data.meals) {
        setRecipes(data.meals);
      } else {
        setError("No recipes found. Try a different search!");
      }
    } catch (err) {
      setError("Failed to fetch recipes. Please try again.");
      console.error(err);
    }
    
    setLoading(false);
  };

  const fetchRecipeDetails = async (id) => {
    setLoading(true);
    try {
      const res = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`);
      const data = await res.json();
      if (data.meals) {
        setSelectedRecipe(data.meals[0]);
      }
    } catch (err) {
      setError("Failed to load recipe details.");
      console.error(err);
    }
    setLoading(false);
  };

  const getIngredients = (meal) => {
    const ingredients = [];
    for (let i = 1; i <= 20; i++) {
      const ingredient = meal[`strIngredient${i}`];
      const measure = meal[`strMeasure${i}`];
      if (ingredient && ingredient.trim()) {
        ingredients.push(`${measure} ${ingredient}`);
      }
    }
    return ingredients;
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") searchRecipes();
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
          Recipe Finder
        </motion.h2>
        <p className="text-slate-300 text-sm sm:text-base">
          Discover delicious recipes from around the world 🍳
        </p>
      </div>

      {/* Search Controls */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="space-y-3"
      >
        <div className="flex gap-2 justify-center flex-wrap">
          <button
            onClick={() => setSearchType("name")}
            className={`px-4 py-2 rounded-lg font-medium transition-all text-sm ${
              searchType === "name" 
                ? "bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-lg" 
                : "bg-white/20 text-white hover:bg-white/30"
            }`}
          >
            By Name
          </button>
          <button
            onClick={() => setSearchType("ingredient")}
            className={`px-4 py-2 rounded-lg font-medium transition-all text-sm ${
              searchType === "ingredient" 
                ? "bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-lg" 
                : "bg-white/20 text-white hover:bg-white/30"
            }`}
          >
            By Ingredient
          </button>
          <button
            onClick={() => setSearchType("category")}
            className={`px-4 py-2 rounded-lg font-medium transition-all text-sm ${
              searchType === "category" 
                ? "bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-lg" 
                : "bg-white/20 text-white hover:bg-white/30"
            }`}
          >
            By Category
          </button>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            placeholder={`Search by ${searchType}... (e.g., ${
              searchType === "name" ? "Pasta" : searchType === "ingredient" ? "Chicken" : "Dessert"
            })`}
            className="flex-1 px-4 py-3 rounded-xl bg-white/90 text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-400 shadow-lg"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onKeyDown={handleKeyPress}
          />
          <button
            onClick={searchRecipes}
            className="bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white px-6 py-3 rounded-xl font-semibold shadow-lg transition-all active:scale-95 flex items-center justify-center gap-2 whitespace-nowrap"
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
          <div className="w-12 h-12 border-4 border-orange-400 border-t-transparent rounded-full animate-spin mx-auto mb-3"></div>
          <p className="text-base font-medium">Loading recipes...</p>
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

      {/* Recipe Grid */}
      {!selectedRecipe && recipes.length > 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {recipes.map((recipe, idx) => (
            <motion.div
              key={recipe.idMeal}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => fetchRecipeDetails(recipe.idMeal)}
              className="bg-white/90 rounded-xl overflow-hidden cursor-pointer shadow-lg hover:shadow-xl transition-all group"
            >
              <div className="relative overflow-hidden">
                <img
                  src={recipe.strMealThumb}
                  alt={recipe.strMeal}
                  className="w-full h-40 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <div className="p-4">
                <h3 className="text-base font-bold text-gray-800 mb-2 line-clamp-1 group-hover:text-orange-600 transition-colors">
                  {recipe.strMeal}
                </h3>
                {recipe.strCategory && (
                  <span className="inline-block bg-orange-100 text-orange-700 text-xs px-2 py-1 rounded-full font-medium">
                    {recipe.strCategory}
                  </span>
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>
      )}

      {/* Recipe Details */}
      <AnimatePresence>
        {selectedRecipe && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.5 }}
            className="bg-white/95 backdrop-blur-xl rounded-2xl p-5 sm:p-6 lg:p-8 shadow-2xl text-gray-800"
          >
            <button
              onClick={() => setSelectedRecipe(null)}
              className="mb-4 text-orange-600 hover:text-orange-700 font-semibold flex items-center gap-2 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Results
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
              <div>
                <motion.img
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  src={selectedRecipe.strMealThumb}
                  alt={selectedRecipe.strMeal}
                  className="w-full rounded-xl shadow-xl"
                />
              </div>

              <div>
                <motion.h2
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 }}
                  className="text-2xl sm:text-3xl font-bold mb-3 bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent"
                >
                  {selectedRecipe.strMeal}
                </motion.h2>
                
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 }}
                  className="flex gap-2 mb-5 flex-wrap"
                >
                  <span className="bg-orange-100 text-orange-700 px-3 py-1.5 rounded-full text-sm font-semibold shadow-sm">
                    {selectedRecipe.strCategory}
                  </span>
                  <span className="bg-blue-100 text-blue-700 px-3 py-1.5 rounded-full text-sm font-semibold shadow-sm">
                    {selectedRecipe.strArea}
                  </span>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="bg-gradient-to-br from-orange-50 to-amber-50 p-5 rounded-xl shadow-sm"
                >
                  <h3 className="text-lg font-bold mb-3 flex items-center gap-2">
                    <ChefHat className="w-5 h-5 text-orange-600" />
                    Ingredients
                  </h3>
                  <ul className="space-y-1.5">
                    {getIngredients(selectedRecipe).map((ing, idx) => (
                      <li key={idx} className="text-gray-700 text-sm flex items-start">
                        <span className="text-orange-500 mr-2">•</span>
                        <span>{ing}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>

                {selectedRecipe.strYoutube && (
                  <motion.a
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    href={selectedRecipe.strYoutube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-gradient-to-r from-red-600 to-red-500 hover:from-red-700 hover:to-red-600 text-white px-5 py-2.5 rounded-xl font-semibold transition-all shadow-lg hover:shadow-xl active:scale-95 mt-4"
                  >
                    <Youtube className="w-5 h-5" />
                    Watch Video
                  </motion.a>
                )}
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="bg-gradient-to-br from-slate-50 to-gray-50 p-5 rounded-xl shadow-sm"
            >
              <h3 className="text-xl font-bold mb-4">👨‍🍳 Instructions</h3>
              <div className="text-gray-700 leading-relaxed space-y-3 text-sm sm:text-base">
                {selectedRecipe.strInstructions.split('\n').filter(line => line.trim()).map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}