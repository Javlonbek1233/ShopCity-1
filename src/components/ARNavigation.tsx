import { useState, useEffect } from 'react';
import { STORES } from '../data/mallData';
import { Camera, Eye, X, Compass, Navigation2, ShieldAlert, Sparkles } from 'lucide-react';

interface ARNavigationProps {
  initialStoreName?: string;
  onClose: () => void;
}

export default function ARNavigation({ initialStoreName, onClose }: ARNavigationProps) {
  const [targetStoreName, setTargetStoreName] = useState(initialStoreName || STORES[0].name);
  const [distance, setDistance] = useState(45);
  const [systemLogs, setSystemLogs] = useState<string[]>([
    'Initializing Spatial Depth camera...',
    'Triangulating ultra-wideband anchors...',
    'Local visual odometry online. Floor plan matched!'
  ]);

  // Periodic visual updates simulating distance tracking decreasing
  useEffect(() => {
    const logInterval = setInterval(() => {
      const logs = [
        'Recalibrating drift vectors...',
        'Holographic pathway rendered.',
        'Matched indoor GPS precision to 0.15m.',
        'WiFi-Ranging anchor verified.'
      ];
      const randomLog = logs[Math.floor(Math.random() * logs.length)];
      setSystemLogs(prev => [randomLog, ...prev.slice(0, 2)]);
    }, 6000);

    const distInterval = setInterval(() => {
      setDistance(prev => {
        if (prev <= 3) return 45; // loop distance simulation
        return prev - 1;
      });
    }, 1500);

    return () => {
      clearInterval(logInterval);
      clearInterval(distInterval);
    };
  }, []);

  return (
    <div className="bg-[#050508] border border-zinc-800/80 rounded-2xl p-6 relative overflow-hidden text-white shadow-2xl h-[580px] flex flex-col justify-between">
      {/* Dynamic Simulated camera viewport */}
      <div className="absolute inset-0 bg-neutral-950 z-0">
        {/* Futuristic glowing hallway grid matrix using nested CSS patterns */}
        <div className="absolute inset-0 bg-[#0d0d12] bg-[linear-gradient(to_right,#151522_2px,transparent_2px),linear-gradient(to_bottom,#151522_2px,transparent_2px)] bg-[size:4rem_4rem] select-none" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-indigo-950/25 to-transparent pointer-events-none" />

        {/* Diagonal Perspective spatial vector floor representation (representing 3D depth corridors!) */}
        <svg className="absolute inset-0 w-full h-full opacity-35" viewBox="0 0 800 500" preserveAspectRatio="none">
          {/* Depth lines */}
          <line x1="400" y1="150" x2="-200" y2="600" stroke="#4f46e5" strokeWidth="2.5" />
          <line x1="400" y1="150" x2="1000" y2="600" stroke="#4f46e5" strokeWidth="2.5" />
          <line x1="400" y1="150" x2="400" y2="600" stroke="#3730a3" strokeWidth="1" strokeDasharray="5 5" />
          {/* Horizontal floor grid panels */}
          <path d="M 0,220 L 800,220 M 0,300 L 800,300 M 0,400 L 800,400 M 0,480 L 800,480" stroke="#4f46e5" strokeWidth="0.8" />
          
          {/* Animated pulsing target nodes */}
          <g transform="translate(400, 310)">
            <circle r="40" fill="none" stroke="#6366f1" strokeWidth="1" className="animate-[ping_4s_linear_infinite]" />
            <circle r="15" fill="none" stroke="#22d3ee" strokeWidth="1.5" className="animate-[ping_2s_ease-out_infinite]" />
            <circle r="6" fill="#22d3ee" />
          </g>
        </svg>

        {/* HUD static camera frames */}
        <div className="absolute top-5 left-5 w-8 h-8 border-t-2 border-l-2 border-indigo-400" />
        <div className="absolute top-5 right-5 w-8 h-8 border-t-2 border-r-2 border-indigo-400" />
        <div className="absolute bottom-5 left-5 w-8 h-8 border-b-2 border-l-2 border-indigo-400" />
        <div className="absolute bottom-5 right-5 w-8 h-8 border-b-2 border-r-2 border-indigo-400" />
      </div>

      {/* Title Controls Header */}
      <div className="relative z-10 flex items-center justify-between p-3.5 bg-zinc-950/80 border border-zinc-800 rounded-xl">
        <div className="flex items-center gap-2.5">
          <Camera className="w-5 h-5 text-indigo-400 animate-[pulse_1s_infinite]" />
          <div>
            <h3 className="text-sm font-bold tracking-tight">AR Indoors HUD Navigation</h3>
            <p className="text-[9px] text-zinc-400 font-mono tracking-widest uppercase">
              Holographic camera feed simulation • Active
            </p>
          </div>
        </div>

        <button
          onClick={onClose}
          className="p-1 px-2.5 rounded bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700 text-xs font-mono transition-all flex items-center gap-1"
        >
          <X className="w-4.5 h-4.5" /> Return Map
        </button>
      </div>

      {/* Floating Spatial Guidance HUD (Center) */}
      <div className="relative z-10 mx-auto text-center space-y-4 max-w-sm mt-8">
        {/* Nav direction pointer */}
        <div className="relative flex justify-center">
          <div className="w-20 h-20 rounded-full border border-indigo-500/30 flex items-center justify-center bg-black/50 backdrop-blur-md animate-[spin_20s_linear_infinite]">
            <Navigation2 className="w-10 h-10 text-cyan-400 transform -rotate-45" />
          </div>
          {/* Pulsing indicator core */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
        </div>

        {/* Target name and metric stats card */}
        <div className="bg-zinc-950/90 border border-zinc-800/80 p-4 rounded-xl shadow-2xl backdrop-blur-md">
          <span className="text-[9px] font-mono tracking-widest text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 px-2.5 py-0.5 rounded-full">
            REAL-TIME TARGET LOCKED
          </span>
          <h4 className="text-base font-bold text-white mt-1.5">{targetStoreName}</h4>
          
          <div className="flex items-center justify-center gap-4 mt-2 border-t border-zinc-900 pt-2.5 text-xs font-mono">
            <div>
              <span className="text-zinc-500 text-[10px] uppercase">Est. Distance</span>
              <p className="font-bold text-cyan-400 text-sm">{distance}m ahead</p>
            </div>
            <div className="w-px h-6 bg-zinc-900" />
            <div>
              <span className="text-zinc-500 text-[10px] uppercase">Instruction Vibe</span>
              <p className="font-bold text-emerald-400 text-sm">Walk Straight</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom status telemetry feed log ticker */}
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-4 items-end mt-4">
        {/* Destination quick selection bar */}
        <div className="md:col-span-5 bg-zinc-950/80 border border-zinc-800 rounded-xl p-3">
          <label className="text-zinc-400 text-[10px] font-mono uppercase tracking-wider block mb-1.5">
            Switch AR Dest
          </label>
          <select
            value={targetStoreName}
            onChange={(e) => {
              setTargetStoreName(e.target.value);
              setDistance(45); // reset simulated distance meter
            }}
            className="w-full bg-zinc-900 border border-zinc-800 text-white rounded-lg p-2 text-xs font-mono focus:outline-none"
          >
            {STORES.map((s) => (
              <option key={s.id} value={s.name}>
                {s.name}
              </option>
            ))}
          </select>
        </div>

        {/* Visual system diagnostics logs ticker */}
        <div className="md:col-span-7 bg-zinc-950/85 border border-zinc-800/80 p-3 rounded-xl">
          <div className="flex items-center gap-1.5 text-zinc-400 text-[9px] font-mono uppercase tracking-wider mb-1.5 border-b border-zinc-900 pb-1">
            <Compass className="w-3.5 h-3.5 text-indigo-400" /> Spatial Calibrator Diagnostics
          </div>

          <div className="h-10 overflow-hidden space-y-1 text-[10px] font-mono">
            {systemLogs.map((log, idx) => (
              <div key={idx} className="flex items-center gap-1.5 text-zinc-450 truncate">
                <span className="text-indigo-400 font-bold">&#62;&#62;</span>
                <span>{log}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
