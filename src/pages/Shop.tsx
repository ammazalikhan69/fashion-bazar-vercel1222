import { useState, useMemo } from "react";
import { useLocation } from "wouter";
import { products } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import { Search, SlidersHorizontal, ChevronDown, X } from "lucide-react";

export default function Shop() {
  const [location] = useLocation();
  const searchParams = new URLSearchParams(window.location.search);
  const initialCategory = searchParams.get("category") || "all";
  
  const [categoryFilter, setCategoryFilter] = useState<string>(initialCategory);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("newest");
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);
  
  const categories = ["all", "men", "women", "shoes", "watches", "accessories", "bags"];

  const filteredProducts = useMemo(() => {
    let result = products;

    // Category
    if (categoryFilter !== "all") {
      result = result.filter(p => p.category === categoryFilter);
    }

    // Search
    if (searchQuery.trim() !== "") {
      const query = searchQuery.toLowerCase();
      result = result.filter(p => 
        p.name.toLowerCase().includes(query) || 
        p.description.toLowerCase().includes(query)
      );
    }

    // Sort
    if (sortBy === "price-low") {
      result = [...result].sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-high") {
      result = [...result].sort((a, b) => b.price - a.price);
    } else if (sortBy === "rating") {
      result = [...result].sort((a, b) => b.rating - a.rating);
    } else if (sortBy === "newest") {
      result = [...result].sort((a, b) => (a.isNew ? -1 : 1));
    }

    return result;
  }, [categoryFilter, searchQuery, sortBy]);

  return (
    <div className="pt-20 md:pt-24 pb-16 min-h-screen">
      <div className="container mx-auto px-4 md:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 md:mb-10 border-b border-gray-200 pb-4 md:pb-8 gap-4 md:gap-6">
          <div>
            <h1 className="font-serif text-3xl md:text-5xl font-bold mb-2 uppercase tracking-wide">
              {categoryFilter === "all" ? "All Collection" : `${categoryFilter}'s Collection`}
            </h1>
            <p className="text-muted-foreground text-sm md:text-lg">Explore our curated selection of premium pieces.</p>
          </div>
          
          <div className="flex items-center justify-between md:justify-end w-full md:w-auto">
            <button 
              className="md:hidden flex items-center gap-2 text-sm font-medium uppercase tracking-wider border border-gray-200 px-4 py-2 hover:bg-gray-50"
              onClick={() => setIsMobileFiltersOpen(true)}
            >
              <SlidersHorizontal className="w-4 h-4" /> Filters
            </button>
            <div className="text-sm font-medium uppercase tracking-wider text-muted-foreground">
              {filteredProducts.length} Results
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
          
          {/* Mobile Filter Overlay */}
          {isMobileFiltersOpen && (
            <div className="fixed inset-0 bg-black/50 z-[60] lg:hidden" onClick={() => setIsMobileFiltersOpen(false)} />
          )}

          {/* Sidebar */}
          <aside className={`fixed inset-y-0 left-0 z-[70] w-[280px] bg-white transform transition-transform duration-300 ease-in-out lg:relative lg:transform-none lg:w-64 lg:z-0 p-6 lg:p-0 overflow-y-auto lg:overflow-visible ${
            isMobileFiltersOpen ? "translate-x-0" : "-translate-x-full"
          }`}>
            
            <div className="flex items-center justify-between mb-8 lg:hidden">
              <h2 className="font-serif text-xl font-bold uppercase tracking-widest">Filters</h2>
              <button onClick={() => setIsMobileFiltersOpen(false)} className="p-2 hover:bg-gray-100 rounded-full">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-8">
              {/* Search */}
              <div>
                <div className="relative">
                  <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search products..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 focus:outline-none focus:border-primary transition-colors text-sm"
                  />
                </div>
              </div>

              {/* Categories */}
              <div>
                <h3 className="font-serif text-base lg:text-lg font-bold uppercase tracking-widest mb-4 flex items-center gap-2">
                  <SlidersHorizontal className="w-4 h-4" /> Categories
                </h3>
                <ul className="space-y-3">
                  {categories.map(cat => (
                    <li key={cat}>
                      <button
                        onClick={() => { setCategoryFilter(cat); setIsMobileFiltersOpen(false); }}
                        className={`text-sm uppercase tracking-wider font-medium transition-colors ${
                          categoryFilter === cat ? "text-accent" : "text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        {cat}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Sort */}
              <div>
                <h3 className="font-serif text-base lg:text-lg font-bold uppercase tracking-widest mb-4">Sort By</h3>
                <div className="relative">
                  <select
                    value={sortBy}
                    onChange={(e) => { setSortBy(e.target.value); setIsMobileFiltersOpen(false); }}
                    className="w-full appearance-none bg-gray-50 border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors cursor-pointer"
                  >
                    <option value="newest">Newest Arrivals</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="rating">Top Rated</option>
                  </select>
                  <ChevronDown className="w-4 h-4 absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400" />
                </div>
              </div>
            </div>
          </aside>

          {/* Product Grid */}
          <main className="flex-1">
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 md:gap-6 lg:gap-x-6 lg:gap-y-10">
                {filteredProducts.map((product, i) => (
                  <ProductCard key={product.id} product={product} index={i} />
                ))}
              </div>
            ) : (
              <div className="py-20 text-center flex flex-col items-center">
                <Search className="w-12 h-12 text-gray-300 mb-4" />
                <h3 className="font-serif text-2xl font-bold mb-2">No Products Found</h3>
                <p className="text-muted-foreground">Try adjusting your filters or search term.</p>
                <button 
                  onClick={() => { setCategoryFilter("all"); setSearchQuery(""); }}
                  className="mt-6 border-b border-black uppercase tracking-wider text-sm font-semibold pb-1 hover:text-accent hover:border-accent transition-colors"
                >
                  Clear All Filters
                </button>
              </div>
            )}

            {/* Pagination Placeholder */}
            {filteredProducts.length > 0 && (
              <div className="mt-12 lg:mt-16 pt-8 border-t border-gray-200 flex justify-center gap-2">
                <button className="w-10 h-10 border border-gray-200 flex items-center justify-center hover:bg-black hover:text-white transition-colors bg-black text-white text-sm">1</button>
                <button className="w-10 h-10 border border-gray-200 flex items-center justify-center hover:bg-black hover:text-white transition-colors text-sm">2</button>
                <button className="w-10 h-10 border border-gray-200 flex items-center justify-center hover:bg-black hover:text-white transition-colors text-sm">3</button>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}