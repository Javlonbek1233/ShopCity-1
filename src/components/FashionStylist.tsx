import { useState } from 'react';
import { Sliders, Check, Sparkles, Shirt, ShoppingBag, Eye, Heart, ListPlus } from 'lucide-react';

interface FashionStylistProps {
  onSelectStoreById: (storeId: string) => void;
}

interface StylistOutput {
  outfitName: string;
  stylingAdvice: string;
  footwearBags: string;
  accessories: string;
  storesToVisit: string[];
}

export default function FashionStylist({ onSelectStoreById }: FashionStylistProps) {
  const [style, setStyle] = useState('Cyberpunk Avant-Garde');
  const [colors, setColors] = useState('Cosmic Chrome & Charcoal');
  const [occasion, setOccasion] = useState('Prestige Dinner Lounge');
  const [budget, setBudget] = useState('Premium Luxury');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<StylistOutput | null>({
    outfitName: 'Cosmic Avant-Garde Evening Silhouette',
    stylingAdvice: 'Synthesizing technical sleekness with classic luxury. We recommend a structured matte black water-resistant trench coat paired with thin breathable merino garments underneath. Emphasize silver piping or gunmetal embellishments to match the glowing corridors.',
    footwearBags: 'Prada Linea high-top modern technical sneakers and a water-resistant belt bag.',
    accessories: 'Rolex Daytona mechanical chronograph and Chanel Signature No. 5 smoky lavender finishes.',
    storesToVisit: ['prada', 'gucci', 'rolex', 'chanel']
  });

  const handleFetchRecommendations = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/fashion', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ style, colors, occasion, budget })
      });

      if (response.ok) {
        const data = await response.json();
        setResult(data);
      }
    } catch (err) {
      console.error('Error fetching style updates:', err);
    } finally {
      setLoading(false);
    }
  };

  const STYLE_PRESETS = [
    'Cyberpunk Avant-Garde',
    'Classic High-End',
    'Minimalist Techwear',
    'Street Hypetrends'
  ];

  const COLOR_PRESETS = [
    'Cosmic Chrome & Charcoal',
    'Bordeaux Crimson & Gold',
    'Emerald Green & Velvet',
    'Ultraviolet & Slate'
  ];

  return (
    <div className="bg-[#080808] border border-white/10 rounded-2xl p-6 relative overflow-hidden h-full shadow-2xl">
      {/* Visual background lights */}
      <div className="absolute top-0 right-0 w-44 h-44 bg-[#c5a059]/5 rounded-full blur-3xl pointer-events-none" />

      {/* Stylist Header */}
      <div className="flex items-center gap-2 mb-6 border-b border-white/10 pb-4">
        <div className="p-2 bg-[#c5a059]/15 rounded-lg border border-[#c5a059]/20 text-[#c5a059]">
          <Shirt className="w-5 h-5" />
        </div>
        <div>
          <h3 className="text-sm font-bold text-white flex items-center gap-1.5 font-serif uppercase tracking-wider">
            AI Fashion & Lookbook Stylist
          </h3>
          <p className="text-[10px] text-zinc-400 font-mono tracking-wider uppercase">
            Curated style combinations • Digital Personal Shopper
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Lookbooks inputs selectors - grid Left */}
        <div className="lg:col-span-12 xl:col-span-5 space-y-4">
          <div className="bg-[#050505] p-4 border border-white/10 rounded-xl space-y-4">
            <h4 className="text-[11px] font-mono font-medium text-[#c5a059] tracking-wider uppercase mb-2">
              Style Specifications
            </h4>

            {/* Vibe Selection */}
            <div>
              <label className="text-zinc-400 text-[10px] font-mono uppercase tracking-wider block mb-2">
                Aesthetic Concept
              </label>
              <div className="grid grid-cols-2 gap-2">
                {STYLE_PRESETS.map((st) => (
                  <button
                    key={st}
                    onClick={() => setStyle(st)}
                    className={`py-2 px-2.5 rounded-lg text-[11px] text-left transition-all font-sans cursor-pointer ${
                      style === st
                        ? 'bg-[#c5a059] border-transparent text-black font-semibold shadow-md'
                        : 'bg-[#111111] text-zinc-405 border border-white/5 hover:text-white hover:border-[#c5a059]/30'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

            {/* Colors Selection */}
            <div>
              <label className="text-zinc-400 text-[10px] font-mono uppercase tracking-wider block mb-2">
                Chromatic Palette
              </label>
              <select
                value={colors}
                onChange={(e) => setColors(e.target.value)}
                className="w-full bg-[#111111] text-xs text-white border border-white/10 rounded-lg p-2.5 focus:outline-none focus:border-[#c5a059]"
              >
                {COLOR_PRESETS.map((col) => (
                  <option key={col} value={col}>
                    {col}
                  </option>
                ))}
              </select>
            </div>

            {/* Occasion Selection */}
            <div>
              <label className="text-zinc-400 text-[10px] font-mono uppercase tracking-wider block mb-2">
                Occasion Profile
              </label>
              <input
                type="text"
                value={occasion}
                onChange={(e) => setOccasion(e.target.value)}
                className="w-full bg-[#111111] text-xs text-white border border-white/10 rounded-lg p-2.5 focus:outline-none focus:border-[#c5a059] font-sans"
                placeholder="e.g., Casual High-Street, Midnight Gala"
              />
            </div>

            {/* Action triggering button */}
            <button
              onClick={handleFetchRecommendations}
              id="btn-generate-style"
              disabled={loading}
              className="w-full mt-2 py-3 bg-[#c5a059] hover:bg-[#ebd29b] text-black font-mono font-bold rounded-xl text-xs flex items-center justify-center gap-2 transition-all cursor-pointer border-t border-transparent"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 rounded-full border-2 border-black/30 border-t-black animate-spin" />
                  Analyzing Textures...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-black animate-pulse" /> Generate Stylist Lookbook
                </>
              )}
            </button>
          </div>
        </div>

        {/* Lookbooks recommendations - Right */}
        <div className="lg:col-span-12 xl:col-span-7 flex flex-col justify-between">
          {result ? (
            <div className="bg-white/5 border border-white/10 rounded-xl p-5 flex flex-col justify-between h-full space-y-4">
              <div className="space-y-3.5">
                <span className="text-[10px] font-mono font-medium text-[#c5a059] border border-[#c5a059]/25 px-2.5 py-1 rounded-full bg-[#c5a059]/5">
                  EXCLUSIVE GENERATED LOOK
                </span>

                <h4 className="text-lg font-serif tracking-tight text-[#c5a059]">{result.outfitName}</h4>

                {/* advice */}
                <div>
                  <h5 className="text-[9px] font-mono text-zinc-550 uppercase tracking-[0.15em] mb-1">Styling Synopsis</h5>
                  <p className="text-xs text-zinc-300 leading-relaxed font-sans">{result.stylingAdvice}</p>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-2 border-t border-white/5">
                  <div>
                    <h5 className="text-[9px] font-mono text-zinc-550 uppercase tracking-[0.15em] mb-1 font-bold">Footwear & Carrying</h5>
                    <p className="text-xs text-[#e0e0e0]/80 font-sans">{result.footwearBags}</p>
                  </div>
                  <div>
                    <h5 className="text-[9px] font-mono text-[#c5a059] uppercase tracking-[0.15em] mb-1 font-bold">Accessories & Scent</h5>
                    <p className="text-xs text-[#e0e0e0]/80 font-sans">{result.accessories}</p>
                  </div>
                </div>
              </div>

              {/* Stores list hooks */}
              <div className="pt-3 border-t border-white/5">
                <p className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest mb-2">
                  Shop these luxury labels at ShopCity:
                </p>
                <div className="flex flex-wrap gap-2">
                  {result.storesToVisit.map((storeId) => (
                    <button
                      key={storeId}
                      onClick={() => onSelectStoreById(storeId)}
                      className="px-3.5 py-1.5 rounded-lg bg-[#111111] hover:bg-[#1a1a1a] text-xs text-[#c5a059] hover:text-white border border-white/10 hover:border-[#c5a059]/40 transition-all flex items-center gap-1.5 font-mono cursor-pointer"
                    >
                      <ShoppingBag className="w-3.5 h-3.5 text-[#c5a059]" />
                      {storeId === 'gucci'
                        ? 'Gucci'
                        : storeId === 'prada'
                        ? 'Prada'
                        : storeId === 'rolex'
                        ? 'Rolex'
                        : storeId === 'chanel'
                        ? 'Chanel'
                        : storeId === 'sephora'
                        ? 'Sephora'
                        : storeId}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center bg-[#050505] border border-white/10 rounded-xl p-8 text-center h-full">
              <Shirt className="w-10 h-10 text-zinc-700 mb-2" />
              <p className="text-xs text-zinc-400 mb-1">Lookbook is ready for inputs</p>
              <p className="text-[10px] text-zinc-500 font-mono">Fill out requirements and click Generate</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
