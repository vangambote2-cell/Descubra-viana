
import React, { useState } from 'react';

export const Header: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 viana-gradient rounded-lg flex items-center justify-center text-white shadow-lg">
              <i className="fas fa-map-marked-alt text-xl"></i>
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold text-gray-900 leading-none">Viana <span className="text-blue-600">Explore</span></span>
              <span className="text-[10px] text-gray-400 font-medium tracking-widest uppercase">Roteiro Interativo</span>
            </div>
          </div>
          
          <nav className="hidden md:flex space-x-8">
            <a href="#discover" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">Descobrir</a>
            <a href="#map" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">Mapa</a>
          </nav>

          <div className="flex items-center space-x-3">
            <button 
              onClick={handleShare}
              className={`flex items-center space-x-2 px-4 py-2 rounded-full font-medium transition-all shadow-sm border ${
                copied ? 'bg-green-50 border-green-200 text-green-600' : 'bg-gray-50 border-gray-200 text-gray-700 hover:bg-gray-100'
              }`}
            >
              <i className={`fas ${copied ? 'fa-check' : 'fa-link'}`}></i>
              <span className="hidden sm:inline">{copied ? 'Link Copiado!' : 'Partilhar'}</span>
            </button>
            <button className="bg-blue-600 text-white px-5 py-2 rounded-full font-medium hover:bg-blue-700 transition-all shadow-md shadow-blue-200">
              <i className="fas fa-compass mr-2 animate-spin-slow"></i> Explorar
            </button>
          </div>
        </div>
      </div>
      <style>{`
        .animate-spin-slow {
          animation: spin 3s linear infinite;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </header>
  );
};
