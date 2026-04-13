import React, { useState } from 'react';
import BarcodeScanner from './BarcodeScanner';

interface Product {
  id: string;
  name: string;
  brand: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  image: string;
}

const FoodSearch: React.FC = () => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [showScanner, setShowScanner] = useState(false);

  const handleBarcodeScan = async (barcode: string) => {
    setShowScanner(false);
    setLoading(true);
    try {
      const response = await fetch(`/api/search/barcode/${barcode}`);
      const { data, error } = await response.json();
      if (data) setResults([data]);
      else alert(error || 'Product not found');
    } catch (err) {
      console.error('Barcode lookup failed', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query) return;
    setLoading(true);
    try {
      const response = await fetch(`/api/search?q=${encodeURIComponent(query)}`);
      const { data } = await response.json();
      setResults(data || []);
    } catch (err) {
      console.error('Search failed', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4 space-y-4">
      <div className="flex space-x-2">
        <form onSubmit={handleSearch} className="relative flex-1">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search for food (e.g. Apple, Chicken)..."
            className="w-full p-4 rounded-2xl border border-gray-100 shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
          <button
            type="submit"
            disabled={loading}
            className="absolute right-2 top-2 bottom-2 bg-emerald-600 text-white px-4 rounded-xl font-bold text-sm hover:bg-emerald-700 disabled:opacity-50"
          >
            {loading ? '...' : 'Search'}
          </button>
        </form>
        <button
          onClick={() => setShowScanner(true)}
          className="bg-gray-100 p-4 rounded-2xl hover:bg-gray-200 transition-colors"
          title="Scan Barcode"
        >
          📷
        </button>
      </div>

      {showScanner && (
        <BarcodeScanner
          onScan={handleBarcodeScan}
          onClose={() => setShowScanner(false)}
        />
      )}

      <div className="grid gap-3">
        {results.map((product) => (
          <div key={product.id} className="bg-white p-4 rounded-2xl border border-gray-50 shadow-sm flex items-center space-x-4 hover:border-emerald-200 transition-colors cursor-pointer">
            {product.image ? (
              <img src={product.image} alt={product.name} className="w-12 h-12 rounded-lg object-cover" />
            ) : (
              <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center text-gray-400">?</div>
            )}
            <div className="flex-1">
              <div className="font-bold text-gray-800 line-clamp-1">{product.name}</div>
              <div className="text-xs text-gray-400">{product.brand || 'Generic'}</div>
            </div>
            <div className="text-right">
              <div className="font-bold text-emerald-600">{Math.round(product.calories)} <span className="text-[10px] text-gray-400">kcal</span></div>
              <div className="text-[10px] text-gray-400 italic">per 100g</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FoodSearch;
