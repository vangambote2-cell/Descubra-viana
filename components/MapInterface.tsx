
import React from 'react';
import { POI } from '../types';
import { VIANA_POIS } from '../constants';

interface MapInterfaceProps {
  onSelectPOI: (poi: POI) => void;
  selectedPOIId?: string;
}

export const MapInterface: React.FC<MapInterfaceProps> = ({ onSelectPOI, selectedPOIId }) => {
  return (
    <div className="relative w-full h-[650px] bg-slate-100 rounded-[2.5rem] overflow-hidden shadow-inner border-[6px] border-white ring-1 ring-gray-200">
      {/* Simulated Map Background with Grid and Topography */}
      <div className="absolute inset-0 opacity-20">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-gray-400" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      {/* Decorative Blobs for "Landmarks" */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
        <div className="w-[800px] h-[800px] bg-blue-50/50 rounded-full blur-[100px] -translate-x-1/4"></div>
        <div className="w-[600px] h-[600px] bg-emerald-50/50 rounded-full blur-[100px] translate-x-1/4"></div>
      </div>

      <div className="absolute top-8 left-8 z-10 bg-white/80 backdrop-blur-md p-5 rounded-2xl shadow-xl border border-white/50 ring-1 ring-black/5 max-w-[240px]">
        <h3 className="text-xl font-black text-gray-900 mb-1">Mapa de Viana</h3>
        <p className="text-xs text-gray-500 leading-relaxed font-medium">Encontre {VIANA_POIS.length} locais incríveis para visitar.</p>
        <div className="mt-4 flex gap-2">
            <div className="w-2 h-2 rounded-full bg-blue-600"></div>
            <div className="w-2 h-2 rounded-full bg-emerald-600"></div>
            <div className="w-2 h-2 rounded-full bg-purple-600"></div>
            <div className="w-2 h-2 rounded-full bg-amber-600"></div>
        </div>
      </div>

      {/* Markers Container - Using Grid Layout for Demo Positioning */}
      <div className="absolute inset-0 p-24 grid grid-cols-5 grid-rows-5 gap-4">
        {VIANA_POIS.map((poi, index) => {
          const isSelected = poi.id === selectedPOIId;
          
          // Get icon based on category
          const getIcon = () => {
            if (poi.category.includes('Lazer')) return 'fa-umbrella-beach text-emerald-500';
            if (poi.category.includes('Cultura')) return 'fa-theater-masks text-purple-500';
            if (poi.category.includes('Hospedagem')) return 'fa-hotel text-blue-500';
            return 'fa-utensils text-amber-500';
          };

          const getBg = () => {
             if (isSelected) return 'bg-gray-900 border-white ring-4 ring-gray-900/20';
             if (poi.category.includes('Lazer')) return 'bg-emerald-50 border-emerald-100';
             if (poi.category.includes('Cultura')) return 'bg-purple-50 border-purple-100';
             if (poi.category.includes('Hospedagem')) return 'bg-blue-50 border-blue-100';
             return 'bg-amber-50 border-amber-100';
          };

          return (
            <div key={poi.id} className="flex items-center justify-center">
              <button
                onClick={() => onSelectPOI(poi)}
                className={`group relative flex items-center justify-center w-12 h-12 rounded-2xl shadow-lg border-2 transition-all duration-500 ${getBg()} ${
                  isSelected ? 'scale-125 -translate-y-2 z-30' : 'hover:scale-110 hover:-translate-y-1 z-10'
                }`}
              >
                <i className={`fas ${getIcon()} text-lg ${isSelected ? 'text-white' : ''}`}></i>
                
                {/* Tooltip Label */}
                <div className="absolute bottom-full mb-3 hidden group-hover:flex items-center bg-gray-900 text-white text-[10px] px-3 py-1.5 rounded-lg whitespace-nowrap shadow-xl z-50 font-bold uppercase tracking-wider animate-in fade-in slide-in-from-bottom-2">
                  {poi.name}
                  <div className="absolute top-full left-1/2 -translate-x-1/2 w-2 h-2 bg-gray-900 rotate-45 -mt-1"></div>
                </div>

                {isSelected && (
                  <span className="absolute -bottom-1 w-1.5 h-1.5 bg-gray-900 rounded-full animate-bounce"></span>
                )}
              </button>
            </div>
          );
        })}
      </div>

      <div className="absolute bottom-8 right-8 flex flex-col space-y-3">
        <div className="flex flex-col bg-white/80 backdrop-blur rounded-2xl shadow-xl border border-white/50 overflow-hidden">
            <button className="p-4 hover:bg-white transition-colors text-gray-400 hover:text-blue-600"><i className="fas fa-plus"></i></button>
            <div className="h-px bg-gray-100 mx-2"></div>
            <button className="p-4 hover:bg-white transition-colors text-gray-400 hover:text-blue-600"><i className="fas fa-minus"></i></button>
        </div>
        <button className="bg-blue-600 text-white p-5 rounded-2xl shadow-2xl shadow-blue-300 hover:bg-blue-700 hover:scale-105 active:scale-95 transition-all">
          <i className="fas fa-location-arrow"></i>
        </button>
      </div>
    </div>
  );
};
