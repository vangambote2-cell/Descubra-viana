
import React, { useState, useMemo } from 'react';
import { Header } from './components/Header';
import { MapInterface } from './components/MapInterface';
import { POIDetails } from './components/POIDetails';
import { ChatGuide } from './components/ChatGuide';
import { Category, POI } from './types';
import { VIANA_POIS } from './constants';

const App: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<Category | 'Todos'>('Todos');
  const [selectedPOI, setSelectedPOI] = useState<POI | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredPOIs = useMemo(() => {
    return VIANA_POIS.filter(poi => {
      const matchesCategory = selectedCategory === 'Todos' || poi.category === selectedCategory;
      const matchesSearch = poi.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            poi.tags.some(t => t.toLowerCase().includes(searchTerm.toLowerCase())) ||
                            poi.description.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchTerm]);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Header />

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative h-[550px] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img 
              src="https://images.unsplash.com/photo-1523805009345-7448845a9e53?auto=format&fit=crop&q=80&w=1920" 
              alt="Viana Luanda Skyline" 
              className="w-full h-full object-cover brightness-[0.25]"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-blue-900/40 via-transparent to-slate-50"></div>
          </div>
          
          <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
            <div className="inline-flex items-center space-x-2 px-5 py-2 bg-white/10 backdrop-blur-xl border border-white/20 rounded-full text-white text-[10px] font-black mb-8 uppercase tracking-[0.3em] animate-in fade-in slide-in-from-top-4 duration-1000">
              <i className="fas fa-star text-yellow-400"></i>
              <span>Coração de Luanda, Angola</span>
            </div>
            
            <h1 className="text-6xl md:text-8xl font-black text-white mb-8 drop-shadow-2xl tracking-tighter animate-in fade-in zoom-in duration-700">
              Viana <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">Explore</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-200 mb-12 max-w-3xl mx-auto leading-relaxed font-medium drop-shadow-lg">
              Descubra a alma de um dos municípios mais dinâmicos de Luanda através de um roteiro interativo multimédia.
            </p>
            
            <div className="relative w-full max-w-2xl mx-auto transform hover:scale-[1.02] transition-transform duration-300">
              <i className="fas fa-search absolute left-6 top-1/2 -translate-y-1/2 text-gray-400 text-xl"></i>
              <input 
                type="text" 
                placeholder="O que procura hoje? (Ex: Pátio de Viana, KDS...)" 
                className="w-full pl-16 pr-8 py-6 rounded-[2rem] border-none focus:ring-4 focus:ring-blue-500/50 shadow-2xl text-lg font-medium"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
        </section>

        {/* Categories Bar - Sticky Navigation */}
        <section className="bg-white/80 backdrop-blur-md border-b sticky top-16 z-40 shadow-sm">
          <div className="max-w-7xl mx-auto px-4 overflow-x-auto no-scrollbar py-5">
            <div className="flex space-x-4 min-w-max justify-center">
              {['Todos', ...Object.values(Category)].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat as any)}
                  className={`px-8 py-3 rounded-2xl font-bold transition-all text-sm flex items-center space-x-2 ${
                    selectedCategory === cat 
                      ? 'bg-blue-600 text-white shadow-xl shadow-blue-200 scale-105' 
                      : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                  }`}
                >
                  <i className={`fas ${
                    cat === 'Todos' ? 'fa-th-large' : 
                    cat === Category.TURISMO ? 'fa-umbrella-beach' :
                    cat === Category.CULTURA ? 'fa-palette' :
                    cat === Category.HOSPEDAGEM ? 'fa-bed' : 'fa-utensils'
                  }`}></i>
                  <span>{cat}</span>
                </button>
              ))}
            </div>
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            
            {/* Main Content Area */}
            <div className="lg:col-span-8 space-y-24">
              
              {/* Map Section */}
              <div id="map" className="scroll-mt-32">
                <div className="flex items-end justify-between mb-10">
                  <div>
                    <h2 className="text-4xl font-black text-gray-900 tracking-tight">Mapa de Experiências</h2>
                    <p className="text-gray-500 font-medium mt-2">Navegue geograficamente pelos pontos de interesse</p>
                  </div>
                  <div className="hidden sm:block">
                    <span className="text-xs font-black text-blue-600 bg-blue-50 px-4 py-2 rounded-full uppercase tracking-widest">
                      {filteredPOIs.length} Locais Encontrados
                    </span>
                  </div>
                </div>
                <MapInterface 
                  onSelectPOI={setSelectedPOI} 
                  selectedPOIId={selectedPOI?.id}
                />
              </div>

              {/* Discovery Grid */}
              <div id="discover" className="scroll-mt-32">
                <h2 className="text-4xl font-black text-gray-900 mb-10 tracking-tight">Locais em Destaque</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  {filteredPOIs.length > 0 ? filteredPOIs.map(poi => (
                    <div 
                      key={poi.id}
                      onClick={() => setSelectedPOI(poi)}
                      className="group cursor-pointer bg-white rounded-[2.5rem] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-gray-100 flex flex-col h-full"
                    >
                      <div className="relative h-64 overflow-hidden">
                        <img 
                          src={poi.image} 
                          alt={poi.name} 
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                        />
                        <div className="absolute top-6 left-6">
                          <span className="px-4 py-2 bg-white/95 backdrop-blur rounded-2xl text-[10px] font-black text-blue-600 shadow-xl uppercase tracking-widest">
                            {poi.category}
                          </span>
                        </div>
                      </div>
                      <div className="p-8 flex-grow flex flex-col">
                        <h3 className="text-2xl font-black text-gray-900 group-hover:text-blue-600 transition-colors leading-tight mb-4">{poi.name}</h3>
                        <p className="text-gray-500 text-sm line-clamp-3 leading-relaxed mb-6 font-medium">{poi.description}</p>
                        <div className="mt-auto flex items-center justify-between pt-6 border-t border-gray-50">
                          <div className="flex -space-x-2">
                            {poi.tags.slice(0, 3).map((tag, i) => (
                              <span key={i} className="px-3 py-1 bg-gray-50 text-[10px] text-gray-400 font-bold border border-gray-100 rounded-full">
                                #{tag}
                              </span>
                            ))}
                          </div>
                          <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                            <i className="fas fa-arrow-right"></i>
                          </div>
                        </div>
                      </div>
                    </div>
                  )) : (
                    <div className="col-span-full py-20 text-center bg-gray-50 rounded-[3rem] border-2 border-dashed border-gray-200">
                      <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                        <i className="fas fa-search text-gray-400 text-3xl"></i>
                      </div>
                      <h3 className="text-2xl font-bold text-gray-900">Nenhum local encontrado</h3>
                      <p className="text-gray-500 mt-2">Tente ajustar a sua pesquisa ou categoria.</p>
                      <button 
                        onClick={() => {setSearchTerm(''); setSelectedCategory('Todos');}}
                        className="mt-6 text-blue-600 font-bold hover:underline"
                      >
                        Limpar todos os filtros
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Marketing/Info Section */}
              <div className="bg-gradient-to-br from-blue-700 to-blue-900 rounded-[3rem] p-12 text-white shadow-2xl shadow-blue-200 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-12 opacity-10">
                   <i className="fas fa-map-location-dot text-[150px] rotate-12"></i>
                </div>
                <div className="relative z-10 max-w-2xl">
                  <h2 className="text-4xl font-black mb-8 leading-tight">Como encontrar e partilhar este roteiro?</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    <div className="flex space-x-5">
                      <div className="w-14 h-14 bg-white/20 rounded-2xl flex-shrink-0 flex items-center justify-center text-2xl">
                        <i className="fas fa-qrcode"></i>
                      </div>
                      <div>
                        <h4 className="font-bold text-xl mb-2">QR Codes Físicos</h4>
                        <p className="text-blue-100 text-sm leading-relaxed">Procure o selo "Viana Explore" nos estabelecimentos parceiros e aceda instantaneamente.</p>
                      </div>
                    </div>
                    <div className="flex space-x-5">
                      <div className="w-14 h-14 bg-white/20 rounded-2xl flex-shrink-0 flex items-center justify-center text-2xl">
                        <i className="fas fa-paper-plane"></i>
                      </div>
                      <div>
                        <h4 className="font-bold text-xl mb-2">Partilha Viral</h4>
                        <p className="text-blue-100 text-sm leading-relaxed">Envie o link do roteiro para amigos via WhatsApp ou publique nos seus Stories.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar Directory */}
            <aside className="lg:col-span-4 space-y-12">
              <div className="bg-white rounded-[2.5rem] p-10 border border-gray-100 shadow-xl shadow-gray-200/50">
                <h3 className="text-2xl font-black mb-8 flex items-center text-gray-900">
                  <i className="fas fa-compass mr-4 text-blue-600"></i>
                  Diretório de Viana
                </h3>
                <div className="space-y-6 max-h-[800px] overflow-y-auto pr-2 custom-scrollbar">
                  {filteredPOIs.map(poi => (
                    <button
                      key={poi.id}
                      onClick={() => setSelectedPOI(poi)}
                      className={`w-full flex items-center space-x-5 p-4 rounded-3xl transition-all border group text-left ${
                        selectedPOI?.id === poi.id 
                          ? 'bg-blue-50 border-blue-100' 
                          : 'bg-transparent border-transparent hover:bg-slate-50 hover:border-slate-100'
                      }`}
                    >
                      <div className="relative flex-shrink-0">
                        <img src={poi.image} alt="" className="w-20 h-20 rounded-2xl object-cover shadow-md group-hover:scale-105 transition-transform" />
                        <div className="absolute -bottom-1 -right-1 w-7 h-7 bg-white rounded-full flex items-center justify-center shadow-lg">
                           <i className={`fas ${
                             poi.category === Category.GASTRONOMIA ? 'fa-utensils text-amber-500' :
                             poi.category === Category.HOSPEDAGEM ? 'fa-bed text-blue-500' :
                             poi.category === Category.CULTURA ? 'fa-masks-theater text-purple-500' : 'fa-sun text-emerald-500'
                           } text-[10px]`}></i>
                        </div>
                      </div>
                      <div className="min-w-0">
                        <h4 className="font-bold text-gray-900 truncate text-lg group-hover:text-blue-600 transition-colors">{poi.name}</h4>
                        <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest mt-1">{poi.category}</p>
                        <div className="mt-2 flex items-center space-x-1">
                          <i className="fas fa-location-dot text-[10px] text-gray-300"></i>
                          <span className="text-[10px] text-gray-400 font-medium">Viana, Luanda</span>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Municipal Promotion Card */}
              <div className="bg-gray-900 text-white rounded-[3rem] p-10 shadow-2xl relative overflow-hidden">
                <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-blue-500/20 rounded-full blur-3xl"></div>
                <h3 className="text-2xl font-black mb-6 relative z-10 leading-tight">Viana em Movimento</h3>
                <p className="text-gray-400 mb-8 relative z-10 leading-relaxed font-medium">
                  Acompanhe as iniciativas da Administração Municipal para transformar Viana no maior polo cultural de Luanda.
                </p>
                <button className="bg-blue-600 text-white px-8 py-4 rounded-2xl font-black hover:bg-blue-700 transition-all w-full shadow-xl shadow-blue-500/20">
                  Agenda de Eventos 2024
                </button>
              </div>
            </aside>

          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
            <div className="space-y-8">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 viana-gradient rounded-2xl flex items-center justify-center text-white shadow-xl">
                  <i className="fas fa-map-marked-alt text-xl"></i>
                </div>
                <div className="flex flex-col">
                  <span className="text-2xl font-black tracking-tighter">Viana Explore</span>
                  <span className="text-[9px] font-black text-blue-600 uppercase tracking-[0.3em]">Angola Digital</span>
                </div>
              </div>
              <p className="text-gray-500 text-sm leading-relaxed font-medium">
                O seu guia digital interativo para o município de Viana. Do Kikuxi à Vila de Viana, descubra o melhor da nossa terra.
              </p>
            </div>
            
            <div className="space-y-8">
              <h4 className="font-black text-gray-900 uppercase tracking-widest text-xs">Menu Rápido</h4>
              <ul className="space-y-5 text-gray-500 text-sm font-bold">
                <li><a href="#discover" className="hover:text-blue-600 transition-colors flex items-center"><i className="fas fa-chevron-right text-[8px] mr-3"></i> Descobrir</a></li>
                <li><a href="#map" className="hover:text-blue-600 transition-colors flex items-center"><i className="fas fa-chevron-right text-[8px] mr-3"></i> Mapa Interativo</a></li>
                <li><a href="#" className="hover:text-blue-600 transition-colors flex items-center"><i className="fas fa-chevron-right text-[8px] mr-3"></i> Sobre Viana</a></li>
              </ul>
            </div>

            <div className="space-y-8">
              <h4 className="font-black text-gray-900 uppercase tracking-widest text-xs">Explorar por Tipo</h4>
              <ul className="space-y-5 text-gray-500 text-sm font-bold">
                {Object.values(Category).map(c => (
                  <li key={c}><a href="#" className="hover:text-blue-600 transition-colors flex items-center"><i className="fas fa-circle text-[4px] mr-3 text-blue-200"></i> {c}</a></li>
                ))}
              </ul>
            </div>

            <div className="space-y-8">
              <h4 className="font-black text-gray-900 uppercase tracking-widest text-xs">Newsletter</h4>
              <p className="text-gray-500 text-xs font-medium">Receba novidades sobre novos locais e eventos culturais em Viana.</p>
              <div className="flex">
                <input type="text" placeholder="Seu email" className="bg-gray-100 border-none rounded-l-2xl px-5 py-4 w-full text-sm font-medium focus:ring-2 focus:ring-blue-500" />
                <button className="bg-blue-600 text-white px-6 rounded-r-2xl hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200">
                  <i className="fas fa-paper-plane"></i>
                </button>
              </div>
            </div>
          </div>
          
          <div className="pt-10 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center text-gray-400 text-[10px] font-black uppercase tracking-[0.2em]">
            <div>© 2024 VIANA EXPLORE. TODOS OS DIREITOS RESERVADOS.</div>
            <div className="flex space-x-8 mt-6 md:mt-0">
               <a href="#" className="hover:text-blue-600 transition-colors">POLÍTICA DE PRIVACIDADE</a>
               <a href="#" className="hover:text-blue-600 transition-colors">TERMOS DE USO</a>
               <a href="#" className="hover:text-blue-600 transition-colors">CONTACTO</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Elements */}
      <ChatGuide />
      
      {/* Detail Modal Overlay */}
      <POIDetails 
        poi={selectedPOI} 
        onClose={() => setSelectedPOI(null)} 
      />

      <style>{`
        .custom-scrollbar::-webkit-scrollbar { width: 5px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #e2e8f0; border-radius: 10px; }
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-in {
          animation: fade-in-up 0.6s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default App;
