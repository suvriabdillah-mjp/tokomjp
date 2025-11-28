import React, { useState } from 'react';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import PromoBanner from './components/PromoBanner';
import CategoryList from './components/CategoryList';
import FilterChips from './components/FilterChips';
import ProductGrid from './components/ProductGrid';
import BottomNav from './components/BottomNav';
import { CATEGORIES, CURRENT_USER, FILTERS, PRODUCTS } from './constants';
import { FilterType } from './types';

function App() {
  const [activeFilter, setActiveFilter] = useState<FilterType>('All');

  // Simple client-side filtering logic for the dummy data
  const filteredProducts = activeFilter === 'All' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => {
        // Simple mapping for dummy purposes to match "Categories" in filter to "Category" in product
        if (activeFilter === 'Cups') return p.category === 'Cups';
        if (activeFilter === 'Thinwall') return p.category === 'Thinwall';
        if (activeFilter === 'Straws') return p.category === 'Straws';
        if (activeFilter === 'Containers') return p.category === 'Containers';
        if (activeFilter === 'Bottles') return p.category === 'Bottles';
        return true;
      });

  return (
    <div className="min-h-screen bg-neutral-100 flex justify-center">
      {/* 
        Mobile Container Wrapper 
        Restricts width on desktop to simulate mobile experience 
        On actual mobile, this fills the screen.
      */}
      <div className="w-full max-w-[430px] bg-white min-h-screen relative shadow-2xl overflow-hidden font-sans">
        
        <Header user={CURRENT_USER} />
        
        <main className="flex flex-col w-full h-full overflow-y-auto no-scrollbar">
          <div className="bg-white pb-2">
            <SearchBar />
            <PromoBanner />
            <CategoryList categories={CATEGORIES} />
          </div>

          <div className="bg-white mt-2 pt-6 rounded-t-[30px] shadow-[0_-10px_40px_-15px_rgba(0,0,0,0.05)] border-t border-neutral-50">
            <FilterChips 
              filters={FILTERS} 
              activeFilter={activeFilter} 
              onSelect={setActiveFilter} 
            />
            <ProductGrid products={filteredProducts} />
          </div>
        </main>

        <BottomNav />
      </div>
    </div>
  );
}

export default App;