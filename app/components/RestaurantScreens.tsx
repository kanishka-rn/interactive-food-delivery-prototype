import { useState } from 'react';
import { ArrowLeft, Heart, Share2, Star, Clock, MapPin, ChevronRight, Search, Filter, Info } from 'lucide-react';
import { StatusBar, BottomNav, RestaurantCard, RatingBadge, MenuItemCard } from './ui-components';
import { RESTAURANTS, MENU_ITEMS } from './data';
import type { Screen, Restaurant, MenuItem, CartItem } from './types';

interface Props {
  navigate: (screen: Screen, params?: Record<string, unknown>) => void;
  goBack: () => void;
  cart: CartItem[];
  favorites: string[];
  onSelectRestaurant: (r: Restaurant) => void;
  onSelectMenuItem: (m: MenuItem) => void;
  onAddToCart: (item: MenuItem) => void;
  onUpdateCart: (itemId: string, quantity: number) => void;
  selectedRestaurant?: Restaurant;
}

export function RestaurantListingScreen({ navigate, goBack, cart, favorites, onSelectRestaurant }: Props) {
  const [view, setView] = useState<'grid' | 'list'>('list');
  const [sortBy, setSortBy] = useState('rating');
  const [filterOpen, setFilterOpen] = useState(false);

  const sorted = [...RESTAURANTS].sort((a, b) => {
    if (sortBy === 'rating') return b.rating - a.rating;
    if (sortBy === 'time') return parseInt(a.time) - parseInt(b.time);
    if (sortBy === 'distance') return parseFloat(a.distance) - parseFloat(b.distance);
    return 0;
  });

  const handleClick = (r: Restaurant) => {
    onSelectRestaurant(r);
    navigate('restaurant-detail');
  };

  return (
    <div className="flex flex-col h-full bg-white">
      <StatusBar />
      <div className="px-4 pt-3 pb-4" style={{ background: 'linear-gradient(160deg, #FF6B35 0%, #FF8C00 100%)' }}>
        <div className="flex items-center gap-3 mb-3">
          <button onClick={goBack} className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center">
            <ArrowLeft size={18} color="white" />
          </button>
          <div className="flex-1">
            <h1 style={{ fontSize: 18, fontWeight: 800, color: 'white' }}>Restaurants Near You</h1>
            <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.8)' }}>123 Main St, New York</p>
          </div>
          <button className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center">
            <Search size={16} color="white" />
          </button>
        </div>

        {/* Sort options */}
        <div className="flex gap-2 overflow-x-auto" style={{ scrollbarWidth: 'none' }}>
          {[
            { key: 'rating', label: '⭐ Top Rated' },
            { key: 'time', label: '⚡ Fastest' },
            { key: 'distance', label: '📍 Nearest' },
            { key: 'price', label: '💰 Budget' },
          ].map(({ key, label }) => (
            <button
              key={key}
              onClick={() => setSortBy(key)}
              className="flex-shrink-0 px-3 py-1.5 rounded-full text-sm font-semibold transition-all"
              style={{
                background: sortBy === key ? 'white' : 'rgba(255,255,255,0.2)',
                color: sortBy === key ? '#FF6B35' : 'white',
                fontSize: 12,
                fontWeight: 600,
              }}
            >
              {label}
            </button>
          ))}
          <button
            onClick={() => setFilterOpen(!filterOpen)}
            className="flex-shrink-0 px-3 py-1.5 rounded-full flex items-center gap-1"
            style={{ background: 'rgba(255,255,255,0.2)', color: 'white', fontSize: 12, fontWeight: 600 }}
          >
            <Filter size={12} />
            Filters
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3" style={{ scrollbarWidth: 'none' }}>
        <div className="flex items-center justify-between mb-1">
          <p style={{ fontSize: 13, color: '#888' }}>{sorted.length} restaurants found</p>
        </div>
        {sorted.map(r => (
          <RestaurantCard key={r.id} restaurant={r} onClick={() => handleClick(r)} horizontal />
        ))}
      </div>

      <BottomNav active="search" navigate={navigate} cartCount={cart.reduce((s, i) => s + i.quantity, 0)} />
    </div>
  );
}

