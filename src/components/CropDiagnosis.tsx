import React, { useState, useRef } from 'react';
import { Camera, RefreshCw, ChevronLeft, Loader2 } from 'lucide-react';
import { diagnoseCrop } from '../lib/gemini';
import { TRANSLATIONS, Language } from '../constants';
import ReactMarkdown from 'react-markdown';
import { motion, AnimatePresence } from 'framer-motion';

interface Props {
  language: Language;
  onBack: () => void;
}

export default function CropDiagnosis({ language, onBack }: Props) {
  const [image, setImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const t = TRANSLATIONS[language];

  const startCamera = async () => {
    try {
      const s = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
      setStream(s);
      if (videoRef.current) {
        videoRef.current.srcObject = s;
      }
    } catch (err) {
      console.error("Error accessing camera:", err);
    }
  };

  const capturePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const context = canvasRef.current.getContext('2d');
      if (context) {
        canvasRef.current.width = videoRef.current.videoWidth;
        canvasRef.current.height = videoRef.current.videoHeight;
        context.drawImage(videoRef.current, 0, 0);
        const dataUrl = canvasRef.current.toDataURL('image/jpeg');
        setImage(dataUrl);
        stopCamera();
        handleDiagnose(dataUrl);
      }
    }
  };

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
    }
  };

  const handleDiagnose = async (img: string) => {
    setLoading(true);
    try {
      const diagnosis = await diagnoseCrop(img, language);
      setResult(diagnosis);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setImage(null);
    setResult(null);
    startCamera();
  };

  React.useEffect(() => {
    startCamera();
    return () => stopCamera();
  }, []);

  return (
    <div className="flex flex-col h-full max-w-2xl mx-auto">
      <div className="flex items-center gap-4 mb-6">
        <button onClick={onBack} className="p-2 hover:bg-earth-200 rounded-full transition-colors">
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h2 className="text-3xl font-bold">{t.diagnose}</h2>
      </div>

      <div className="flex-1 overflow-y-auto pb-20">
        <AnimatePresence mode="wait">
          {!image ? (
            <motion.div 
              key="camera"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="relative aspect-[3/4] bg-black rounded-[32px] overflow-hidden shadow-xl"
            >
              <video 
                ref={videoRef} 
                autoPlay 
                playsInline 
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-8 left-0 right-0 flex justify-center">
                <button 
                  onClick={capturePhoto}
                  className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-lg active:scale-90 transition-transform"
                >
                  <div className="w-16 h-16 border-4 border-leaf-600 rounded-full" />
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div 
              key="result"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <div className="relative aspect-[3/4] rounded-[32px] overflow-hidden shadow-md">
                <img src={image} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                {loading && (
                  <div className="absolute inset-0 bg-black/40 backdrop-blur-sm flex flex-col items-center justify-center text-white p-6 text-center">
                    <Loader2 className="w-12 h-12 animate-spin mb-4" />
                    <p className="text-xl font-medium">{t.analyzing}</p>
                  </div>
                )}
              </div>

              {result && (
                <div className="card-organic">
                  <h3 className="text-2xl font-bold mb-4 text-leaf-700">{t.results}</h3>
                  <div className="prose prose-earth max-w-none">
                    <ReactMarkdown>{result}</ReactMarkdown>
                  </div>
                  <button 
                    onClick={reset}
                    className="btn-organic w-full mt-8 flex items-center justify-center gap-2"
                  >
                    <RefreshCw className="w-5 h-5" />
                    {t.takePhoto}
                  </button>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <canvas ref={canvasRef} className="hidden" />
    </div>
  );
}
