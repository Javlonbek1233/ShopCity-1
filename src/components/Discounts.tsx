import { useState } from 'react';
import { DEALS } from '../data/mallData';
import { Deal } from '../types';
import { Award, Check, Copy, KeyRound, Printer, QrCode, Ticket, Sparkles } from 'lucide-react';

interface DiscountsProps {
  onSelectStoreById: (storeId: string) => void;
}

export default function Discounts({ onSelectStoreById }: DiscountsProps) {
  const [claimedDeals, setClaimedDeals] = useState<string[]>([]);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [showQrModal, setShowQrModal] = useState<string | null>(null);

  const handleClaim = (dealId: string) => {
    if (claimedDeals.includes(dealId)) {
      // Unclaim
      setClaimedDeals(prev => prev.filter(id => id !== dealId));
    } else {
      setClaimedDeals(prev => [...prev, dealId]);
    }
  };

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  return (
    <div className="bg-[#0b0c10]/95 border border-zinc-800/80 rounded-2xl p-6 relative overflow-hidden shadow-2xl">
      {/* Visual top mesh stripe */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-505/10 rounded-full blur-2xl" />

      {/* Title Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-zinc-805/70 pb-4 mb-6">
        <div>
          <h3 className="text-sm font-bold text-white flex items-center gap-1.5">
            🎫 ShopCity Smart VIP Pass & Deals
          </h3>
          <p className="text-[10px] text-zinc-400 font-mono tracking-wider uppercase mt-0.5">
            Active Boutique Coupons • Wallet Integrations
          </p>
        </div>

        {/* Saved tickets counts */}
        <div className="px-3 py-1.5 rounded-lg bg-zinc-950/80 border border-zinc-900 text-[11px] font-mono flex items-center gap-2">
          <Ticket className="w-4 h-4 text-indigo-400" />
          <span className="text-zinc-400">Claimed Rewards:</span>
          <span className="text-emerald-400 font-bold">{claimedDeals.length} vps</span>
        </div>
      </div>

      {/* Grid containing Coupon cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {DEALS.map((deal) => {
          const isClaimed = claimedDeals.includes(deal.id);
          const isGucci = deal.storeId === 'gucci';
          const isApple = deal.storeId === 'apple';

          return (
            <div
              key={deal.id}
              className={`relative bg-zinc-950 border rounded-2xl p-5 overflow-hidden flex flex-col justify-between transition-all duration-300 ${
                isClaimed
                  ? 'border-emerald-505/50 shadow-lg shadow-emerald-505/5'
                  : 'border-zinc-900 hover:border-zinc-800'
              }`}
            >
              {/* Ticket cut-outs on left/right for classic coupon feel */}
              <div className="absolute top-1/2 -left-3 w-6 h-6 rounded-full bg-[#0a0a0d] border-r border-zinc-900 -translate-y-1/2" />
              <div className="absolute top-1/2 -right-3 w-6 h-6 rounded-full bg-[#0a0a0d] border-l border-zinc-900 -translate-y-1/2" />

              <div className="space-y-3 pb-4 border-b border-dashed border-zinc-900">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono text-zinc-500 uppercase font-medium">{deal.category}</span>
                  <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full ${
                    isGucci ? 'bg-amber-500/15 text-amber-400 border border-amber-500/20' : isApple ? 'bg-indigo-500/15 text-indigo-400 border border-indigo-500/20' : 'bg-pink-500/10 text-pink-400'
                  }`}>
                    {deal.discountRate}
                  </span>
                </div>

                <div>
                  <h4 className="text-sm font-bold text-white tracking-tight">{deal.title}</h4>
                  <button
                    onClick={() => onSelectStoreById(deal.storeId)}
                    className="text-[11px] font-mono text-indigo-400 mt-1 hover:text-white transition-all flex items-center gap-1 block"
                  >
                    Boutique: {deal.storeName}
                  </button>
                  <p className="text-xs text-zinc-400 mt-2 font-sans line-clamp-2 leading-relaxed">
                    {deal.description}
                  </p>
                </div>
              </div>

              {/* Bottom section showing voucher claiming code */}
              <div className="pt-4 flex flex-col gap-3">
                <div className="flex items-center justify-between gap-2.5 bg-zinc-900/60 p-2 rounded-xl border border-zinc-900/40">
                  <span className="text-[10px] font-mono text-zinc-500">CODE</span>
                  <span className="text-xs font-mono font-bold text-white select-all">{deal.code}</span>
                  
                  <button
                    onClick={() => handleCopyCode(deal.code)}
                    className="p-1 px-2 bg-zinc-950 text-[10px] rounded hover:bg-zinc-800 text-zinc-400 hover:text-white font-mono flex items-center gap-1 transition-all"
                  >
                    {copiedCode === deal.code ? <Check className="w-3 H-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                    {copiedCode === deal.code ? 'Copied' : 'Copy'}
                  </button>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <span className="text-[9px] font-mono text-zinc-500 uppercase">{deal.expiry}</span>

                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => setShowQrModal(deal.code)}
                      className="p-1.5 bg-zinc-900 hover:bg-zinc-850 border border-zinc-800 hover:border-zinc-700 text-zinc-400 hover:text-white rounded-lg transition-all"
                      title="Generate Scan QR Code"
                    >
                      <QrCode className="w-3.5 h-3.5" />
                    </button>

                    <button
                      onClick={() => handleClaim(deal.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold flex items-center gap-1 transition-all ${
                        isClaimed
                          ? 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-md shadow-emerald-500/10'
                          : 'bg-zinc-900 hover:bg-zinc-800 text-zinc-300'
                      }`}
                    >
                      {isClaimed && <Check className="w-3.5 h-3.5 text-white animate-pulse" />}
                      {isClaimed ? 'Added VIP' : 'Add to VIP'}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* QR Code Virtual scanning modal overlay */}
      {showQrModal && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50 backdrop-blur-sm animate-fade-in">
          <div className="bg-zinc-950 border border-zinc-800 p-6 rounded-2xl max-w-xs w-full text-center space-y-4">
            <span className="text-indigo-400 font-mono text-xs uppercase block tracking-wider font-bold">VIP SMART PASS SCRIP</span>
            
            <h4 className="text-sm font-bold text-white">Scannable Code Token</h4>
            
            {/* Visual scan frame */}
            <div className="w-40 h-40 bg-white p-3.5 mx-auto rounded-xl flex items-center justify-center relative shadow-xl">
              {/* Fake QR bars */}
              <div className="w-full h-full bg-[linear-gradient(45deg,#000_25%,transparent_25%),linear-gradient(-45deg,#000_25%,transparent_25%),linear-gradient(45deg,transparent_75%,#000_75%),linear-gradient(-45deg,transparent_75%,#000_75%)] bg-[size:16px_16px] opacity-75" />
              {/* Floating scanner bar */}
              <div className="absolute top-1 left-1 right-1 h-0.5 bg-emerald-400 animate-[bounce_2s_infinite]" />
            </div>

            <div className="text-xs font-mono text-zinc-400 bg-zinc-900 p-2 rounded-lg truncate">
              {showQrModal}
            </div>

            <p className="text-[10px] text-zinc-500 leading-normal">
              Scan this holographic voucher directly at boutique check-out terminals to deduct custom smart pass discounts.
            </p>

            <button
              onClick={() => setShowQrModal(null)}
              className="w-full py-2 bg-zinc-900 hover:bg-zinc-800 text-white rounded-xl text-xs font-mono font-medium transition-all"
            >
              Close Scrip
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