interface RestaurantDetailProps extends Props {
  selectedRestaurant?: Restaurant;
}

export function RestaurantDetailScreen({ navigate, goBack, cart, favorites, selectedRestaurant, onSelectMenuItem }: RestaurantDetailProps) {
  const restaurant = selectedRestaurant || RESTAURANTS[0];
  const [isFav, setIsFav] = useState(restaurant.isFavorite || false);
  const [activeTab, setActiveTab] = useState<'menu' | 'reviews' | 'info'>('menu');

  const reviews = [
    { name: 'Sarah M.', rating: 5, comment: 'Amazing burgers! Super fast delivery too.', time: '2 days ago', avatar: '👩' },
    { name: 'Jake T.', rating: 4, comment: 'Good food, portions could be bigger.', time: '1 week ago', avatar: '🧑' },
    { name: 'Lisa K.', rating: 5, comment: 'Best in town! Crispy fries, juicy burgers.', time: '2 weeks ago', avatar: '👩‍🦱' },
  ];

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Hero image */}
      <div className="relative h-56 bg-gray-200 flex-shrink-0">
        <img src={restaurant.image} alt={restaurant.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, rgba(0,0,0,0.3) 0%, transparent 40%, rgba(0,0,0,0.2) 100%)' }} />

        <StatusBar dark />

        <div className="absolute top-12 left-4 right-4 flex items-center justify-between">
          <button onClick={goBack} className="w-9 h-9 rounded-full bg-black/30 backdrop-blur-sm flex items-center justify-center">
            <ArrowLeft size={18} color="white" />
          </button>
          <div className="flex gap-2">
            <button className="w-9 h-9 rounded-full bg-black/30 backdrop-blur-sm flex items-center justify-center">
              <Share2 size={16} color="white" />
            </button>
            <button onClick={() => setIsFav(!isFav)} className="w-9 h-9 rounded-full bg-black/30 backdrop-blur-sm flex items-center justify-center">
              <Heart size={16} fill={isFav ? '#FF6B35' : 'none'} color={isFav ? '#FF6B35' : 'white'} />
            </button>
          </div>
        </div>

        {!restaurant.isOpen && (
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            <div className="bg-black/70 px-6 py-3 rounded-2xl">
              <p style={{ color: 'white', fontSize: 16, fontWeight: 700 }}>Restaurant Closed</p>
              <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: 12, textAlign: 'center' }}>Opens at 10:00 AM</p>
            </div>
          </div>
        )}
      </div>

      {/* Info card */}
      <div className="px-4 py-3 border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}>
        <div className="flex items-start justify-between">
          <div>
            <h1 style={{ fontSize: 20, fontWeight: 800, color: '#111' }}>{restaurant.name}</h1>
            <p style={{ fontSize: 12, color: '#888', marginTop: 2 }}>{restaurant.cuisine}</p>
            <div className="flex flex-wrap gap-1 mt-2">
              {restaurant.tags.map(tag => (
                <span key={tag} className="px-2 py-0.5 rounded-lg" style={{ background: '#F5F5F5', fontSize: 11, color: '#666' }}>{tag}</span>
              ))}
            </div>
          </div>
          <RatingBadge rating={restaurant.rating} />
        </div>

        <div className="flex items-center gap-4 mt-3">
          <div className="flex items-center gap-1.5">
            <div className="w-7 h-7 rounded-full flex items-center justify-center" style={{ background: '#FFF0EA' }}>
              <Clock size={14} color="#FF6B35" />
            </div>
            <div>
              <p style={{ fontSize: 11, color: '#aaa' }}>Delivery</p>
              <p style={{ fontSize: 12, fontWeight: 700, color: '#111' }}>{restaurant.time}</p>
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-7 h-7 rounded-full flex items-center justify-center" style={{ background: '#FFF0EA' }}>
              <MapPin size={14} color="#FF6B35" />
            </div>
            <div>
              <p style={{ fontSize: 11, color: '#aaa' }}>Distance</p>
              <p style={{ fontSize: 12, fontWeight: 700, color: '#111' }}>{restaurant.distance}</p>
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-7 h-7 rounded-full flex items-center justify-center" style={{ background: '#FFF0EA' }}>
              <Star size={14} color="#FF6B35" />
            </div>
            <div>
              <p style={{ fontSize: 11, color: '#aaa' }}>Ratings</p>
              <p style={{ fontSize: 12, fontWeight: 700, color: '#111' }}>{restaurant.totalRatings.toLocaleString()}</p>
            </div>
          </div>
        </div>

        {restaurant.offer && (
          <div className="mt-3 flex items-center gap-2 p-2.5 rounded-xl" style={{ background: '#FFF0EA' }}>
            <span style={{ fontSize: 18 }}>🏷</span>
            <div>
              <p style={{ fontSize: 12, fontWeight: 700, color: '#FF6B35' }}>{restaurant.offer}</p>
              <p style={{ fontSize: 11, color: '#888' }}>Use code: SAVE20</p>
            </div>
          </div>
        )}
      </div>

      {/* Tabs */}
      <div className="flex border-b" style={{ borderColor: 'rgba(0,0,0,0.08)' }}>
        {(['menu', 'reviews', 'info'] as const).map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className="flex-1 py-3 capitalize"
            style={{
              fontSize: 14,
              fontWeight: activeTab === tab ? 700 : 500,
              color: activeTab === tab ? '#FF6B35' : '#888',
              borderBottom: activeTab === tab ? '2px solid #FF6B35' : '2px solid transparent',
            }}
          >
            {tab === 'menu' ? '🍽 Menu' : tab === 'reviews' ? '⭐ Reviews' : '📍 Info'}
          </button>
        ))}
      </div>

      {/* Tab content */}
      <div className="flex-1 overflow-y-auto" style={{ scrollbarWidth: 'none' }}>
        {activeTab === 'menu' && (
          <div className="px-4 pb-4">
            <button
              onClick={() => navigate('food-menu')}
              className="w-full flex items-center justify-between py-4 border-b"
              style={{ borderColor: 'rgba(0,0,0,0.06)' }}
            >
              <div className="flex items-center gap-2">
                <span style={{ fontSize: 16, fontWeight: 700, color: '#111' }}>View Full Menu</span>
                <span className="px-2 py-0.5 rounded-full text-white" style={{ background: '#FF6B35', fontSize: 11, fontWeight: 700 }}>
                  {MENU_ITEMS.length}+ items
                </span>
              </div>
              <ChevronRight size={18} color="#FF6B35" />
            </button>

            <p style={{ fontSize: 13, fontWeight: 700, color: '#111', marginTop: 12, marginBottom: 4 }}>Bestsellers</p>
            {MENU_ITEMS.filter(m => m.isBestSeller).map(item => {
              const cartItem = cart.find(c => c.item.id === item.id);
              return (
                <MenuItemCard
                  key={item.id}
                  item={item}
                  onAdd={() => {
                    onSelectMenuItem(item);
                    navigate('food-detail');
                  }}
                  quantity={cartItem?.quantity || 0}
                />
              );
            })}
          </div>
        )}

        {activeTab === 'reviews' && (
          <div className="px-4 py-4">
            <div className="flex items-center gap-4 mb-5 p-4 rounded-2xl" style={{ background: '#FFF0EA' }}>
              <div className="text-center">
                <p style={{ fontSize: 40, fontWeight: 900, color: '#FF6B35' }}>{restaurant.rating}</p>
                <div className="flex gap-0.5">
                  {[1,2,3,4,5].map(i => (
                    <Star key={i} size={12} fill={i <= Math.floor(restaurant.rating) ? '#FF6B35' : '#ddd'} color="transparent" />
                  ))}
                </div>
                <p style={{ fontSize: 11, color: '#888', marginTop: 2 }}>{restaurant.totalRatings.toLocaleString()} ratings</p>
              </div>
              <div className="flex-1 space-y-1">
                {[5,4,3,2,1].map(star => (
                  <div key={star} className="flex items-center gap-2">
                    <span style={{ fontSize: 11, color: '#888', width: 8 }}>{star}</span>
                    <div className="flex-1 h-2 rounded-full overflow-hidden" style={{ background: '#E5E7EB' }}>
                      <div className="h-full rounded-full" style={{ background: '#FF6B35', width: `${star === 5 ? 65 : star === 4 ? 20 : star === 3 ? 10 : star === 2 ? 3 : 2}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="space-y-4">
              {reviews.map((r, i) => (
                <div key={i} className="p-3 rounded-2xl" style={{ background: '#F9F9F9' }}>
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: '#FFF0EA' }}>
                      <span>{r.avatar}</span>
                    </div>
                    <div className="flex-1">
                      <p style={{ fontSize: 13, fontWeight: 700 }}>{r.name}</p>
                      <div className="flex items-center gap-1">
                        {[1,2,3,4,5].map(s => <Star key={s} size={10} fill={s <= r.rating ? '#F59E0B' : '#ddd'} color="transparent" />)}
                        <span style={{ fontSize: 11, color: '#888' }}>{r.time}</span>
                      </div>
                    </div>
                  </div>
                  <p style={{ fontSize: 13, color: '#555', lineHeight: 1.5 }}>{r.comment}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'info' && (
          <div className="px-4 py-4 space-y-4">
            {[
              { label: 'Address', value: '456 Food Street, New York, NY 10001', icon: '📍' },
              { label: 'Phone', value: '+1 (555) 234-5678', icon: '📞' },
              { label: 'Hours', value: 'Mon-Sun: 10:00 AM – 11:00 PM', icon: '🕐' },
              { label: 'Delivery radius', value: 'Up to 10 km', icon: '🚴' },
              { label: 'Min. order', value: '$8.00', icon: '🛍' },
              { label: 'Payment', value: 'Card, UPI, Cash, Wallet', icon: '💳' },
            ].map(({ label, value, icon }) => (
              <div key={label} className="flex items-start gap-3 p-3 rounded-2xl" style={{ background: '#F9F9F9' }}>
                <span style={{ fontSize: 20 }}>{icon}</span>
                <div>
                  <p style={{ fontSize: 12, color: '#888' }}>{label}</p>
                  <p style={{ fontSize: 14, fontWeight: 600, color: '#111' }}>{value}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export function FoodMenuScreen({ navigate, goBack, cart, onSelectMenuItem, onAddToCart, onUpdateCart }: Props) {
  const categories = [...new Set(MENU_ITEMS.map(m => m.category))];
  const [activeCategory, setActiveCategory] = useState(categories[0]);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredItems = MENU_ITEMS.filter(m => {
    const matchesCategory = m.category === activeCategory;
    const matchesSearch = !searchQuery || m.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const cartTotal = cart.reduce((sum, item) => sum + item.item.price * item.quantity, 0);
  const cartCount = cart.reduce((s, i) => s + i.quantity, 0);

  return (
    <div className="flex flex-col h-full bg-white">
      <StatusBar />
      <div className="px-4 pt-3 pb-3" style={{ background: 'linear-gradient(160deg, #FF6B35 0%, #FF8C00 100%)' }}>
        <div className="flex items-center gap-3 mb-3">
          <button onClick={goBack} className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center">
            <ArrowLeft size={18} color="white" />
          </button>
          <div className="flex-1">
            <h1 style={{ fontSize: 17, fontWeight: 800, color: 'white' }}>Burger Palace Menu</h1>
          </div>
        </div>
        <div className="flex items-center gap-2 bg-white/20 rounded-xl px-3 py-2">
          <Search size={15} color="rgba(255,255,255,0.8)" />
          <input
            type="text"
            placeholder="Search menu..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="flex-1 bg-transparent outline-none"
            style={{ fontSize: 13, color: 'white' }}
          />
        </div>
      </div>

      {/* Category tabs */}
      <div className="overflow-x-auto border-b" style={{ scrollbarWidth: 'none', borderColor: 'rgba(0,0,0,0.06)' }}>
        <div className="flex px-4 py-2 gap-2">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className="flex-shrink-0 px-4 py-1.5 rounded-full transition-all"
              style={{
                background: activeCategory === cat ? '#FF6B35' : '#F5F5F5',
                color: activeCategory === cat ? 'white' : '#666',
                fontSize: 13,
                fontWeight: activeCategory === cat ? 700 : 500,
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4" style={{ scrollbarWidth: 'none' }}>
        <div className="flex items-center gap-2 py-3">
          <div className="w-1 h-4 rounded-full" style={{ background: '#FF6B35' }} />
          <h3 style={{ fontSize: 15, fontWeight: 700, color: '#111' }}>{activeCategory}</h3>
          <span style={{ fontSize: 12, color: '#888' }}>({filteredItems.length} items)</span>
        </div>

        {filteredItems.map(item => {
          const cartItem = cart.find(c => c.item.id === item.id);
          return (
            <MenuItemCard
              key={item.id}
              item={item}
              onAdd={() => {
                onSelectMenuItem(item);
                navigate('food-detail');
              }}
              quantity={cartItem?.quantity || 0}
              onIncrement={() => onUpdateCart(item.id, (cartItem?.quantity || 0) + 1)}
              onDecrement={() => onUpdateCart(item.id, (cartItem?.quantity || 0) - 1)}
            />
          );
        })}

        <div className="h-24" />
      </div>

      {cartCount > 0 && (
        <div className="px-4 pb-4">
          <button
            onClick={() => navigate('cart')}
            className="w-full flex items-center justify-between px-5 py-3.5 rounded-2xl text-white"
            style={{ background: 'linear-gradient(135deg, #FF6B35, #FF8C00)', boxShadow: '0 8px 24px rgba(255,107,53,0.35)' }}
          >
            <div className="w-7 h-7 rounded-lg bg-white/20 flex items-center justify-center">
              <span style={{ fontSize: 13, fontWeight: 700, color: 'white' }}>{cartCount}</span>
            </div>
            <span style={{ fontSize: 15, fontWeight: 700 }}>View Cart</span>
            <span style={{ fontSize: 15, fontWeight: 700 }}>${cartTotal.toFixed(2)}</span>
          </button>
        </div>
      )}
    </div>
  );
}

export function FoodItemDetailScreen({ navigate, goBack, cart, selectedMenuItem, onAddToCart, onUpdateCart }: Props & { selectedMenuItem?: MenuItem }) {
  const item = selectedMenuItem || MENU_ITEMS[0];
  const cartItem = cart.find(c => c.item.id === item.id);
  const [quantity, setQuantity] = useState(cartItem?.quantity || 1);
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [note, setNote] = useState('');

  const addons = [
    { name: 'Extra Cheese', price: 1.50 },
    { name: 'Bacon Strips', price: 2.00 },
    { name: 'Avocado', price: 1.00 },
    { name: 'Extra Sauce', price: 0.50 },
    { name: 'Jalapeños', price: 0.75 },
  ];

  const addonTotal = selectedAddons.reduce((sum, a) => {
    const addon = addons.find(ad => ad.name === a);
    return sum + (addon?.price || 0);
  }, 0);

  const total = (item.price + addonTotal) * quantity;

  const toggleAddon = (name: string) => {
    setSelectedAddons(prev => prev.includes(name) ? prev.filter(a => a !== name) : [...prev, name]);
  };

  const handleAddToCart = () => {
    onAddToCart(item);
    navigate('add-to-cart');
  };

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Hero */}
      <div className="relative h-64 bg-gray-100 flex-shrink-0">
        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, rgba(0,0,0,0.3), transparent)' }} />
        <StatusBar dark />
        <div className="absolute top-12 left-4 right-4 flex items-center justify-between">
          <button onClick={goBack} className="w-9 h-9 rounded-full bg-black/30 backdrop-blur-sm flex items-center justify-center">
            <ArrowLeft size={18} color="white" />
          </button>
          <button className="w-9 h-9 rounded-full bg-black/30 backdrop-blur-sm flex items-center justify-center">
            <Heart size={16} color="white" />
          </button>
        </div>
        {item.isBestSeller && (
          <div className="absolute bottom-3 left-3 px-3 py-1 rounded-full" style={{ background: '#FF6B35' }}>
            <span style={{ fontSize: 11, fontWeight: 700, color: 'white' }}>⭐ Bestseller</span>
          </div>
        )}
      </div>

      <div className="flex-1 overflow-y-auto" style={{ scrollbarWidth: 'none' }}>
        <div className="px-4 pt-4">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <div className={`w-4 h-4 rounded-sm border-2 flex items-center justify-center ${item.isVeg ? 'border-green-500' : 'border-red-500'}`}>
                  <div className={`w-2 h-2 rounded-full ${item.isVeg ? 'bg-green-500' : 'bg-red-500'}`} />
                </div>
                <span style={{ fontSize: 11, color: item.isVeg ? '#22C55E' : '#EF4444' }}>{item.isVeg ? 'Vegetarian' : 'Non-Veg'}</span>
                {item.isSpicy && <span style={{ fontSize: 13 }}>🌶️ Spicy</span>}
              </div>
              <h1 style={{ fontSize: 22, fontWeight: 800, color: '#111' }}>{item.name}</h1>
            </div>
            <div>
              <p style={{ fontSize: 24, fontWeight: 900, color: '#FF6B35' }}>${item.price.toFixed(2)}</p>
            </div>
          </div>

          {item.rating && item.calories && (
            <div className="flex gap-3 mt-3">
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl" style={{ background: '#F9F9F9' }}>
                <Star size={13} fill="#F59E0B" color="#F59E0B" />
                <span style={{ fontSize: 12, fontWeight: 600 }}>{item.rating} Rating</span>
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl" style={{ background: '#F9F9F9' }}>
                <span style={{ fontSize: 13 }}>🔥</span>
                <span style={{ fontSize: 12, fontWeight: 600 }}>{item.calories} Cal</span>
              </div>
            </div>
          )}

          <p style={{ fontSize: 13, color: '#666', lineHeight: 1.6, marginTop: 12 }}>{item.description}</p>

          {/* Add-ons */}
          <div className="mt-5">
            <h3 style={{ fontSize: 15, fontWeight: 700, color: '#111', marginBottom: 10 }}>Customize Your Order</h3>
            <div className="space-y-2">
              {addons.map(addon => (
                <button
                  key={addon.name}
                  onClick={() => toggleAddon(addon.name)}
                  className="flex items-center justify-between w-full p-3 rounded-2xl border-2 transition-all"
                  style={{
                    borderColor: selectedAddons.includes(addon.name) ? '#FF6B35' : '#E5E7EB',
                    background: selectedAddons.includes(addon.name) ? '#FFF0EA' : 'white',
                  }}
                >
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 rounded border-2 flex items-center justify-center" style={{
                      borderColor: selectedAddons.includes(addon.name) ? '#FF6B35' : '#ddd',
                      background: selectedAddons.includes(addon.name) ? '#FF6B35' : 'white',
                    }}>
                      {selectedAddons.includes(addon.name) && <span style={{ color: 'white', fontSize: 12 }}>✓</span>}
                    </div>
                    <span style={{ fontSize: 14, fontWeight: 500, color: '#111' }}>{addon.name}</span>
                  </div>
                  <span style={{ fontSize: 13, fontWeight: 600, color: '#FF6B35' }}>+${addon.price.toFixed(2)}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Special note */}
          <div className="mt-4">
            <h3 style={{ fontSize: 15, fontWeight: 700, color: '#111', marginBottom: 8 }}>Special Instructions</h3>
            <textarea
              value={note}
              onChange={e => setNote(e.target.value)}
              placeholder="e.g. No onions, extra spicy, well done..."
              className="w-full rounded-2xl p-3 outline-none resize-none"
              style={{ background: '#F5F5F5', fontSize: 13, color: '#333', minHeight: 80 }}
            />
          </div>

          <div className="h-6" />
        </div>
      </div>

      {/* Bottom action */}
      <div className="px-4 pb-5 pt-3 border-t" style={{ borderColor: 'rgba(0,0,0,0.06)' }}>
        <div className="flex items-center gap-3">
          {/* Quantity */}
          <div className="flex items-center gap-3 px-4 py-3 rounded-2xl" style={{ background: '#F5F5F5' }}>
            <button
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              style={{ fontSize: 20, fontWeight: 700, color: '#FF6B35', lineHeight: 1 }}
            >-</button>
            <span style={{ fontSize: 16, fontWeight: 700, color: '#111', minWidth: 20, textAlign: 'center' }}>{quantity}</span>
            <button
              onClick={() => setQuantity(quantity + 1)}
              style={{ fontSize: 20, fontWeight: 700, color: '#FF6B35', lineHeight: 1 }}
            >+</button>
          </div>

          {/* Add to cart button */}
          <button
            onClick={handleAddToCart}
            className="flex-1 py-3.5 rounded-2xl text-white flex items-center justify-between px-4"
            style={{ background: 'linear-gradient(135deg, #FF6B35, #FF8C00)', boxShadow: '0 8px 24px rgba(255,107,53,0.35)' }}
          >
            <span style={{ fontSize: 14, fontWeight: 700 }}>Add to Cart</span>
            <span style={{ fontSize: 14, fontWeight: 700 }}>${total.toFixed(2)}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export function AddToCartScreen({ navigate, goBack, cart, selectedMenuItem }: Props & { selectedMenuItem?: MenuItem }) {
  const item = selectedMenuItem || MENU_ITEMS[0];

  return (
    <div className="flex flex-col h-full bg-white">
      <StatusBar />
      <div className="px-4 pt-4">
        <button onClick={goBack} className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center">
          <ArrowLeft size={20} color="#111" />
        </button>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center px-6 text-center">
        <div className="w-32 h-32 rounded-3xl overflow-hidden mb-6" style={{ boxShadow: '0 16px 48px rgba(0,0,0,0.15)' }}>
          <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
        </div>

        <div className="w-16 h-16 rounded-full flex items-center justify-center mb-4" style={{ background: '#F0FFF4' }}>
          <span style={{ fontSize: 36 }}>✅</span>
        </div>

        <h2 style={{ fontSize: 22, fontWeight: 800, color: '#111' }}>Added to Cart!</h2>
        <p style={{ fontSize: 14, color: '#888', marginTop: 8, lineHeight: 1.5 }}>
          <span style={{ fontWeight: 600, color: '#111' }}>{item.name}</span> has been added to your cart
        </p>
        <p style={{ fontSize: 20, fontWeight: 900, color: '#FF6B35', marginTop: 8 }}>${item.price.toFixed(2)}</p>

        {/* Cart summary */}
        <div className="w-full mt-8 p-4 rounded-2xl" style={{ background: '#FFF0EA' }}>
          <div className="flex items-center justify-between mb-3">
            <span style={{ fontSize: 14, fontWeight: 700, color: '#111' }}>Cart Summary</span>
            <span style={{ fontSize: 13, color: '#FF6B35', fontWeight: 600 }}>{cart.reduce((s, i) => s + i.quantity, 0)} items</span>
          </div>
          {cart.slice(-3).map(ci => (
            <div key={ci.item.id} className="flex items-center justify-between py-1">
              <span style={{ fontSize: 13, color: '#555' }}>{ci.item.name} x{ci.quantity}</span>
              <span style={{ fontSize: 13, fontWeight: 600, color: '#111' }}>${(ci.item.price * ci.quantity).toFixed(2)}</span>
            </div>
          ))}
          <div className="flex items-center justify-between pt-2 mt-2 border-t" style={{ borderColor: 'rgba(0,0,0,0.1)' }}>
            <span style={{ fontSize: 14, fontWeight: 700, color: '#111' }}>Total</span>
            <span style={{ fontSize: 16, fontWeight: 900, color: '#FF6B35' }}>
              ${cart.reduce((s, i) => s + i.item.price * i.quantity, 0).toFixed(2)}
            </span>
          </div>
        </div>
      </div>

      <div className="px-4 pb-6 flex gap-3">
        <button
          onClick={() => navigate('food-menu')}
          className="flex-1 py-3.5 rounded-2xl border-2"
          style={{ borderColor: '#FF6B35', color: '#FF6B35', fontSize: 14, fontWeight: 700 }}
        >
          Add More
        </button>
        <button
          onClick={() => navigate('cart')}
          className="flex-1 py-3.5 rounded-2xl text-white"
          style={{ background: 'linear-gradient(135deg, #FF6B35, #FF8C00)', fontSize: 14, fontWeight: 700, boxShadow: '0 8px 24px rgba(255,107,53,0.3)' }}
        >
          Go to Cart
        </button>
      </div>
    </div>
  );
}
