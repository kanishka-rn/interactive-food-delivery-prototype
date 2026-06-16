import { useState } from 'react';
import { Search, Bell, MapPin, ChevronDown, Filter, X, Clock, TrendingUp, Star } from 'lucide-react';
import { StatusBar, BottomNav, RestaurantCard } from './ui-components';
import { RESTAURANTS, CATEGORIES } from './data';
import type { Screen, Restaurant, CartItem } from './types';

interface HomeProps {
  navigate: (screen: Screen, params?: Record<string, unknown>) => void;
  cart: CartItem[];
  favorites: string[];
  onSelectRestaurant: (r: Restaurant) => void;
}

const BANNERS = [
  { id: 1, title: '50% OFF', subtitle: 'On your first order!', code: 'FIRST50', bg: 'linear-gradient(135deg, #FF6B35, #FF8C00)', emoji: '🎉' },
  { id: 2, title: 'Free Delivery', subtitle: 'On orders above $15', code: 'FREEDEL', bg: 'linear-gradient(135deg, #667eea, #764ba2)', emoji: '🚀' },
  { id: 3, title: 'Weekend Special', subtitle: '30% off Sat & Sun', code: 'WEEKEND', bg: 'linear-gradient(135deg, #f093fb, #f5576c)', emoji: '🎊' },
];

