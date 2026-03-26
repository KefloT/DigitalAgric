import React, { useState } from 'react';
import { Sprout, Camera, CloudRain, LayoutGrid, Globe } from 'lucide-react';
import { TRANSLATIONS, LANGUAGES, Language } from './constants';
import CropDiagnosis from './components/CropDiagnosis';
import WeatherAdvice from './components/WeatherAdvice';
import { motion, AnimatePresence } from 'framer-motion';

type View = 'home' | 'diagnose' | 'weather' | 'farm';

export default function App() {
  const [view, setView] = useState<View>('home');
  const [language, setLanguage] = useState<Language>('English');
  const t = TRANSLATIONS[language];

  const renderView = () => {
    switch (view) {
      case 'diagnose':
        return <CropDiagnosis language={language} onBack={() => setView('home')} />;
      case 'weather':
        return <WeatherAdvice language={language} onBack={() => setView('home')} />;
      default:
        return (
          <div className="space-y-8">
            <header className="py-8 relative">
              <div className="absolute top-0 right-0">
                <span className="bg-earth-200 text-earth-600 text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded-full">
                  Prototype
                </span>
              </div>
              <div className="flex items-center gap-3 mb-2">
                <div className="w-12 h-12 bg-leaf-600 rounded-2xl flex items-center justify-center text-white shadow-lg">
                  <Sprout className="w-8 h-8" />
                </div>
                <h1 className="text-4xl font-bold tracking-tight text-earth-900">{t.welcome}</h1>
              </div>
              <p className="text-xl text-earth-600 italic">{t.tagline}</p>
            </header>

            <div className="grid grid-cols-1 gap-4">
              <button 
                onClick={() => setView('diagnose')}
                className="card-organic flex items-center gap-6 text-left hover:border-leaf-400 transition-all group"
              >
                <div className="w-16 h-16 bg-leaf-100 rounded-full flex items-center justify-center text-leaf-600 group-hover:bg-leaf-600 group-hover:text-white transition-colors">
                  <Camera className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-1">{t.diagnose}</h3>
                  <p className="text-earth-500">Identify pests and diseases instantly</p>
                </div>
              </button>

              <button 
                onClick={() => setView('weather')}
                className="card-organic flex items-center gap-6 text-left hover:border-leaf-400 transition-all group"
              >
                <div className="w-16 h-16 bg-leaf-100 rounded-full flex items-center justify-center text-leaf-600 group-hover:bg-leaf-600 group-hover:text-white transition-colors">
                  <CloudRain className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-1">{t.weather}</h3>
                  <p className="text-earth-500">Climate-smart planting schedules</p>
                </div>
              </button>

              <button 
                className="card-organic flex items-center gap-6 text-left opacity-60 cursor-not-allowed"
              >
                <div className="w-16 h-16 bg-earth-100 rounded-full flex items-center justify-center text-earth-400">
                  <LayoutGrid className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-1">{t.myFarm}</h3>
                  <p className="text-earth-400">Manage your crops and history</p>
                </div>
              </button>
            </div>

            <div className="card-organic bg-leaf-50 border-leaf-100 mt-8">
              <h4 className="font-bold text-leaf-800 mb-2">About Keflo AI</h4>
              <p className="text-sm text-leaf-700 leading-relaxed">
                Closing the "Extension Gap" for East African smallholder farmers. 
                Get instant diagnosis for crop stress and climate-smart planting schedules 
                in your local language.
              </p>
            </div>

            <div className="card-organic bg-earth-200/50 border-none">
              <div className="flex items-center gap-3 mb-4">
                <Globe className="w-5 h-5 text-earth-600" />
                <h4 className="font-bold uppercase text-xs tracking-widest text-earth-600">{t.language}</h4>
              </div>
              <div className="flex flex-wrap gap-2">
                {LANGUAGES.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => setLanguage(lang.name)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                      language === lang.name 
                        ? 'bg-leaf-600 text-white shadow-md' 
                        : 'bg-white text-earth-700 hover:bg-earth-100'
                    }`}
                  >
                    {lang.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-earth-100 p-4 md:p-8">
      <main className="max-w-xl mx-auto h-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={view}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.2 }}
          >
            {renderView()}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}

