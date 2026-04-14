import { useState, useMemo } from "react";
import { Link, useLocation } from "wouter";
import { Search, SlidersHorizontal, ArrowRight, X } from "lucide-react";
import { RAL_COLORS, RALColor } from "@/lib/colors";
import { useCart } from "@/hooks/use-cart";
import { motion, AnimatePresence } from "framer-motion";
import { useToast } from "@/hooks/use-toast";

const CATEGORIES = ["All", "Yellows", "Oranges", "Reds", "Violets", "Blues", "Greens", "Greys", "Browns", "Whites & Blacks", "Antique Shades", "HammerTone Shades"];

const TEXTURES = ["Glossy", "Semi Glossy", "Matte", "Structure", "Hammer Tone", "Antique Shade"];

export function ColorsPage() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedColor, setSelectedColor] = useState<RALColor | null>(null);
  const [selectedTexture, setSelectedTexture] = useState("");
  const { addItem } = useCart();
  const { toast } = useToast();
  const [, setLocation] = useLocation();

  const filteredColors = useMemo(() => {
    return RAL_COLORS.filter(color => {
      const matchesSearch = color.name.toLowerCase().includes(search.toLowerCase()) || 
                            color.ral.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = activeCategory === "All" || color.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [search, activeCategory]);

  const handleAddToCart = () => {
    if (selectedColor && selectedTexture) {
      addItem({
        id: `color-${selectedColor.ral}-${selectedTexture}`,
        name: `${selectedColor.ral} - ${selectedColor.name} (${selectedTexture})`,
        price: 0,
        type: "color",
        colorHex: selectedColor.hex,
        ral: selectedColor.ral
      });
      toast({
        title: "Added to Cart",
        description: `${selectedColor.ral} — ${selectedTexture} has been added to your cart.`,
      });
      setSelectedColor(null);
      setSelectedTexture("");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 pb-32">
      {/* Header */}
      <div className="bg-gray-100 border-b border-gray-200 py-20 px-4">
        <div className="container mx-auto">
          <h1 className="text-4xl md:text-6xl font-display font-black text-black mb-6">Color Palette</h1>
          <p className="text-gray-500 max-w-2xl text-lg mb-10">
            Explore our complete range of highly durable RAL powder coating colors. Every shade is meticulously formulated for consistency and longevity.
          </p>

          {/* Search & Filter */}
          <div className="flex flex-col md:flex-row gap-4 max-w-4xl">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input 
                type="text" 
                placeholder="Search by color name or RAL code..." 
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full h-14 pl-12 pr-4 bg-white border border-gray-300 rounded-xl text-black placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-accent shadow-sm"
              />
            </div>
            <div className="relative w-full md:w-64 hidden md:block">
              {/* Desktop Categories will be shown below, this keeps alignment */}
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Categories Sidebar */}
          <div className="w-full lg:w-64 flex-shrink-0">
            <div className="sticky top-28">
              <div className="flex items-center gap-2 font-display font-bold text-xl mb-6 text-black">
                <SlidersHorizontal className="w-5 h-5" /> Filters
              </div>
              <div className="flex flex-row lg:flex-col gap-2 overflow-x-auto pb-4 lg:pb-0 scrollbar-hide">
                {CATEGORIES.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`whitespace-nowrap px-4 py-3 text-left rounded-xl transition-colors text-sm font-medium ${
                      activeCategory === cat 
                        ? "bg-black text-white" 
                        : "bg-white text-gray-600 border border-gray-200 hover:border-gray-400 hover:text-black"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Color Grid */}
          <div className="flex-1">
            <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredColors.length > 0 ? (
                filteredColors.map((color, i) => (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 > 0.5 ? 0 : i * 0.05 }}
                    key={color.ral}
                    onClick={() => setSelectedColor(color)}
                    className="group cursor-pointer bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-xl transition-all hover:border-gray-400"
                  >
                    <div 
                      className="h-32 md:h-40 w-full"
                      style={{ backgroundColor: color.hex }}
                    />
                    <div className="p-4">
                      <div className="text-sm text-gray-400 font-mono font-bold mb-1">{color.ral}</div>
                      <h3 className="font-bold text-black leading-tight line-clamp-1">{color.name}</h3>
                    </div>
                  </motion.div>
                ))
              ) : (
                <div className="col-span-full py-20 text-center text-muted-foreground">
                  No colors found matching your criteria.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Color Detail Overlay */}
      <AnimatePresence>
        {selectedColor && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => { setSelectedColor(null); setSelectedTexture(""); }}
              className="fixed inset-0 bg-black/60 z-50 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, x: '100%' }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: '100%' }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-white z-50 flex flex-col shadow-2xl border-l border-gray-200"
            >
              <div 
                className="h-64 w-full relative"
                style={{ backgroundColor: selectedColor.hex }}
              >
                <button 
                  onClick={() => { setSelectedColor(null); setSelectedTexture(""); }}
                  className="absolute top-6 right-6 p-2 bg-black/20 hover:bg-black/40 backdrop-blur-md rounded-full text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <div className="p-8 flex-1 flex flex-col bg-gray-50">
                <div className="uppercase text-xs font-bold tracking-widest text-gray-400 mb-2">
                  {selectedColor.category}
                </div>
                <h2 className="text-4xl font-display font-black text-black mb-2">
                  {selectedColor.name}
                </h2>
                <div className="flex items-center gap-4 mb-8">
                  <span className="px-3 py-1 bg-gray-200 rounded-lg font-mono text-sm text-black">{selectedColor.ral}</span>
                  <span className="px-3 py-1 bg-gray-200 rounded-lg font-mono text-sm text-black">{selectedColor.hex}</span>
                </div>

                <div className="space-y-6 mb-8">
                  <div>
                    <h4 className="font-bold text-black mb-1">Recommended Finishes</h4>
                    <p className="text-sm text-gray-500">Available in Smooth Matte, Gloss, and Texture.</p>
                  </div>
                  <div>
                    <h4 className="font-bold text-black mb-1">Applications</h4>
                    <p className="text-sm text-gray-500">Architectural aluminum, automotive parts, industrial machinery, and outdoor furniture.</p>
                  </div>
                </div>

                <div className="mt-auto flex flex-col gap-3">
                  {/* Texture selector */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">Select Texture *</label>
                    <select
                      value={selectedTexture}
                      onChange={e => setSelectedTexture(e.target.value)}
                      className="h-11 rounded-xl border border-gray-300 px-3 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-accent/40 transition text-black"
                    >
                      <option value="">— Choose a texture —</option>
                      {TEXTURES.map(t => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                  </div>

                  <button 
                    onClick={handleAddToCart}
                    disabled={!selectedTexture}
                    className="w-full py-4 bg-black text-white font-bold rounded-xl hover:bg-gray-900 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    Add 10kg to Cart
                  </button>
                  <Link 
                    href={`/try?color=${selectedColor.ral.replace(' ', '%20')}`}
                    className="w-full py-4 bg-white border-2 border-gray-300 text-black font-bold rounded-xl flex items-center justify-center gap-2 hover:border-black transition-colors"
                  >
                    Try on 3D Object <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
