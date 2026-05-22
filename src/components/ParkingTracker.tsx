import { useState } from 'react';
import { PARKING_DECK } from '../data/mallData';
import { ParkingSlot } from '../types';
import { BatteryCharging, Car, Check, Info, MapPin, Navigation, Compass, Sparkles } from 'lucide-react';

export default function ParkingTracker() {
  const [level, setLevel] = useState<'P1' | 'P2'>('P1');
  const [selectedSlot, setSelectedSlot] = useState<ParkingSlot | null>(null);
  const [savedSlotId, setSavedSlotId] = useState<string | null>(() => {
    return localStorage.getItem('shopcity_saved_parking') || null;
  });
  const [filterEV, setFilterEV] = useState(false);

  const handleSaveSpot = (slotId: string) => {
    if (savedSlotId === slotId) {
      localStorage.removeItem('shopcity_saved_parking');
      setSavedSlotId(null);
    } else {
      localStorage.setItem('shopcity_saved_parking', slotId);
      setSavedSlotId(slotId);
    }
  };

  // Filter parking slots based on level and EV filter
  const currentSlots = PARKING_DECK.filter((s) => {
    const matchLevel = s.level === level;
    const matchEV = filterEV ? s.isEVCharging : true;
    return matchLevel && matchEV;
  });

  // Calculate stats
  const totalSpots = PARKING_DECK.filter(s => s.level === level).length;
  const occupiedSpots = PARKING_DECK.filter(s => s.level === level && s.status === 'occupied').length;
  const freeSpots = totalSpots - occupiedSpots;
  const freeEVCharging = PARKING_DECK.filter(s => s.level === level && s.isEVCharging && s.status === 'free').length;

  const savedSlotObject = PARKING_DECK.find(s => s.id === savedSlotId);

  return (
    <div className="bg-[#080808] border border-white/10 rounded-2xl p-6 relative overflow-hidden shadow-2xl">
      {/* Background radial highlight */}
      <div className="absolute top-0 left-0 w-32 h-32 bg-[#c5a059]/5 rounded-full blur-3xl" />

      {/* Title Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-4 mb-6">
        <div>
          <h3 className="text-sm font-bold text-white flex items-center gap-1.5 font-serif uppercase tracking-widest">
            Car Parking Tracker
          </h3>
          <p className="text-[10px] text-zinc-400 font-mono tracking-wider uppercase mt-0.5">
            Smart IoT Sensor Lot • Live Occupation Map
          </p>
        </div>

        {/* Saved Slot info card */}
        {savedSlotObject ? (
          <div className="px-3 py-1.5 rounded-lg bg-emerald-950/40 border border-emerald-500/20 text-emerald-400 text-xs font-mono flex items-center gap-2">
            <Check className="w-4 h-4 text-emerald-400" />
            <span>My Spot:</span>
            <strong>Level {savedSlotObject.level} • Zone {savedSlotObject.zone}-{savedSlotObject.number}</strong>
          </div>
        ) : (
          <div className="px-3 py-1.5 rounded-lg bg-[#050505] border border-white/5 text-xs text-zinc-500 font-mono">
            No Saved Parking Spot. Select below to log:
          </div>
        )}
      </div>

      {/* Control Rail */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 mb-6">
        {/* Toggle level switcher */}
        <div className="md:col-span-4 flex items-center gap-1.5 p-1 bg-[#111111] rounded-xl border border-white/5 self-start">
          <button
            onClick={() => setLevel('P1')}
            className={`flex-1 py-2 px-4 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
              level === 'P1'
                ? 'bg-[#c5a059] text-black shadow font-bold'
                : 'text-zinc-400 hover:text-white hover:bg-black/40'
            }`}
          >
            Level P1 (Valet & VIP)
          </button>
          <button
            onClick={() => setLevel('P2')}
            className={`flex-1 py-2 px-4 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
              level === 'P2'
                ? 'bg-[#c5a059] text-black shadow font-bold'
                : 'text-zinc-400 hover:text-white hover:bg-black/40'
            }`}
          >
            Level P2 (General Decks)
          </button>
        </div>

        {/* Stats summary panel inside */}
        <div className="md:col-span-5 grid grid-cols-3 gap-2 bg-[#050505] border border-white/5 p-2 rounded-xl text-center text-xs font-mono">
          <div className="p-1">
            <div className="text-zinc-550 text-[9px] uppercase tracking-wider font-bold">Free Lots</div>
            <div className="font-bold text-emerald-400">{freeSpots} spots</div>
          </div>
          <div className="p-1 border-x border-white/5">
            <div className="text-zinc-550 text-[9px] uppercase tracking-wider font-bold">Occupied</div>
            <div className="font-bold text-zinc-400">{occupiedSpots} / {totalSpots}</div>
          </div>
          <div className="p-1">
            <div className="text-zinc-550 text-[9px] uppercase tracking-wider font-bold">EV Slots</div>
            <div className="font-bold text-cyan-405">{freeEVCharging} available</div>
          </div>
        </div>

        {/* Toggles filters */}
        <div className="md:col-span-3 flex items-center justify-start md:justify-end gap-2 text-xs font-mono text-zinc-300">
          <label className="flex items-center gap-2 cursor-pointer bg-[#050505] p-2.5 rounded-xl border border-white/5 w-full md:w-auto hover:border-white/10 transition-colors">
            <input
              type="checkbox"
              checked={filterEV}
              onChange={() => setFilterEV(!filterEV)}
              className="accent-[#c5a059] rounded bg-[#111111] border-white/10"
            />
            <span>Filter fast-EV charger lots only</span>
          </label>
        </div>
      </div>

      {/* Visual interactive Lot Map Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        {/* Dynamic map visual grid board */}
        <div className="md:col-span-8 bg-[#050505]/40 border border-white/10 rounded-xl p-6 relative overflow-x-auto select-none">
          {/* Layout Row labels */}
          <div className="min-w-[550px] space-y-8">
            {/* ROW A slots representation */}
            <div>
              <span className="text-xs font-mono font-bold text-[#c5a059] bg-[#111111] px-2.5 py-1 border border-white/10 rounded mb-3 inline-block">ROW ZONE A (Vanguard VIP Zone)</span>
              <div className="grid grid-cols-6 gap-3 pt-1">
                {currentSlots.filter(s => s.zone === 'A').map((slot) => {
                  const isOccupied = slot.status === 'occupied';
                  const isSaved = savedSlotId === slot.id;
                  const isSelected = selectedSlot?.id === slot.id;

                  return (
                    <div
                      key={slot.id}
                      onClick={() => setSelectedSlot(slot)}
                      className={`relative border p-4 rounded-xl flex flex-col items-center justify-between aspect-square cursor-pointer transition-all duration-300 ${
                        isSaved
                          ? 'bg-emerald-950/40 border-emerald-500/80 text-emerald-400 glow-emerald'
                          : isSelected
                          ? 'bg-[#c5a059]/10 border-[#c5a059] text-white'
                          : isOccupied
                          ? 'bg-red-950/20 border-red-950/40 text-zinc-600'
                          : 'bg-[#111111]/40 border-white/5 hover:border-white/15 text-zinc-400'
                      }`}
                    >
                      <span className="text-[9px] font-mono tracking-wider">A-0{slot.number}</span>
                      
                      {slot.isEVCharging && (
                        <BatteryCharging className={`w-3.5 h-3.5 absolute top-1 right-1 ${
                          isOccupied ? 'text-zinc-650' : 'text-[#c5a059]'
                        }`} />
                      )}

                      <Car className={`w-6 h-6 mt-1.5 transition-colors ${
                        isSaved
                          ? 'text-emerald-400'
                          : isOccupied
                          ? 'text-red-500/80'
                          : 'text-zinc-600'
                      }`} />

                      <div className="mt-1">
                        <span className={`text-[8px] font-mono font-bold uppercase ${
                          isOccupied ? 'text-red-450' : 'text-emerald-400'
                        }`}>
                          {isOccupied ? 'Occupied' : 'Free'}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* ROW B & C slots representation */}
            <div>
              <span className="text-xs font-mono font-bold text-[#c5a059] bg-[#111111] px-2.5 py-1 border border-white/10 rounded mb-3 inline-block font-sans">ROW ZONE B & C (Centurion Valet Deck)</span>
              <div className="grid grid-cols-6 gap-3 pt-1">
                {currentSlots.filter(s => s.zone !== 'A').slice(0, 12).map((slot) => {
                  const isOccupied = slot.status === 'occupied';
                  const isSaved = savedSlotId === slot.id;
                  const isSelected = selectedSlot?.id === slot.id;

                  return (
                    <div
                      key={slot.id}
                      onClick={() => setSelectedSlot(slot)}
                      className={`relative border p-4 rounded-xl flex flex-col items-center justify-between aspect-square cursor-pointer transition-all duration-300 ${
                        isSaved
                          ? 'bg-emerald-950/40 border-emerald-500/80 text-emerald-400'
                          : isSelected
                          ? 'bg-[#c5a059]/10 border-[#c5a059] text-white'
                          : isOccupied
                          ? 'bg-red-950/20 border-red-950/40 text-zinc-650'
                          : 'bg-[#111111]/40 border-white/5 hover:border-white/15 text-zinc-400'
                      }`}
                    >
                      <span className="text-[9px] font-mono tracking-wider">{slot.zone}-0{slot.number}</span>

                      {slot.isEVCharging && (
                        <BatteryCharging className={`w-3.5 h-3.5 absolute top-1 right-1 ${
                          isOccupied ? 'text-zinc-650' : 'text-[#c5a059]'
                        }`} />
                      )}

                      <Car className={`w-6 h-6 mt-1.5 transition-colors ${
                        isSaved ? 'text-emerald-400' : isOccupied ? 'text-red-500/60' : 'text-zinc-600'
                      }`} />

                      <div className="mt-1">
                        <span className={`text-[8px] font-mono font-bold uppercase ${
                          isOccupied ? 'text-red-400' : 'text-emerald-400'
                        }`}>
                          {isOccupied ? 'Occupied' : 'Free'}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Right side Detail Inspector */}
        <div className="md:col-span-4 h-full">
          {selectedSlot ? (
            <div className="bg-[#050505] border border-white/10 rounded-xl p-5 flex flex-col justify-between h-full space-y-4">
              <div className="space-y-3">
                <span className="text-[9px] font-mono font-medium text-[#c5a059] border border-[#c5a059]/25 px-2 py-0.5 rounded-full bg-[#c5a059]/5">
                  LOT SENSOR DETAILS
                </span>

                <h4 className="text-base font-bold text-white tracking-tight flex items-center gap-1.5 font-sans">
                  Spot {selectedSlot.zone}-0{selectedSlot.number}
                </h4>

                <div className="space-y-2 text-xs text-zinc-450 font-mono">
                  <div className="flex justify-between border-b border-white/5 pb-1.5">
                    <span>Parking Deck:</span>
                    <strong className="text-white">Level {selectedSlot.level}</strong>
                  </div>
                  <div className="flex justify-between border-b border-white/5 pb-1.5">
                    <span>Electric Station:</span>
                    <strong className={selectedSlot.isEVCharging ? 'text-[#c5a059]' : 'text-zinc-500'}>
                      {selectedSlot.isEVCharging ? 'Fast EV Charger' : 'None'}
                    </strong>
                  </div>
                  <div className="flex justify-between border-b border-white/5 pb-1.5">
                    <span>Sensor Status:</span>
                    <strong className={selectedSlot.status === 'free' ? 'text-emerald-400' : 'text-red-400'}>
                      {selectedSlot.status === 'free' ? 'Vacant / Free' : 'Occupied'}
                    </strong>
                  </div>
                </div>

                <div className="p-3 bg-white/5 border border-white/10 rounded-lg text-[11px] text-zinc-400 flex items-start gap-2">
                  <Info className="w-4 h-4 text-[#c5a059] shrink-0 mt-0.5" />
                  <p className="leading-normal">
                    Parking slots near elevators take approximately <strong>1 min walk</strong> to reach main lobby doors of level 01.
                  </p>
                </div>
              </div>

              {/* Saved Spot configuration details button */}
              <button
                onClick={() => handleSaveSpot(selectedSlot.id)}
                id="btn-save-parking-spot"
                className={`w-full py-2.5 rounded-xl text-xs font-mono font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                  savedSlotId === selectedSlot.id
                    ? 'bg-emerald-600 hover:bg-emerald-500 text-white shadow shadow-emerald-500/10'
                    : 'bg-[#c5a059] hover:bg-[#ebd29b] text-black shadow-lg shadow-[#c5a059]/15'
                }`}
              >
                <Compass className="w-4 h-4" />
                {savedSlotId === selectedSlot.id ? 'Unmark saved Spot' : 'Set as My Parking Spot'}
              </button>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center bg-[#050505] border border-white/10 rounded-xl p-8 text-center h-[320px]">
              <Car className="w-10 h-10 text-zinc-800 mb-2" />
              <p className="text-xs text-zinc-450 mb-1">Lot Slot Inspector is empty</p>
              <p className="text-[10px] text-zinc-550 font-mono">Select any bay on the parking floor grids to log metrics or mark your car slot</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
