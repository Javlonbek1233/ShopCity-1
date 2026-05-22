import { useState, useEffect } from 'react';
import { Store } from './types';
import { STORES } from './data/mallData';
import InteractiveMap from './components/InteractiveMap';
import AiAssistant from './components/AiAssistant';
import FashionStylist from './components/FashionStylist';
import FoodCourt from './components/FoodCourt';
import Discounts from './components/Discounts';
import ParkingTracker from './components/ParkingTracker';
import CrowdAnalytics from './components/CrowdAnalytics';
import ARNavigation from './components/ARNavigation';

import {
  Sparkles,
  Search,
  Map,
  MessageSquare,
  Shirt,
  Utensils,
  Car,
  TrendingUp,
  Ticket,
  Clock,
  MapPin,
  Compass,
  Zap,
  Phone,
  HelpCircle,
  Eye
} from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'map' | 'chat' | 'fashion' | 'dining' | 'parking' | 'analytics' | 'coupons'>('map');
  const [selectedStore, setSelectedStore] = useState<Store | null>(STORES[0]);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  const [activeFloor, setActiveFloor] = useState<number>(1);
  const [startNodeId, setStartNodeId] = useState<string>('node_f1_entrance_west');
  const [endNodeId, setEndNodeId] = useState<string>('node_f1_gucci');

  // AR Guidance overlay active state
  const [arTargetStoreName, setArTargetStoreName] = useState<string | null>(null);

  // Stats ticking simulation
  const [liveGuests, setLiveGuests] = useState(1420);
  useEffect(() => {
    const interval = setInterval(() => {
      setLiveGuests(prev => prev + Math.floor(Math.random() * 5) - 2);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // Filter stores according to search query & category tab filters
  const filteredStores = STORES.filter((store) => {
    const matchesSearch = store.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          store.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesCategory = categoryFilter === 'All' ? true : store.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const handleSelectStore = (store: Store) => {
    setSelectedStore(store);
    setActiveFloor(store.floor);
  };

  const handleSelectStoreById = (storeId: string) => {
    const store = STORES.find(s => s.id === storeId);
    if (store) {
      handleSelectStore(store);
      // Automatically switch to Map view
      setActiveTab('map');
    }
  };

  const handleTriggerAR = (targetName: string) => {
    setArTargetStoreName(targetName);
  };

  return (
    <div className="min-h-screen bg-[#050505] text-[#e0e0e0] flex flex-col font-sans select-none antialiased">
      {/* Top Navigation Bar with luxurious border & background */}
      <header className="border-b border-white/10 bg-[#0a0a0a] sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          
          {/* Logo brand */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#c5a059] to-[#ebd29b] p-[1.5px] shadow-lg shadow-[#c5a059]/10">
              <div className="w-full h-full bg-[#0a0a0a] rounded-xl flex items-center justify-center">
                <Compass className="w-5 h-5 text-[#c5a059] rotate-12" />
              </div>
            </div>
            <div>
              <h1 className="text-2xl font-serif tracking-widest text-[#c5a059] uppercase flex items-center gap-2">
                ShopCity <span className="text-[10px] font-sans font-bold px-2 py-0.5 rounded bg-white/5 text-[#c5a059] border border-[#c5a059]/30 tracking-normal normal-case">GENESIS v2.5</span>
              </h1>
              <p className="text-[9px] text-[#e0e0e0]/50 font-mono tracking-widest uppercase">
                Luxury Digital Mall Complex Directory
              </p>
            </div>
          </div>

          {/* Real-time Mall indicators */}
          <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-xs font-mono">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
              <span className="text-[10px] uppercase font-bold tracking-widest text-[#e0e0e0]/80">Live: Mall Fluidity High</span>
            </div>

            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10">
              <Clock className="w-3.5 h-3.5 text-[#c5a059]" />
              <span className="text-[#e0e0e0]/60 text-[10px] uppercase tracking-widest">Hours:</span>
              <strong className="text-white">10 AM - 10 PM</strong>
            </div>

            <button
              onClick={() => handleSelectStoreById('apple')}
              className="px-4 py-1.5 rounded-full bg-[#c5a059] text-black hover:bg-[#ebd29b] font-bold text-[10px] uppercase tracking-wider transition-all flex items-center gap-1.5 border border-transparent shadow shadow-black"
            >
              <Sparkles className="w-3 text-black" /> Claim VIP Pass
            </button>
          </div>

        </div>
      </header>

      {/* Primary Dashboard layout */}
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 w-full space-y-6">

        {/* If AR overlay is rendering, hijack screen view! */}
        {arTargetStoreName ? (
          <ARNavigation
            initialStoreName={arTargetStoreName}
            onClose={() => setArTargetStoreName(null)}
          />
        ) : (
          <>
            {/* Horizontal Primary Tab Options */}
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-7 gap-2 p-1.5 bg-[#0a0a0a] border border-white/10 rounded-2xl">
              <button
                id="tab-btn-map"
                onClick={() => setActiveTab('map')}
                className={`py-3 px-2 rounded-xl text-xs font-mono flex flex-col items-center justify-center gap-1.5 transition-all cursor-pointer ${
                  activeTab === 'map'
                    ? 'bg-[#c5a059] font-bold text-black shadow-lg shadow-[#c5a059]/25'
                    : 'text-[#e0e0e0]/70 hover:text-white hover:bg-white/5'
                }`}
              >
                <Map className="w-4 h-4" />
                <span>Interact Map</span>
              </button>

              <button
                id="tab-btn-chat"
                onClick={() => setActiveTab('chat')}
                className={`py-3 px-2 rounded-xl text-xs font-mono flex flex-col items-center justify-center gap-1.5 transition-all cursor-pointer ${
                  activeTab === 'chat'
                    ? 'bg-[#c5a059] font-bold text-black shadow-lg shadow-[#c5a059]/25'
                    : 'text-[#e0e0e0]/70 hover:text-white hover:bg-white/5'
                }`}
              >
                <MessageSquare className="w-4 h-4" />
                <span>AI Concierge</span>
              </button>

              <button
                id="tab-btn-fashion"
                onClick={() => setActiveTab('fashion')}
                className={`py-3 px-2 rounded-xl text-xs font-mono flex flex-col items-center justify-center gap-1.5 transition-all cursor-pointer ${
                  activeTab === 'fashion'
                    ? 'bg-[#c5a059] font-bold text-black shadow-lg shadow-[#c5a059]/25'
                    : 'text-[#e0e0e0]/70 hover:text-white hover:bg-white/5'
                }`}
              >
                <Shirt className="w-4 h-4" />
                <span>AI Lookbook</span>
              </button>

              <button
                id="tab-btn-dining"
                onClick={() => setActiveTab('dining')}
                className={`py-3 px-2 rounded-xl text-xs font-mono flex flex-col items-center justify-center gap-1.5 transition-all cursor-pointer ${
                  activeTab === 'dining'
                    ? 'bg-[#c5a059] font-bold text-black shadow-lg shadow-[#c5a059]/25'
                    : 'text-[#e0e0e0]/70 hover:text-white hover:bg-white/5'
                }`}
              >
                <Utensils className="w-4 h-4" />
                <span>Food Court</span>
              </button>

              <button
                id="tab-btn-parking"
                onClick={() => setActiveTab('parking')}
                className={`py-3 px-2 rounded-xl text-xs font-mono flex flex-col items-center justify-center gap-1.5 transition-all cursor-pointer ${
                  activeTab === 'parking'
                    ? 'bg-[#c5a059] font-bold text-black shadow-lg shadow-[#c5a059]/25'
                    : 'text-[#e0e0e0]/70 hover:text-white hover:bg-white/5'
                }`}
              >
                <Car className="w-4 h-4" />
                <span>Parking Bay</span>
              </button>

              <button
                id="tab-btn-coupons"
                onClick={() => setActiveTab('coupons')}
                className={`py-3 px-2 rounded-xl text-xs font-mono flex flex-col items-center justify-center gap-1.5 transition-all col-span-1 cursor-pointer ${
                  activeTab === 'coupons'
                    ? 'bg-[#c5a059] font-bold text-black shadow-lg shadow-[#c5a059]/25'
                    : 'text-[#e0e0e0]/70 hover:text-white hover:bg-white/5'
                }`}
              >
                <Ticket className="w-4 h-4" />
                <span>VIP Coupons</span>
              </button>

              <button
                id="tab-btn-analytics"
                onClick={() => setActiveTab('analytics')}
                className={`py-3 px-2 rounded-xl text-xs font-mono flex flex-col items-center justify-center gap-1.5 transition-all col-span-1 cursor-pointer ${
                  activeTab === 'analytics'
                    ? 'bg-[#c5a059] font-bold text-black shadow-lg shadow-[#c5a059]/25'
                    : 'text-[#e0e0e0]/70 hover:text-white hover:bg-white/5'
                }`}
              >
                <TrendingUp className="w-4 h-4" />
                <span>IoT Crowd</span>
              </button>
            </div>

            {/* TAB CONTAINER CONTENT RENDERERS */}
            <div className="transition-all duration-350">
              
              {activeTab === 'map' && (
                <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
                  
                  {/* Outer Left Side: Category filter Lists & Search */}
                  <div className="xl:col-span-4 bg-[#080808] border border-white/10 rounded-2xl p-5 space-y-4">
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase tracking-widest text-[#c5a059] font-bold block mb-1">Boutique Directory</label>
                      <p className="text-[9px] text-white/40 font-mono uppercase tracking-[0.15em]">Search & Category Filters</p>
                    </div>

                    {/* Search frame */}
                    <div className="relative">
                      <Search className="absolute left-3.5 top-2.5 w-4 h-4 text-zinc-500" />
                      <input
                        type="text"
                        id="search-directory"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search stores or tags (Gucci, VR, bags...)"
                        className="w-full bg-[#111111] border border-white/10 rounded-xl pl-10 pr-4 py-2 text-xs focus:outline-none focus:border-[#c5a059] text-white"
                      />
                    </div>

                    {/* Category selectors vertical pills */}
                    <div className="flex flex-wrap gap-1.5 border-b border-white/5 pb-3">
                      {['All', 'Fashion', 'Tech', 'Beauty', 'Entertainment'].map((cat) => (
                        <button
                          key={cat}
                          onClick={() => setCategoryFilter(cat)}
                          className={`px-3 py-1 rounded-full text-[10px] font-mono transition-all cursor-pointer ${
                            categoryFilter === cat
                              ? 'bg-[#c5a059] text-black font-bold'
                              : 'bg-white/5 border border-white/10 text-zinc-400 hover:text-white hover:bg-white/10'
                          }`}
                        >
                          {cat}
                        </button>
                      ))}
                    </div>

                    {/* Stores List Scroll block */}
                    <div className="max-h-[360px] overflow-y-auto space-y-2 pr-1.5 scrollbar-thin scrollbar-thumb-zinc-800/65">
                      {filteredStores.length > 0 ? (
                        filteredStores.map((store) => {
                          const isSelected = selectedStore?.id === store.id;
                          return (
                            <div
                              key={store.id}
                              onClick={() => handleSelectStore(store)}
                              className={`p-3 rounded-xl border transition-all duration-200 cursor-pointer flex items-center justify-between ${
                                isSelected
                                  ? 'bg-gradient-to-r from-[#c5a059]/15 to-[#c5a059]/5 border-[#c5a059] text-[#e0e0e0] shadow-lg shadow-[#c5a059]/5'
                                  : 'bg-[#121212]/40 border-white/5 text-zinc-400 hover:border-white/15 hover:bg-[#1a1a1a]/55'
                              }`}
                            >
                              <div className="flex items-center gap-2.5">
                                <span className="text-xl bg-[#080808] p-1 rounded border border-white/5 select-none">{store.logo}</span>
                                <div>
                                  <h4 className="text-xs font-bold text-white">{store.name}</h4>
                                  <p className="text-[10px] text-zinc-400 mt-0.5">Floor {store.floor} • {store.category}</p>
                                </div>
                              </div>

                              <span className="text-[10px] sm:text-xs text-[#c5a059] font-mono font-bold">L0{store.floor}</span>
                            </div>
                          );
                        })
                      ) : (
                        <div className="text-center py-8 text-zinc-550 text-xs font-mono">
                          No matching boutiques found.
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Outer Right Side: Dynamic Vector Map */}
                  <div className="xl:col-span-8">
                    <InteractiveMap
                      selectedStore={selectedStore}
                      onSelectStore={handleSelectStore}
                      activeFloor={activeFloor}
                      setActiveFloor={setActiveFloor}
                      startNodeId={startNodeId}
                      setStartNodeId={setStartNodeId}
                      endNodeId={endNodeId}
                      setEndNodeId={setEndNodeId}
                      onTriggerAR={handleTriggerAR}
                    />
                  </div>

                </div>
              )}

              {activeTab === 'chat' && (
                <AiAssistant onSelectStoreById={handleSelectStoreById} />
              )}

              {activeTab === 'fashion' && (
                <FashionStylist onSelectStoreById={handleSelectStoreById} />
              )}

              {activeTab === 'dining' && (
                <FoodCourt />
              )}

              {activeTab === 'parking' && (
                <ParkingTracker />
              )}

              {activeTab === 'coupons' && (
                <Discounts onSelectStoreById={handleSelectStoreById} />
              )}

              {activeTab === 'analytics' && (
                <CrowdAnalytics />
              )}

            </div>
          </>
        )}

      </main>

      {/* Futuristic status bar footer */}
      <footer className="border-t border-white/10 bg-[#050505] p-5 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[9px] uppercase tracking-[0.2em] opacity-60 font-mono">
          <div className="flex space-x-6">
            <span>GPS: 40.7128° N, 74.0060° W</span>
            <span>SIGNAL: QUANTUM-MESH V4.2</span>
          </div>
          <div>© 2026 SHOPCITY • LUXURY REDEFINED</div>
          <div className="flex space-x-6">
            <span>342 STORES ACTIVE</span>
            <span>LAST UPDATED: 0.2s AGO</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
