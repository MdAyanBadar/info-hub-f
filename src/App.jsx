import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Cloud, DollarSign, MessageSquare, ChefHat, Globe, Film, Sparkles } from "lucide-react";
import WeatherModule from "./components/WeatherModule";
import CurrencyConverter from "./components/CurrencyConverter";
import QuoteGenerator from "./components/QuoteGenerator";
import RecipeFinder from "./components/RecipeFinder";
import CountryExplorer from "./components/Country";
import MovieSearch from "./components/Movie";

export default function App() {
  const [activeTab, setActiveTab] = useState("Weather");

  const tabs = [
    { id: "Weather", label: "Weather", icon: Cloud, gradient: "from-sky-400 via-blue-500 to-indigo-600" },
    { id: "Currency", label: "Currency", icon: DollarSign, gradient: "from-green-400 via-emerald-500 to-teal-600" },
    { id: "Quote", label: "Quotes", icon: MessageSquare, gradient: "from-pink-400 via-rose-500 to-purple-600" },
    { id: "Recipe", label: "Recipes", icon: ChefHat, gradient: "from-orange-400 via-amber-500 to-yellow-600" },
    { id: "Country", label: "Countries", icon: Globe, gradient: "from-cyan-400 via-teal-500 to-blue-600" },
    { id: "Movie", label: "Movies", icon: Film, gradient: "from-violet-400 via-purple-500 to-fuchsia-600" }
  ];

  const renderModule = () => {
    switch (activeTab) {
      case "Weather": return <WeatherModule />;
      case "Currency": return <CurrencyConverter />;
      case "Quote": return <QuoteGenerator />;
      case "Recipe": return <RecipeFinder />;
      case "Country": return <CountryExplorer />;
      case "Movie": return <MovieSearch />;
      default: return null;
    }
  };

  const activeTabData = tabs.find(tab => tab.id === activeTab);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white font-sans relative overflow-hidden">
      
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
            opacity: [0.03, 0.06, 0.03]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute -top-1/2 -left-1/2 w-full h-full bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            rotate: [90, 0, 90],
            opacity: [0.03, 0.06, 0.03]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute -bottom-1/2 -right-1/2 w-full h-full bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-full blur-3xl"
        />
      </div>

      {/* Header */}
      <motion.header 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="pt-8 pb-6 text-center relative z-10"
      >
        <div className="flex items-center justify-center gap-3 mb-3">
          <motion.div
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="bg-gradient-to-br from-cyan-400 to-blue-500 p-3 rounded-2xl shadow-lg"
          >
            <Sparkles className="w-8 h-8 text-white" />
          </motion.div>
          <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
            InfoHub
          </h1>
        </div>
        <p className="text-slate-300 text-lg font-medium">
          Your intelligent global information assistant
        </p>
      </motion.header>

      {/* Navigation Tabs */}
      <motion.nav
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="sticky top-4 z-50 flex justify-center px-4 mb-8"
      >
        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-2xl border border-white/20 shadow-2xl px-3 py-3 rounded-3xl">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            const Icon = tab.icon;
            
            return (
              <motion.button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="relative"
              >
                {isActive && (
                  <motion.div
                    layoutId="activeTabBg"
                    className={`absolute inset-0 bg-gradient-to-r ${tab.gradient} rounded-2xl shadow-lg`}
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                <div className={`relative z-10 flex items-center gap-2 px-4 py-2.5 rounded-2xl transition-colors ${
                  isActive ? "text-white" : "text-slate-300 hover:text-white"
                }`}>
                  <Icon className="w-4 h-4" />
                  <span className="hidden sm:inline text-sm font-semibold">{tab.label}</span>
                </div>
              </motion.button>
            );
          })}
        </div>
      </motion.nav>

      {/* Main Content Area */}
      <main className="flex justify-center items-start px-4 pb-12 relative z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            transition={{ duration: 0.4, ease: [0.25, 1, 0.5, 1] }}
            className="w-full max-w-4xl"
          >
            <div className="relative">
              {/* Gradient background */}
              <motion.div
                key={activeTab + "-gradient"}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6 }}
                className={`absolute inset-0 bg-gradient-to-br ${activeTabData?.gradient} rounded-3xl blur-xl opacity-20`}
              />
              
              {/* Content card */}
              <div className="relative bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-6 sm:p-8 lg:p-10 overflow-hidden">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  {renderModule()}
                </motion.div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="py-8 text-center text-slate-400 text-sm relative z-10"
      >
        <div className="flex items-center justify-center gap-2">
          <span>© {new Date().getFullYear()}</span>
          <span className="font-semibold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
            InfoHub
          </span>
          <span>•</span>
          <span>Built with ❤️ by <span className="font-semibold text-white">Ayan</span></span>
        </div>
      </motion.footer>
    </div>
  );
}