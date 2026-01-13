
import React, { useEffect, useState } from 'react';
import { POI } from '../types';
import { getPOIInsight } from '../services/geminiService';

interface POIDetailsProps {
  poi: POI | null;
  onClose: () => void;
}

export const POIDetails: React.FC<POIDetailsProps> = ({ poi, onClose }) => {
  const [aiText, setAiText] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [showQR, setShowQR] = useState(false);

  useEffect(() => {
    if (poi) {
      setLoading(true);
      setShowQR(false);
      getPOIInsight(poi.name).then(text => {
        setAiText(text || "Carregando detalhes exclusivos...");
        setLoading(false);
      });
    }
  }, [poi]);

  if (!poi) return null;

  const handleShare = () => {
    const text = `Explora o local ${poi.name} em Viana através deste roteiro interativo!`;
    const url = window.location.href;
    if (navigator.share) {
      navigator.share({ title: poi.name, text, url });
    } else {
      navigator.clipboard.writeText(url);
      alert("Link copiado para a área de transferência!");
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center px-4 py-6 bg-black/60 backdrop-blur-sm">
      <div className="relative bg-white rounded-3xl w-full max-w-2xl max-h-[90vh] overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-300">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-10 bg-white/80 hover:bg-white p-2 rounded-full shadow-md transition-colors"
        >
          <i className="fas fa-times text-gray-800"></i>
        </button>

        <div className="flex flex-col h-full overflow-y-auto">
          <div className="relative h-64 w-full flex-shrink-0">
            <img src={poi.image} alt={poi.name} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
            <div className="absolute bottom-6 left-6 text-white">
              <span className="inline-block px-3 py-1 bg-blue-600 rounded-full text-xs font-semibold mb-2 uppercase tracking-wider">
                {poi.category}
              </span>
              <h2 className="text-3xl font-bold">{poi.name}</h2>
            </div>
          </div>

          <div className="p-8">
            <div className="flex flex-wrap gap-2 mb-6">
              {poi.tags.map(tag => (
                <span key={tag} className="px-3 py-1 bg-gray-100 text-gray-600 rounded-lg text-sm font-medium">
                  #{tag}
                </span>
              ))}
            </div>

            {showQR ? (
              <div className="bg-gray-50 p-8 rounded-2xl text-center mb-8 border-2 border-dashed border-gray-200 animate-in fade-in duration-300">
                <h3 className="font-bold mb-4">Código QR para este local</h3>
                <div className="bg-white p-4 inline-block rounded-xl shadow-md mb-4">
                  <img 
                    src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(window.location.href + '#' + poi.id)}`} 
                    alt="QR Code" 
                    className="w-32 h-32"
                  />
                </div>
                <p className="text-xs text-gray-500">Imprima este código e coloque no estabelecimento para que os turistas possam aceder a este roteiro instantaneamente.</p>
                <button onClick={() => setShowQR(false)} className="mt-4 text-blue-600 text-sm font-bold">Voltar aos detalhes</button>
              </div>
            ) : (
              <>
                <div className="mb-8">
                  <h3 className="text-lg font-bold text-gray-900 mb-2">Sobre este local</h3>
                  <p className="text-gray-600 leading-relaxed">{poi.description}</p>
                </div>

                <div className="bg-blue-50 border-l-4 border-blue-500 p-6 rounded-r-xl mb-8">
                  <h3 className="text-blue-900 font-bold mb-3 flex items-center">
                    <i className="fas fa-magic mr-2"></i> Insight da Inteligência Artificial
                  </h3>
                  {loading ? (
                    <div className="flex items-center space-x-2 text-blue-600">
                      <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce delay-75"></div>
                      <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce delay-150"></div>
                    </div>
                  ) : (
                    <p className="text-blue-800 italic leading-relaxed text-sm">"{aiText}"</p>
                  )}
                </div>
              </>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <button className="flex items-center justify-center space-x-2 bg-blue-600 text-white p-4 rounded-xl font-bold hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200">
                <i className="fas fa-location-arrow"></i>
                <span className="text-sm">Direções</span>
              </button>
              <button 
                onClick={handleShare}
                className="flex items-center justify-center space-x-2 bg-gray-100 text-gray-900 p-4 rounded-xl font-bold hover:bg-gray-200 transition-colors"
              >
                <i className="fas fa-share-alt"></i>
                <span className="text-sm">Partilhar</span>
              </button>
              <button 
                onClick={() => setShowQR(!showQR)}
                className="flex items-center justify-center space-x-2 bg-white border border-gray-200 text-gray-700 p-4 rounded-xl font-bold hover:bg-gray-50 transition-colors"
              >
                <i className="fas fa-qrcode"></i>
                <span className="text-sm">QR Code</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
