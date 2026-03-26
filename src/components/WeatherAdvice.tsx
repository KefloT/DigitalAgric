import React, { useState, useEffect } from 'react';
import { CloudRain, ChevronLeft, Loader2, MapPin } from 'lucide-react';
import { getPlantingAdvice } from '../lib/gemini';
import { TRANSLATIONS, Language } from '../constants';
import ReactMarkdown from 'react-markdown';
import { motion } from 'framer-motion';

interface Props {
  language: Language;
  onBack: () => void;
}

export default function WeatherAdvice({ language, onBack }: Props) {
  const [loading, setLoading] = useState(true);
  const [advice, setAdvice] = useState<string | null>(null);
  const [location, setLocation] = useState<string>('East Africa');
  const t = TRANSLATIONS[language];

  useEffect(() => {
    const fetchAdvice = async () => {
      setLoading(true);
      try {
        // Try to get real location
        if (navigator.geolocation) {
          navigator.geolocation.getCurrentPosition(
            async (pos) => {
              const loc = `${pos.coords.latitude}, ${pos.coords.longitude}`;
              setLocation(loc);
              const res = await getPlantingAdvice(loc, language);
              setAdvice(res);
              setLoading(false);
            },
            async () => {
              const res = await getPlantingAdvice('East Africa', language);
              setAdvice(res);
              setLoading(false);
            }
          );
        } else {
          const res = await getPlantingAdvice('East Africa', language);
          setAdvice(res);
          setLoading(false);
        }
      } catch (err) {
        console.error(err);
        setLoading(false);
      }
    };

    fetchAdvice();
  }, [language]);

  return (
    <div className="flex flex-col h-full max-w-2xl mx-auto">
      <div className="flex items-center gap-4 mb-6">
        <button onClick={onBack} className="p-2 hover:bg-earth-200 rounded-full transition-colors">
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h2 className="text-3xl font-bold">{t.weather}</h2>
      </div>

      <div className="flex-1 overflow-y-auto pb-20">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 text-earth-500">
            <Loader2 className="w-12 h-12 animate-spin mb-4" />
            <p className="text-lg">{t.location}</p>
          </div>
        ) : (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <div className="card-organic bg-leaf-50 border-leaf-200 flex items-center gap-4">
              <div className="w-12 h-12 bg-leaf-100 rounded-full flex items-center justify-center text-leaf-600">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm text-leaf-600 font-medium uppercase tracking-wider">Region</p>
                <p className="text-lg font-bold text-leaf-900">{location === 'East Africa' ? 'General East Africa' : 'Localized'}</p>
              </div>
            </div>

            <div className="card-organic">
              <div className="flex items-center gap-3 mb-6">
                <CloudRain className="w-8 h-8 text-leaf-600" />
                <h3 className="text-2xl font-bold text-leaf-700">Seasonal Advice</h3>
              </div>
              <div className="prose prose-earth max-w-none">
                <ReactMarkdown>{advice || ''}</ReactMarkdown>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
