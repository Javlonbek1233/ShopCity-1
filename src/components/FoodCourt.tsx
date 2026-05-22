import { useState } from 'react';
import { DINING_SPOTS } from '../data/mallData';
import { DiningSpot } from '../types';
import { Clock, Users, ArrowUpRight, Award, ChevronDown, CheckCircle, Smartphone } from 'lucide-react';

export default function FoodCourt() {
  const [activeDining, setActiveDining] = useState<DiningSpot>(DINING_SPOTS[0]);
  const [queuedSpotId, setQueuedSpotId] = useState<string | null>(null);
  const [ticketNumber, setTicketNumber] = useState<string | null>(null);

  const handleJoinQueue = (spotId: string) => {
    setQueuedSpotId(spotId);
    // Generate simple cyber queue number
    const num = Math.floor(100 + Math.random() * 900);
    setTicketNumber(`QR-${num}-QS`);
  };

  return (
    <div className="bg-[#080808] border border-white/10 rounded-2xl p-6 relative overflow-hidden shadow-2xl">
      {/* Food court Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 border-b border-white/10 pb-4">
        <div>
          <h3 className="text-sm font-bold text-white flex items-center gap-1.5 font-serif uppercase tracking-widest">
            🍲 Sky Grand Food Court & Smart Dining
          </h3>
          <p className="text-[10px] text-zinc-400 font-mono tracking-wider uppercase mt-0.5">
            Level 03 Cloud Dining Hub • Live Queue Tracker & Menus
          </p>
        </div>

        {/* Global stats summary */}
        <div className="flex items-center gap-4 bg-[#050505] p-2 border border-white/10 rounded-xl text-xs font-mono">
          <div className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-[#c5a059]" />
            <span className="text-[#e0e0e0]/60">Avg. Wait:</span>
            <span className="text-emerald-400 font-bold">14m</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Users className="w-3.5 h-3.5 text-[#c5a059]" />
            <span className="text-[#e0e0e0]/60">Tables Free:</span>
            <span className="text-teal-400 font-bold">42%</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left column: List of food providers */}
        <div className="lg:col-span-5 space-y-3">
          <h4 className="text-[9px] font-mono text-zinc-550 uppercase tracking-[0.15em] mb-2 font-bold">Artisanal Dining Options</h4>
          {DINING_SPOTS.map((spot) => {
            const isSelected = activeDining.id === spot.id;
            const isPeopleBusy = spot.crowdLevel === 'high';
            const isMediumBusy = spot.crowdLevel === 'medium';

            return (
              <div
                key={spot.id}
                onClick={() => setActiveDining(spot)}
                className={`p-4 rounded-xl border transition-all duration-300 cursor-pointer flex items-center justify-between ${
                  isSelected
                    ? 'bg-[#c5a059]/15 border-[#c5a059] text-white'
                    : 'bg-[#121212]/40 border-white/5 text-zinc-400 hover:border-white/15 hover:bg-[#111111]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl bg-[#050505] p-2 rounded-lg border border-white/5">{spot.icon}</span>
                  <div>
                    <h5 className="text-sm font-bold text-white">{spot.name}</h5>
                    <p className="text-xs text-zinc-405 mt-0.5">{spot.foodType}</p>
                    <div className="flex items-center gap-2 mt-1.5 text-[10px] font-mono">
                      <span className={`px-2 py-0.5 rounded-full ${
                        isPeopleBusy ? 'bg-red-500/10 text-red-400' : isMediumBusy ? 'bg-amber-500/10 text-amber-400' : 'bg-green-500/10 text-green-400'
                      }`}>
                        Crowd: {spot.crowdLevel}
                      </span>
                      <span className="text-zinc-500">•</span>
                      <span className="text-[#c5a059]">★ {spot.rating}</span>
                    </div>
                  </div>
                </div>

                <div className="text-right flex flex-col items-end">
                  <span className="text-xs font-mono font-bold text-white">{spot.waitTimeMinutes} Min</span>
                  <span className="text-[9px] font-mono text-zinc-550 uppercase">Wait Time</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-zinc-500 mt-1" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Right column: Menu and smart queuing slots */}
        <div className="lg:col-span-7 col-span-1">
          <div className="bg-[#050505]/40 border border-white/10 rounded-xl p-5 space-y-5">
            {/* Header info about the chosen spot */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
              <div className="flex items-center gap-3.5">
                <span className="text-3xl">{activeDining.icon}</span>
                <div>
                  <h4 className="text-base font-bold text-white flex items-center gap-2">
                    {activeDining.name}
                  </h4>
                  <p className="text-xs text-zinc-400">Popular Plate: <strong className="text-[#c5a059]">{activeDining.popularItem}</strong></p>
                </div>
              </div>

              {queuedSpotId === activeDining.id ? (
                <div className="px-3.5 py-1.5 rounded-lg bg-green-500/10 border border-green-500/30 text-green-400 text-xs font-mono flex items-center gap-1.5">
                  <CheckCircle className="w-4 h-4 text-green-400" /> Queued Ticket: {ticketNumber}
                </div>
              ) : (
                <button
                  onClick={() => handleJoinQueue(activeDining.id)}
                  className="px-4 py-2 bg-[#c5a059] hover:bg-[#ebd29b] text-black rounded-lg text-xs font-mono font-bold transition-all shadow-lg shadow-[#c5a059]/15 cursor-pointer"
                >
                  Join Queuing Lane (Get Pass)
                </button>
              )}
            </div>

            {/* Mobile virtual ticket (if joined) */}
            {queuedSpotId === activeDining.id && (
              <div className="p-4 bg-gradient-to-r from-green-950/20 via-[#111111] to-[#111111] border border-green-500/20 rounded-xl flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <Smartphone className="w-8 h-8 text-green-400" strokeWidth={1} />
                  <div>
                    <h5 className="text-xs font-mono font-bold text-white flex items-center gap-1.5">
                      SMART FOOD PASS ACTIVATED
                    </h5>
                    <p className="text-[11px] text-zinc-400 mt-0.5">
                      Your position is #4. Expect pick-up notification on mobile.
                    </p>
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-xs font-mono text-zinc-550">Ticket Box</div>
                  <div className="text-sm font-mono font-bold text-green-400">{ticketNumber}</div>
                </div>
              </div>
            )}

            {/* Menu options list */}
            <div>
              <h5 className="text-[9px] font-mono text-zinc-550 uppercase tracking-[0.15em] mb-3 font-bold">Molecular Gastronomy Menu</h5>
              <div className="divide-y divide-white/5 space-y-3.5">
                {activeDining.menu.map((dish, i) => (
                  <div key={i} className="pt-3.5 flex items-start justify-between gap-4 first:pt-0">
                    <div>
                      <h6 className="text-sm font-bold text-white flex items-center gap-2">
                        {dish.name}
                        {i === 0 && (
                          <span className="text-[9px] font-mono text-black border border-transparent px-1.5 py-0.5 rounded bg-[#c5a059] font-bold uppercase">
                            Signature
                          </span>
                        )}
                      </h6>
                      <p className="text-xs text-zinc-400 mt-1">{dish.description}</p>
                    </div>

                    <span className="text-xs font-bold font-mono text-[#c5a059] bg-[#111111] px-3 py-1 rounded-lg border border-white/5">
                      {dish.price}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