export function HomeScreen({ navigate, cart, favorites, onSelectRestaurant }: HomeProps) {
  const [activeBanner, setActiveBanner] = useState(0);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const handleRestaurantClick = (r: Restaurant) => {
    onSelectRestaurant(r);
    navigate('restaurant-detail');
  };

  const filteredRestaurants = activeCategory
    ? RESTAURANTS.filter(r => r.tags.some(t => t.toLowerCase() === activeCategory.toLowerCase()))
    : RESTAURANTS;

  return (
    <div className="flex flex-col h-full bg-white">
      <StatusBar />

      {/* Orange header */}
      <div className="px-5 pt-2 pb-5" style={{ background: 'linear-gradient(160deg, #FF6B35 0%, #FF8C00 100%)' }}>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-1">
            <MapPin size={16} color="white" />
            <div>
              <div className="flex items-center gap-1">
                <span style={{ fontSize: 15, fontWeight: 700, color: 'white' }}>Home</span>
                <ChevronDown size={14} color="white" />
              </div>
              <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.8)' }}>123 Main St, New York, NY</p>
            </div>
          </div>
          <button onClick={() => navigate('notifications')} className="relative w-9 h-9 rounded-full bg-white/20 flex items-center justify-center">
            <Bell size={18} color="white" />
            <div className="absolute top-1 right-1 w-2 h-2 rounded-full bg-red-400" />
          </button>
        </div>

        {/* Search bar */}
        <button
          onClick={() => navigate('search')}
          className="flex items-center gap-3 w-full rounded-2xl px-4 py-3 bg-white"
          style={{ boxShadow: '0 4px 16px rgba(0,0,0,0.12)' }}
        >
          <Search size={18} color="#FF6B35" />
          <span style={{ fontSize: 14, color: '#aaa' }}>Search for food, restaurants...</span>
        </button>
      </div>

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto" style={{ scrollbarWidth: 'none' }}>
        {/* Promotional banners */}
        <div className="px-5 pt-4">
          <div className="relative overflow-hidden rounded-2xl" style={{ height: 120 }}>
            {BANNERS.map((banner, i) => (
              <div
                key={banner.id}
                className="absolute inset-0 flex items-center px-5 transition-all duration-500"
                style={{ background: banner.bg, transform: `translateX(${(i - activeBanner) * 100}%)` }}
              >
                <div className="flex-1">
                  <p style={{ fontSize: 24, fontWeight: 900, color: 'white' }}>{banner.title}</p>
                  <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.9)', marginTop: 2 }}>{banner.subtitle}</p>
                  <div className="mt-3 px-3 py-1.5 rounded-xl inline-block" style={{ background: 'rgba(255,255,255,0.25)' }}>
                    <span style={{ fontSize: 12, fontWeight: 700, color: 'white' }}>Use code: {banner.code}</span>
                  </div>
                </div>
                <span style={{ fontSize: 56 }}>{banner.emoji}</span>
              </div>
            ))}
          </div>
          <div className="flex gap-1.5 justify-center mt-2.5">
            {BANNERS.map((_, i) => (
              <button key={i} onClick={() => setActiveBanner(i)}>
                <div className="h-1.5 rounded-full transition-all" style={{ width: i === activeBanner ? 20 : 6, background: i === activeBanner ? '#FF6B35' : '#E5E7EB' }} />
              </button>
            ))}
          </div>
        </div>

        {/* Categories */}
        <div className="mt-5">
          <div className="flex items-center justify-between px-5 mb-3">
            <h2 style={{ fontSize: 17, fontWeight: 800, color: '#111' }}>What's on your mind?</h2>
            <button onClick={() => navigate('categories')} style={{ fontSize: 13, fontWeight: 600, color: '#FF6B35' }}>See all</button>
          </div>
          <div className="overflow-x-auto pl-5" style={{ scrollbarWidth: 'none' }}>
            <div className="flex gap-3 pr-5">
              {CATEGORIES.slice(0, 8).map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(activeCategory === cat.name ? null : cat.name)}
                  className="flex flex-col items-center gap-1.5 flex-shrink-0"
                >
                  <div
                    className="w-16 h-16 rounded-2xl flex items-center justify-center transition-all"
                    style={{
                      background: activeCategory === cat.name ? cat.color : cat.bg,
                      boxShadow: activeCategory === cat.name ? `0 4px 12px ${cat.color}40` : 'none',
                    }}
                  >
                    <span style={{ fontSize: 28 }}>{cat.emoji}</span>
                  </div>
                  <span style={{ fontSize: 11, fontWeight: activeCategory === cat.name ? 700 : 500, color: activeCategory === cat.name ? cat.color : '#666' }}>
                    {cat.name}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Featured restaurants */}
        <div className="mt-6">
          <div className="flex items-center justify-between px-5 mb-3">
            <h2 style={{ fontSize: 17, fontWeight: 800, color: '#111' }}>
              {activeCategory ? `${activeCategory} Spots` : 'Top Restaurants'}
            </h2>
            <button onClick={() => navigate('restaurant-list')} style={{ fontSize: 13, fontWeight: 600, color: '#FF6B35' }}>View all</button>
          </div>
          <div className="overflow-x-auto pl-5" style={{ scrollbarWidth: 'none' }}>
            <div className="flex gap-3 pr-5">
              {filteredRestaurants.slice(0, 5).map(r => (
                <div key={r.id} className="w-56 flex-shrink-0">
                  <RestaurantCard restaurant={r} onClick={() => handleRestaurantClick(r)} />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Nearby section */}
        <div className="mt-6 px-5 pb-6">
          <div className="flex items-center justify-between mb-3">
            <h2 style={{ fontSize: 17, fontWeight: 800, color: '#111' }}>Near You</h2>
            <div className="flex items-center gap-1">
              <MapPin size={13} color="#888" />
              <span style={{ fontSize: 12, color: '#888' }}>1.2 km away</span>
            </div>
          </div>
          <div className="space-y-3">
            {filteredRestaurants.map(r => (
              <RestaurantCard
                key={r.id}
                restaurant={r}
                onClick={() => handleRestaurantClick(r)}
                horizontal
              />
            ))}
          </div>
        </div>
      </div>

      <BottomNav active="home" navigate={navigate} cartCount={cart.reduce((s, i) => s + i.quantity, 0)} />
    </div>
  );
}

const RECENT_SEARCHES = ['Burger', 'Pizza near me', 'Sushi Garden', 'Healthy bowls', 'Biryani'];
const TRENDING = ['Butter Chicken', 'Pepperoni Pizza', 'BBQ Ribs', 'Pad Thai', 'Tacos'];

