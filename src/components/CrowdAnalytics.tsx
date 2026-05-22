import { useState, useEffect } from 'react';
import { AreaChart, Users, Clock, Flame, ShieldAlert, Sparkles, Zap, RefreshCw } from 'lucide-react';

interface CrowdData {
  activeGuests: number;
  parkingOccupancyP1: number;
  parkingOccupancyP2: number;
  busiestStore: string;
  busiestZone: string;
  hourlyForecast: { hour: string; count: number }[];
  storeQueueTimes: Record<string, number>;
}

export default function CrowdAnalytics() {
  const [data, setData] = useState<CrowdData | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshes, setRefreshes] = useState(0);

  useEffect(() => {
    let active = true;
    async function fetchAnalytics() {
      try {
        const response = await fetch('/api/crowd-analytics');
        if (response.ok && active) {
          const json = await response.json();
          setData(json);
        }
      } catch (err) {
        console.error('Error fetching crowd updates:', err);
      } finally {
        if (active) setLoading(false);
      }
    }
    fetchAnalytics();

    return () => {
      active = false;
    };
  }, [refreshes]);

  // Periodic random guest counter flicker
  useEffect(() => {
    if (!data) return;
    const interval = setInterval(() => {
      setData((prev) => {
        if (!prev) return prev;
        const change = Math.floor(Math.random() * 7) - 3; // fluctuate +/- 3
        return {
          ...prev,
          activeGuests: Math.max(1000, prev.activeGuests + change)
        };
      });
    }, 4000);

    return () => clearInterval(interval);
  }, [data]);

  if (loading || !data) {
    return (
      <div className="bg-[#0b0c10]/95 border border-zinc-800/80 rounded-2xl p-8 text-center animate-pulse">
        <Users className="w-8 h-8 text-indigo-400 mx-auto mb-2 animate-bounce" />
        <p className="text-sm text-zinc-400 font-mono">Syncing ShopCity Crowd Sensors...</p>
      </div>
    );
  }

  // Calculate coordinates for a custom SVG line chart of peak forecasts
  const chartHeight = 140;
  const chartWidth = 500;
  const maxCount = Math.max(...data.hourlyForecast.map(f => f.count));
  const points = data.hourlyForecast.map((f, idx) => {
    const x = (idx / (data.hourlyForecast.length - 1)) * chartWidth;
    const y = chartHeight - (f.count / maxCount) * (chartHeight - 20);
    return `${x},${y}`;
  }).join(' ');

  return (
    <div className="bg-[#0b0c10]/95 border border-zinc-800/80 rounded-2xl p-6 relative overflow-hidden shadow-2xl">
      {/* Title Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-800/70 pb-4 mb-6">
        <div>
          <h3 className="text-sm font-bold text-white flex items-center gap-1.5">
            📈 Live Crowd Intelligence & IoT Telemetry
          </h3>
          <p className="text-[10px] text-zinc-400 font-mono tracking-wider uppercase mt-0.5">
            Real-Time Occupancy Analytics • Heatmaps
          </p>
        </div>

        <button
          onClick={() => setRefreshes(prev => prev + 1)}
          className="px-3 py-1.5 rounded-lg bg-zinc-950 border border-zinc-900 hover:bg-zinc-900 hover:border-zinc-800 text-[10px] font-mono text-zinc-400 hover:text-white flex items-center gap-1.5 transition-all self-start sm:self-auto"
        >
          <RefreshCw className="w-3.5 h-3.5" /> Re-sync Sensors
        </button>
      </div>

      {/* Hero Stats Layout */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-zinc-950 p-4 border border-zinc-900 rounded-xl">
          <div className="flex items-center gap-2 text-zinc-500 text-[10px] uppercase font-mono mb-2">
            <Users className="w-4 h-4 text-indigo-400" /> Currently in Building
          </div>
          <p className="text-2xl font-bold font-mono text-white tracking-tight animate-[pulse_3s_infinite]">
            {data.activeGuests.toLocaleString()}
          </p>
          <span className="text-[9px] font-mono text-emerald-400">● LIVE OCCUPATION UPDATING</span>
        </div>

        <div className="bg-zinc-950 p-4 border border-zinc-900 rounded-xl">
          <div className="flex items-center gap-2 text-zinc-500 text-[10px] uppercase font-mono mb-2">
            <Flame className="w-4 h-4 text-amber-500" /> Hottest Peak Sector
          </div>
          <p className="text-sm font-bold text-zinc-200 mt-1 truncate">
            {data.busiestZone}
          </p>
          <span className="text-[9px] font-mono text-amber-400">92% Sector Density</span>
        </div>

        <div className="bg-zinc-950 p-4 border border-zinc-900 rounded-xl">
          <div className="flex items-center gap-2 text-zinc-500 text-[10px] uppercase font-mono mb-2">
            <Clock className="w-4 h-4 text-teal-400" /> Busiest Lounge wait
          </div>
          <p className="text-2xl font-bold font-mono text-teal-400">
            {data.storeQueueTimes.burger_lab} min
          </p>
          <span className="text-[9px] font-mono text-zinc-400">The Burger Molecular Lab</span>
        </div>

        <div className="bg-zinc-950 p-4 border border-zinc-900 rounded-xl">
          <div className="flex items-center gap-2 text-zinc-500 text-[10px] uppercase font-mono mb-2">
            <ShieldAlert className="w-4 h-4 text-indigo-400" /> Parking Load Status
          </div>
          <p className="text-sm font-bold text-zinc-200 mt-1">
            VIP [P1]: {data.parkingOccupancyP1}% • Gen [P2]: {data.parkingOccupancyP2}%
          </p>
          <span className="text-[9px] font-mono text-indigo-400">Overall Parking: Heavy</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Custom SVG Peak Chart Column */}
        <div className="lg:col-span-7 bg-zinc-950 border border-zinc-900 rounded-xl p-5 flex flex-col justify-between">
          <div>
            <span className="text-[10px] font-mono font-medium text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded-full bg-emerald-500/5">
              OCCUPANCY TREND BY HOUR
            </span>
            <h4 className="text-sm font-bold text-white mt-3">Daily Footfall Projected Wave Grid</h4>
            <p className="text-xs text-zinc-400 mt-0.5 font-sans">
              Shows projection curves utilizing infrared sensors located in smart corridor archways.
            </p>
          </div>

          {/* SVG Vector Line Chart */}
          <div className="relative overflow-x-auto overflow-y-hidden select-none py-3 pr-2">
            <svg viewBox={`0 0 ${chartWidth} ${chartHeight}`} className="w-full h-auto min-w-[340px]">
              {/* Grid lines */}
              <line x1="0" y1="20" x2={chartWidth} y2="20" stroke="#18181b" strokeWidth="1" strokeDasharray="5 5" />
              <line x1="0" y1="60" x2={chartWidth} y2="60" stroke="#18181b" strokeWidth="1" strokeDasharray="5 5" />
              <line x1="0" y1="100" x2={chartWidth} y2="100" stroke="#18181b" strokeWidth="1" strokeDasharray="5 5" />
              <line x1="0" y1={chartHeight} x2={chartWidth} y2={chartHeight} stroke="#27272a" strokeWidth="1" />

              {/* Glowing chart fill vector */}
              <path
                d={`M 0,${chartHeight} L ${points} L ${chartWidth},${chartHeight} Z`}
                fill="url(#chartGrad)"
                className="opacity-15"
              />

              {/* Primary laser stroke vector */}
              <path
                d={`M ${points}`}
                fill="none"
                stroke="#6366f1"
                strokeWidth="2.5"
                className="drop-shadow-[0_0_8px_#6366f1]"
              />

              {/* Data points anchor rings */}
              {data.hourlyForecast.map((f, idx) => {
                const x = (idx / (data.hourlyForecast.length - 1)) * chartWidth;
                const y = chartHeight - (f.count / maxCount) * (chartHeight - 20);

                return (
                  <g key={idx}>
                    <circle cx={x} cy={y} r="3" fill="#ffffff" />
                    <circle cx={x} cy={y} r="6" fill="none" stroke="#6366f1" strokeWidth="1" />
                    <text x={x} y={chartHeight + 20} textAnchor="middle" fill="#88888b" fontSize="8" fontFamily="monospace">
                      {f.hour}
                    </text>
                  </g>
                );
              })}

              <defs>
                <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#6366f1" />
                  <stop offset="100%" stopColor="#1e1b4b" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        </div>

        {/* Live Wait Times side list Column */}
        <div className="lg:col-span-5 bg-zinc-950 border border-zinc-900 rounded-xl p-5 space-y-4">
          <h4 className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider">
            Smart Queue Wait Times Directory
          </h4>

          <div className="space-y-3 font-mono text-xs">
            {Object.entries(data.storeQueueTimes).map(([storeId, minutes]) => {
              const minNum = minutes as number;
              const isBusy = minNum > 14;
              const isModerate = minNum > 7 && minNum <= 14;

              return (
                <div key={storeId} className="flex items-center justify-between p-2.5 bg-zinc-900/40 border border-zinc-900/60 rounded-xl">
                  <span className="text-zinc-300 font-sans font-bold capitalize">
                    {storeId.replace('_', ' ')}
                  </span>
                  
                  <div className="flex items-center gap-2">
                    <span className={`w-2 h-2 rounded-full ${
                      isBusy ? 'bg-red-500' : isModerate ? 'bg-amber-500' : 'bg-emerald-500'
                    }`} />
                    <span className={`${
                      isBusy ? 'text-red-400 font-bold' : isModerate ? 'text-amber-400' : 'text-emerald-400'
                    }`}>
                      {minutes} mins
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
