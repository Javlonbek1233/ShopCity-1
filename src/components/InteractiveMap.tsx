import { useState, useEffect } from 'react';
import { Store, NavigationNode } from '../types';
import { STORES, NAVIGATION_NODES, getShortestPath, DINING_SPOTS } from '../data/mallData';
import { Compass, Navigation, MapPin, Eye, Moon, Sliders, Info, Zap } from 'lucide-react';

interface InteractiveMapProps {
  selectedStore: Store | null;
  onSelectStore: (store: Store) => void;
  activeFloor: number;
  setActiveFloor: (floor: number) => void;
  startNodeId: string;
  setStartNodeId: (id: string) => void;
  endNodeId: string;
  setEndNodeId: (id: string) => void;
  onTriggerAR: (targetStoreName: string) => void;
}

export default function InteractiveMap({
  selectedStore,
  onSelectStore,
  activeFloor,
  setActiveFloor,
  startNodeId,
  setStartNodeId,
  endNodeId,
  setEndNodeId,
  onTriggerAR,
}: InteractiveMapProps) {
  const [route, setRoute] = useState<NavigationNode[]>([]);
  const [mapMode, setMapMode] = useState<'standard' | 'holographic'>('holographic');
  const [showAmenities, setShowAmenities] = useState(true);

  // Auto set active floor when a store is selected from the outer dashboard
  useEffect(() => {
    if (selectedStore) {
      setActiveFloor(selectedStore.floor);
      // Auto set end node
      const matchingNode = NAVIGATION_NODES.find(n => n.id === `node_f${selectedStore.floor}_${selectedStore.id === 'sushi_zen' || selectedStore.id === 'burger_lab' || selectedStore.id === 'taco_galaxy' || selectedStore.id === 'espresso_bar' ? selectedStore.id.split('_')[0] : selectedStore.id.split('_')[0]}`);
      if (matchingNode) {
        setEndNodeId(matchingNode.id);
      }
    }
  }, [selectedStore]);

  // Recalculate shortest path route when start, end or floor changes
  useEffect(() => {
    if (startNodeId && endNodeId) {
      const calculatedRoute = getShortestPath(startNodeId, endNodeId);
      setRoute(calculatedRoute);
    } else {
      setRoute([]);
    }
  }, [startNodeId, endNodeId]);

  // Filter stores and amenities for the current floor
  const currentFloorStores = STORES.filter(s => s.floor === activeFloor);
  const currentFloorDining = DINING_SPOTS.filter(d => d.floor === activeFloor);
  const currentFloorNodes = NAVIGATION_NODES.filter(n => n.floor === activeFloor);

  // Handles clicking on a store on the map
  const handleMapStoreClick = (storeId: string) => {
    const store = STORES.find(s => s.id === storeId);
    if (store) {
      onSelectStore(store);
      setEndNodeId(`node_f${store.floor}_${storeId.split('_')[0]}`);
    } else {
      // Check dining spots
      const dining = DINING_SPOTS.find(d => d.id === storeId);
      if (dining) {
        // Map dining spot to a store structure
        const mappedStore: Store = {
          id: dining.id,
          name: dining.name,
          category: 'Dining',
          floor: dining.floor,
          description: `Smart Dining: ${dining.foodType}. Wait time: ${dining.waitTimeMinutes} mins. Special: ${dining.popularItem}`,
          logo: dining.icon,
          x: dining.x,
          y: dining.y,
          rating: dining.rating,
          crowdLevel: dining.crowdLevel,
          tags: ['Gourmet', dining.foodType],
          openHours: '10:00 AM - 10:00 PM',
          featuredProducts: dining.menu.map(m => ({ name: m.name, price: m.price, image: '🍛' }))
        };
        onSelectStore(mappedStore);
        setEndNodeId(`node_f${dining.floor}_${dining.id.split('_')[0]}`);
      }
    }
  };

  const activeFloorNodesList = NAVIGATION_NODES.filter(n => n.floor === activeFloor);

  return (
    <div className="bg-[#080808] border border-white/10 rounded-2xl p-6 relative overflow-hidden shadow-2xl">
      {/* Visual luxury microdot background */}
      <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#c5a059_1px,transparent_1px)] [background-size:24px_24px]" />

      {/* Futuristic Map Header */}
      <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 border-b border-white/10 pb-4 z-10">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <h3 className="text-lg font-serif uppercase tracking-widest text-[#c5a059] font-medium flex items-center gap-2">
              <Compass className="w-5 h-5 text-[#c5a059]" /> Indoor Pathfinding Vector Map
            </h3>
          </div>
          <p className="text-[9px] text-[#e0e0e0]/40 mt-1 font-mono uppercase tracking-[0.18em]">
            ShopCity Quantum Navigation Network • Active Level: Floor 0{activeFloor}
          </p>
        </div>

        {/* Floor Level Switcher buttons */}
        <div className="flex items-center gap-1.5 p-1 bg-[#050505] rounded-xl border border-white/10 self-start md:self-auto">
          {[1, 2, 3].map((f) => (
            <button
              key={f}
              id={`btn-floor-${f}`}
              onClick={() => {
                setActiveFloor(f);
                // Clear active route if it spans across different floors to prevent visual confusion
                setRoute([]);
              }}
              className={`px-4 py-2 rounded-lg text-xs font-mono font-medium transition-all duration-300 cursor-pointer ${
                activeFloor === f
                  ? 'bg-[#c5a059] text-black shadow-lg font-bold'
                  : 'text-zinc-400 hover:text-white hover:bg-white/5'
              }`}
            >
              L0{f} {f === 1 ? 'Luxury' : f === 2 ? 'Tech' : 'Dining'}
            </button>
          ))}
        </div>
      </div>

      {/* Map Control Rail */}
      <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-3 px-4 bg-[#050505] border border-white/10 rounded-xl mb-6 z-10 text-xs text-zinc-350 font-mono">
        <div className="flex flex-wrap items-center gap-4">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={showAmenities}
              onChange={() => setShowAmenities(!showAmenities)}
              className="accent-[#c5a059] rounded bg-[#111111] border-white/10 cursor-pointer"
            />
            <span>Show Elevators & Atrium Points</span>
          </label>

          <div className="flex items-center gap-2">
            <Sliders className="w-4 h-4 text-[#c5a059]" />
            <span className="text-[#e0e0e0]/40">Theme:</span>
            <button
              onClick={() => setMapMode('standard')}
              className={`px-2 py-0.5 rounded cursor-pointer ${mapMode === 'standard' ? 'bg-[#c5a059] text-black font-semibold' : 'text-zinc-500 hover:text-zinc-300'}`}
            >
              Blueprint
            </button>
            <button
              onClick={() => setMapMode('holographic')}
              className={`px-2 py-0.5 rounded cursor-pointer ${mapMode === 'holographic' ? 'bg-[#c5a059]/20 text-[#c5a059] border border-[#c5a059]/40 font-semibold' : 'text-zinc-500 hover:text-zinc-300'}`}
            >
              Holo-Grid
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2 text-zinc-400">
          <Info className="w-4 h-4 text-[#c5a059]" />
          <span>Click any zone/store to query details or set destinations</span>
        </div>
      </div>

      {/* Navigation Router Controller Widgets */}
      <div className="relative grid grid-cols-1 md:grid-cols-3 gap-4 mb-6 bg-white/5 p-4 border border-white/10 rounded-xl z-10">
        <div className="flex flex-col gap-1.5 col-span-1">
          <label className="text-[#e0e0e0]/70 text-xs font-mono font-medium flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5 text-[#c5a059]" /> Starting Location (A)
          </label>
          <select
            id="select-start-node"
            value={startNodeId}
            onChange={(e) => setStartNodeId(e.target.value)}
            className="w-full bg-[#111111] border border-white/10 text-white rounded-lg p-2.5 text-xs font-mono focus:outline-none focus:border-[#c5a059]"
          >
            <option value="">-- Choose Starting Point --</option>
            {activeFloorNodesList.map((node) => (
              <option key={node.id} value={node.id}>
                {node.name}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-1.5 col-span-1">
          <label className="text-[#e0e0e0]/70 text-xs font-mono font-medium flex items-center gap-1">
            <Navigation className="w-3.5 h-3.5 text-[#c5a059]" /> Destination Boutique (B)
          </label>
          <select
            id="select-end-node"
            value={endNodeId}
            onChange={(e) => setEndNodeId(e.target.value)}
            className="w-full bg-[#111111] border border-white/10 text-white rounded-lg p-2.5 text-xs font-mono focus:outline-none focus:border-[#c5a059]"
          >
            <option value="">-- Choose Target Store --</option>
            {activeFloorNodesList.map((node) => (
              <option key={node.id} value={node.id}>
                {node.name}
              </option>
            ))}
          </select>
        </div>

        {/* Navigation Action Metrics */}
        <div className="flex flex-col justify-center bg-[#050505] p-3 rounded-lg border border-white/10 md:col-span-1 font-mono text-xs">
          {startNodeId && endNodeId && route.length > 0 ? (
            <div className="space-y-1">
              <div className="flex justify-between text-[#e0e0e0]/60">
                <span>Total Nodes:</span>
                <span className="text-[#c5a059] font-bold">{route.length} hops</span>
              </div>
              <div className="flex justify-between text-[#e0e0e0]/60">
                <span>Est. Indoor Walking:</span>
                <span className="text-green-400 font-bold">{Math.round(route.length * 35)} meters</span>
              </div>
              <div className="flex justify-between text-[#e0e0e0]/60">
                <span>Wait Time Indicators:</span>
                <span className="text-[#c5a059] font-bold">~{Math.round(route.length * 0.5)} min walk</span>
              </div>
            </div>
          ) : (
            <div className="text-center text-[#e0e0e0]/30 py-1.5">
              Select Start (A) & Destination (B) to render holographic routes
            </div>
          )}
        </div>
      </div>

      {/* Vector Canvas Container */}
      <div className="relative border border-white/10 bg-[#0a0a0a] rounded-xl overflow-x-auto overflow-y-hidden select-none p-2 shadow-inner">
        {/* Floor 3 (Dining Court) has its own layout, Floor 2 and 1 have shops */}
        <svg
          viewBox="0 0 1000 500"
          className={`w-full h-auto min-w-[750px] transition-all duration-300 ${
            mapMode === 'holographic' ? 'text-indigo-500 drop-shadow-[0_0_15px_rgba(55,48,163,0.15)]' : 'text-zinc-600'
          }`}
          style={{ maxHeight: '420px' }}
        >
          {/* DEFINITIONS FOR NEON GLOWS AND VECTOR ARROWS */}
          <defs>
            <linearGradient id="neonGlowGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#312e81" />
              <stop offset="50%" stopColor="#4f46e5" />
              <stop offset="100%" stopColor="#06b6d4" />
            </linearGradient>
            <filter id="neonFilter" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="6" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <filter id="accentGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="12" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <pattern id="gridPattern" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#101017" strokeWidth="0.8" />
            </pattern>
          </defs>

          {/* BACKGRID PATTERN */}
          <rect width="1000" height="500" fill="url(#gridPattern)" />

          {/* OUTER MALL BOUNDARY LINES */}
          <rect
            x="30"
            y="30"
            width="940"
            height="440"
            rx="16"
            fill="none"
            stroke={mapMode === 'holographic' ? '#312e81' : '#27272a'}
            strokeWidth="2.5"
            strokeDasharray={mapMode === 'holographic' ? '15 4' : '0'}
            className="transition-colors duration-300"
          />

          {/* INTERNAL MAIN GALLERIA CORRIDOR (The walking hallways) */}
          <path
            d="M 80 220 L 920 220 M 260 220 L 260 300 M 740 220 L 740 300"
            fill="none"
            stroke={mapMode === 'holographic' ? '#1e1c31' : '#27272a'}
            strokeWidth="28"
            strokeLinecap="round"
            className="opacity-40"
          />
          <path
            d="M 80 220 L 920 220 M 260 220 L 260 300 M 740 220 L 740 300"
            fill="none"
            stroke={mapMode === 'holographic' ? '#6366f1' : '#3f3f46'}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeDasharray="8 6"
            className="opacity-60"
          />

          {/* AMENITIES DISPLAY (IF ENABLED) */}
          {showAmenities && (
            <>
              {/* West Entrance Area */}
              <g transform="translate(70, 220)">
                <circle r="22" fill="#0c0a1c" stroke="#10b981" strokeWidth="1.2" className="animate-pulse" />
                <text y="4" textAnchor="middle" fill="#10b981" fontSize="10" fontWeight="bold" fontFamily="monospace">W</text>
              </g>
              {/* East Entrance Area */}
              <g transform="translate(930, 220)">
                <circle r="22" fill="#0c0a1c" stroke="#10b981" strokeWidth="1.2" className="animate-pulse" />
                <text y="4" textAnchor="middle" fill="#10b981" fontSize="10" fontWeight="bold" fontFamily="monospace">E</text>
              </g>
              {/* Elevators West */}
              <g transform="translate(260, 310)">
                <rect x="-18" y="-14" width="36" height="28" rx="4" fill="#040409" stroke="#6366f1" strokeWidth="1" />
                <text y="4" textAnchor="middle" fill="#818cf8" fontSize="9" fontWeight="bold" fontFamily="sans-serif">LIFT W</text>
              </g>
              {/* Elevators East */}
              <g transform="translate(740, 310)">
                <rect x="-18" y="-14" width="36" height="28" rx="4" fill="#040409" stroke="#6366f1" strokeWidth="1" />
                <text y="4" textAnchor="middle" fill="#818cf8" fontSize="9" fontWeight="bold" fontFamily="sans-serif">LIFT E</text>
              </g>
            </>
          )}

          {/* RENDER SHOPS ACCORDING TO FLOOR LEVEL */}
          {activeFloor === 1 &&
            currentFloorStores.map(store => {
              const isSelected = selectedStore?.id === store.id;
              return (
                <g
                  key={store.id}
                  transform={`translate(${store.x}, ${store.y})`}
                  className="cursor-pointer"
                  onClick={() => handleMapStoreClick(store.id)}
                >
                  {/* Glowing background for selected store */}
                  {isSelected && (
                    <rect
                      x="-65"
                      y="-40"
                      width="130"
                      height="80"
                      rx="12"
                      fill="#1e1b4b"
                      className="opacity-65"
                      stroke="#818cf8"
                      strokeWidth="2"
                      filter="url(#accentGlow)"
                    />
                  )}

                  {/* Boutiques Boundary Rect */}
                  <rect
                    x="-60"
                    y="-35"
                    width="120"
                    height="70"
                    rx="10"
                    fill={isSelected ? '#0b081c' : '#08080c'}
                    stroke={isSelected ? '#a5b4fc' : '#27272a'}
                    strokeWidth={isSelected ? '2' : '1.2'}
                    className="hover:stroke-indigo-400 hover:fill-zinc-900 transition-all duration-300"
                  />

                  {/* Store logo/icon and name */}
                  <text y="-10" textAnchor="middle" fontSize="24" className="select-none">{store.logo}</text>
                  <text y="15" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="bold" className="font-sans antialiased select-none">{store.name.split(' ')[0]}</text>
                  <text y="26" textAnchor="middle" fill="#818cf8" fontSize="8" className="font-mono tracking-widest uppercase select-none">{store.category}</text>
                </g>
              );
            })}

          {activeFloor === 2 &&
            currentFloorStores.map(store => {
              const isSelected = selectedStore?.id === store.id;
              return (
                <g
                  key={store.id}
                  transform={`translate(${store.x}, ${store.y})`}
                  className="cursor-pointer"
                  onClick={() => handleMapStoreClick(store.id)}
                >
                  {isSelected && (
                    <rect
                      x="-65"
                      y="-40"
                      width="130"
                      height="80"
                      rx="12"
                      fill="#1e1b4b"
                      className="opacity-65"
                      stroke="#818cf8"
                      strokeWidth="2"
                      filter="url(#accentGlow)"
                    />
                  )}

                  <rect
                    x="-60"
                    y="-35"
                    width="120"
                    height="70"
                    rx="10"
                    fill={isSelected ? '#0c0b24' : '#08080d'}
                    stroke={isSelected ? '#818cf8' : '#272733'}
                    strokeWidth={isSelected ? '2' : '1.2'}
                    className="hover:stroke-indigo-400 hover:fill-zinc-900 transition-all duration-300"
                  />

                  <text y="-10" textAnchor="middle" fontSize="24" className="select-none">{store.logo}</text>
                  <text y="15" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="bold" className="font-sans select-none">{store.name.split(' ')[0]}</text>
                  <text y="26" textAnchor="middle" fill="#a5b4fc" fontSize="8" className="font-mono tracking-widest uppercase select-none">{store.category}</text>
                </g>
              );
            })}

          {activeFloor === 3 &&
            currentFloorDining.map(spot => {
              const isSelected = selectedStore?.id === spot.id;
              return (
                <g
                  key={spot.id}
                  transform={`translate(${spot.x}, ${spot.y})`}
                  className="cursor-pointer"
                  onClick={() => handleMapStoreClick(spot.id)}
                >
                  {isSelected && (
                    <rect
                      x="-65"
                      y="-45"
                      width="130"
                      height="90"
                      rx="12"
                      fill="#1e1b4b"
                      className="opacity-65"
                      stroke="#06b6d4"
                      strokeWidth="2"
                      filter="url(#accentGlow)"
                    />
                  )}

                  <rect
                    x="-60"
                    y="-40"
                    width="120"
                    height="80"
                    rx="12"
                    fill={isSelected ? '#05161f' : '#070c0f'}
                    stroke={isSelected ? '#06b6d4' : '#1e293b'}
                    strokeWidth={isSelected ? '2' : '1.2'}
                    className="hover:stroke-cyan-500 hover:fill-zinc-900 transition-all duration-300"
                  />

                  {/* Dining Icon and Title */}
                  <text y="-14" textAnchor="middle" fontSize="28" className="select-none">{spot.icon}</text>
                  <text y="12" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="bold" className="font-sans select-none">{spot.name.split(' ')[0]}</text>
                  <text y="22" textAnchor="middle" fill="#06b6d4" fontSize="8" className="font-mono tracking-widest uppercase select-none">{spot.foodType.split(' ')[0]}</text>
                  
                  {/* Live wait-timer pill */}
                  <g transform="translate(0, 32)">
                    <rect x="-24" y="-7" width="48" height="14" rx="4" fill="#070a0e" stroke="#1e293b" strokeWidth="0.8" />
                    <text y="3" textAnchor="middle" fill="#14b8a6" fontSize="8" fontWeight="bold" fontFamily="monospace">{spot.waitTimeMinutes}m wait</text>
                  </g>
                </g>
              );
            })}

          {/* RENDER PATH INDIVIDUAL NAVIGATION NODES VISUALLY (IF MODE ACTIVE) */}
          {startNodeId &&
            activeFloorNodesList.map(node => (
              <circle
                key={node.id}
                cx={node.x}
                cy={node.y}
                r="3.5"
                fill={node.id === startNodeId ? '#10b981' : node.id === endNodeId ? '#e11d48' : '#3f3f46'}
                stroke="#18181b"
                strokeWidth="1"
                className={node.id === startNodeId || node.id === endNodeId ? 'animate-ping' : ''}
              />
            ))}

          {/* DYNAMIC SHORTEST PATH OVERLAY (Neon Laser line!) */}
          {route.length > 0 && (
            <>
              {/* Filter route nodes that belong to the active floor */}
              {(() => {
                const floorRoute = route.filter(n => n.floor === activeFloor);
                if (floorRoute.length < 2) return null;

                // Build SVG path data representation
                let pathD = `M ${floorRoute[0].x} ${floorRoute[0].y}`;
                for (let i = 1; i < floorRoute.length; i++) {
                  pathD += ` L ${floorRoute[i].x} ${floorRoute[i].y}`;
                }

                return (
                  <g>
                    {/* Shadow ambient glow line */}
                    <path
                      d={pathD}
                      fill="none"
                      stroke="#c5a059"
                      strokeWidth="9"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="opacity-30"
                      filter="url(#neonFilter)"
                    />
                    {/* Primary vector glowing laser thread */}
                    <path
                      d={pathD}
                      fill="none"
                      stroke="#ebd29b"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeDasharray="14 10"
                      className="animate-[dash_2.5s_linear_infinite]"
                      style={{
                        animation: 'dash 30s linear infinite',
                        strokeDashoffset: -20
                      }}
                    />
                    {/* Target Locator Beacon Ring */}
                    <circle
                      cx={floorRoute[floorRoute.length - 1].x}
                      cy={floorRoute[floorRoute.length - 1].y}
                      r="12"
                      fill="none"
                      stroke="#c5a059"
                      strokeWidth="2"
                      className="animate-[ping_1.8s_ease-out_infinite]"
                    />
                  </g>
                );
              })()}
            </>
          )}
        </svg>
      </div>

      {/* Cross-Floor Transits alerts */}
      {startNodeId && endNodeId && route.length > 0 && (() => {
        const startNode = NAVIGATION_NODES.find(n => n.id === startNodeId);
        const endNode = NAVIGATION_NODES.find(n => n.id === endNodeId);
        if (startNode && endNode && startNode.floor !== endNode.floor) {
          return (
            <div className="relative mt-4 p-3 bg-[#c5a059]/10 border border-[#c5a059]/30 rounded-lg text-xs text-[#c5a059] flex items-center gap-2 font-mono">
              <Zap className="w-4 h-4 text-[#ebd29b] animate-pulse" />
              <span>
                <strong>Cross-Floor Destination Detected:</strong> Take either the <strong>West Elevators</strong> or the <strong>East Glass Lift</strong> from Level 0{startNode.floor} to Level 0{endNode.floor} to proceed!
              </span>
            </div>
          );
        }
        return null;
      })()}

      {/* Selected Store Map Details Panel */}
      {selectedStore && (
        <div className="relative mt-5 p-4 bg-[#050505] border border-white/10 rounded-xl flex flex-col md:flex-row items-start justify-between gap-4 z-10">
          <div className="flex items-center gap-3">
            <span className="text-3xl bg-[#111111] p-2.5 rounded-lg border border-white/5">{selectedStore.logo}</span>
            <div>
              <h4 className="text-sm font-bold text-white flex items-center gap-2">
                {selectedStore.name}
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#111111] text-[#c5a059] border border-white/15">
                  Floor {selectedStore.floor}
                </span>
              </h4>
              <p className="text-xs text-[#e0e0e0]/70 mt-1 max-w-xl">{selectedStore.description}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 self-stretch md:self-auto justify-end">
            <button
              onClick={() => onTriggerAR(selectedStore.name)}
              className="px-3.5 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white border border-white/15 text-xs font-mono font-medium flex items-center gap-1.5 transition-all cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5" /> Launch AR Guide
            </button>
            <button
              id="btn-set-as-destination"
              onClick={() => {
                const node = NAVIGATION_NODES.find(n => n.id === `node_f${selectedStore.floor}_${selectedStore.id.split('_')[0]}`);
                if (node) {
                  setEndNodeId(node.id);
                }
              }}
              className="px-3.5 py-1.5 rounded-lg bg-[#c5a059] hover:bg-[#ebd29b] text-black text-xs font-mono font-bold flex items-center gap-1.5 transition-all cursor-pointer shadow-lg shadow-[#c5a059]/10"
            >
              <Navigation className="w-3.5 h-3.5" /> Route Path
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