interface SearchProps {
  navigate: (screen: Screen, params?: Record<string, unknown>) => void;
  cart: CartItem[];
  onSelectRestaurant: (r: Restaurant) => void;
}

export function SearchScreen({ navigate, cart, onSelectRestaurant }: SearchProps) {
  const [query, setQuery] = useState('');
  const [focused, setFocused] = useState(true);

  const results = query.length > 0
    ? RESTAURANTS.filter(r =>
        r.name.toLowerCase().includes(query.toLowerCase()) ||
        r.cuisine.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  const handleRestaurantClick = (r: Restaurant) => {
    onSelectRestaurant(r);
    navigate('restaurant-detail');
  };

  return (
    <div className="flex flex-col h-full bg-white">
      <StatusBar />

      {/* Search header */}
      <div className="px-4 pt-3 pb-3" style={{ background: 'linear-gradient(160deg, #FF6B35 0%, #FF8C00 100%)' }}>
        <div className="flex items-center gap-3">
          <button onClick={() => navigate('home')} className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center">
            <X size={18} color="white" />
          </button>
          <div className="flex-1 flex items-center gap-2 bg-white rounded-2xl px-3 py-2.5">
            <Search size={16} color="#FF6B35" />
            <input
              autoFocus
              type="text"
              placeholder="Search food, cuisines, restaurants..."
              value={query}
              onChange={e => setQuery(e.target.value)}
              onFocus={() => setFocused(true)}
              className="flex-1 bg-transparent outline-none"
              style={{ fontSize: 14, color: '#111' }}
            />
            {query && (
              <button onClick={() => setQuery('')}>
                <X size={16} color="#aaa" />
              </button>
            )}
          </div>
          <button className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center">
            <Filter size={16} color="white" />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto" style={{ scrollbarWidth: 'none' }}>
        {query.length === 0 ? (
          <div className="px-5 py-4">
            {/* Recent searches */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <h3 style={{ fontSize: 15, fontWeight: 700, color: '#111' }}>Recent Searches</h3>
                <button style={{ fontSize: 12, color: '#FF6B35', fontWeight: 600 }}>Clear all</button>
              </div>
              <div className="space-y-3">
                {RECENT_SEARCHES.map(s => (
                  <button key={s} onClick={() => setQuery(s)} className="flex items-center gap-3 w-full">
                    <div className="w-8 h-8 rounded-xl bg-gray-100 flex items-center justify-center">
                      <Clock size={15} color="#888" />
                    </div>
                    <span style={{ fontSize: 14, color: '#333' }}>{s}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Trending */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <TrendingUp size={16} color="#FF6B35" />
                <h3 style={{ fontSize: 15, fontWeight: 700, color: '#111' }}>Trending Now</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {TRENDING.map(t => (
                  <button
                    key={t}
                    onClick={() => setQuery(t)}
                    className="px-4 py-2 rounded-full border"
                    style={{ borderColor: '#E5E7EB', fontSize: 13, fontWeight: 500, color: '#333' }}
                  >
                    🔥 {t}
                  </button>
                ))}
              </div>
            </div>

            {/* Popular cuisines */}
            <div className="mt-6">
              <h3 style={{ fontSize: 15, fontWeight: 700, color: '#111', marginBottom: 12 }}>Popular Cuisines</h3>
              <div className="grid grid-cols-2 gap-3">
                {CATEGORIES.slice(0, 6).map(cat => (
                  <button
                    key={cat.id}
                    onClick={() => setQuery(cat.name)}
                    className="flex items-center gap-2 p-3 rounded-2xl border"
                    style={{ borderColor: '#E5E7EB' }}
                  >
                    <span style={{ fontSize: 24 }}>{cat.emoji}</span>
                    <span style={{ fontSize: 13, fontWeight: 600, color: '#333' }}>{cat.name}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="px-5 py-4">
            {results.length === 0 ? (
              <div className="flex flex-col items-center py-16">
                <span style={{ fontSize: 64 }}>🔍</span>
                <p style={{ fontSize: 17, fontWeight: 700, color: '#111', marginTop: 16 }}>No results found</p>
                <p style={{ fontSize: 13, color: '#888', marginTop: 8, textAlign: 'center' }}>
                  Try searching for something else like "burger" or "pizza"
                </p>
              </div>
            ) : (
              <div>
                <p style={{ fontSize: 13, color: '#888', marginBottom: 12 }}>
                  {results.length} result{results.length > 1 ? 's' : ''} for "{query}"
                </p>
                <div className="space-y-3">
                  {results.map(r => (
                    <RestaurantCard
                      key={r.id}
                      restaurant={r}
                      onClick={() => handleRestaurantClick(r)}
                      horizontal
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      <BottomNav active="search" navigate={navigate} cartCount={cart.reduce((s, i) => s + i.quantity, 0)} />
    </div>
  );
}

interface CategoriesProps {
  navigate: (screen: Screen, params?: Record<string, unknown>) => void;
  cart: CartItem[];
  onSelectRestaurant: (r: Restaurant) => void;
}

export function FoodCategoriesScreen({ navigate, cart, onSelectRestaurant }: CategoriesProps) {
  const [selected, setSelected] = useState<string | null>(null);

  const handleRestaurantClick = (r: Restaurant) => {
    onSelectRestaurant(r);
    navigate('restaurant-detail');
  };

  const filteredRestaurants = selected
    ? RESTAURANTS.filter(r => r.tags.some(t => t.toLowerCase() === selected.toLowerCase()))
    : [];

  return (
    <div className="flex flex-col h-full bg-white">
      <StatusBar />
      <div className="px-4 pt-3 pb-4" style={{ background: 'linear-gradient(160deg, #FF6B35 0%, #FF8C00 100%)' }}>
        <div className="flex items-center gap-3">
          <button onClick={() => navigate('home')} className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center">
            <X size={18} color="white" />
          </button>
          <h1 style={{ fontSize: 18, fontWeight: 800, color: 'white' }}>Food Categories</h1>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto" style={{ scrollbarWidth: 'none' }}>
        <div className="px-5 py-4">
          <div className="grid grid-cols-3 gap-3">
            {CATEGORIES.map(cat => (
              <button
                key={cat.id}
                onClick={() => setSelected(selected === cat.name ? null : cat.name)}
                className="flex flex-col items-center gap-2 p-4 rounded-2xl border-2 transition-all"
                style={{
                  borderColor: selected === cat.name ? cat.color : 'transparent',
                  background: selected === cat.name ? cat.bg : '#F9F9F9',
                }}
              >
                <span style={{ fontSize: 36 }}>{cat.emoji}</span>
                <span style={{ fontSize: 12, fontWeight: 600, color: selected === cat.name ? cat.color : '#555' }}>
                  {cat.name}
                </span>
              </button>
            ))}
          </div>

          {selected && filteredRestaurants.length > 0 && (
            <div className="mt-6">
              <h3 style={{ fontSize: 16, fontWeight: 700, color: '#111', marginBottom: 12 }}>
                {selected} Restaurants
              </h3>
              <div className="space-y-3">
                {filteredRestaurants.map(r => (
                  <RestaurantCard key={r.id} restaurant={r} onClick={() => handleRestaurantClick(r)} horizontal />
                ))}
              </div>
            </div>
          )}

          {selected && filteredRestaurants.length === 0 && (
            <div className="flex flex-col items-center py-12">
              <span style={{ fontSize: 48 }}>😅</span>
              <p style={{ fontSize: 16, fontWeight: 700, color: '#111', marginTop: 12 }}>Coming soon!</p>
              <p style={{ fontSize: 13, color: '#888', marginTop: 4 }}>We're adding {selected} restaurants near you</p>
            </div>
          )}
        </div>
      </div>

      <BottomNav active="search" navigate={navigate} cartCount={cart.reduce((s, i) => s + i.quantity, 0)} />
    </div>
  );
}
