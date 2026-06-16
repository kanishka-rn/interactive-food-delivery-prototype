import { type ReactNode } from 'react';
import { ArrowLeft, Home, Search, Heart, ShoppingBag, User, Star, Clock, MapPin, ChevronRight } from 'lucide-react';
import type { Screen } from './types';

interface StatusBarProps {
  dark?: boolean;
}

export function StatusBar({ dark = false }: StatusBarProps) {
  return (
    <div className={`flex items-center justify-between px-5 pt-3 pb-1 ${dark ? 'text-white' : 'text-gray-800'}`} style={{ fontSize: 12, fontWeight: 600 }}>
      <span>9:41</span>
      <div className="flex items-center gap-1">
        <svg width="16" height="12" viewBox="0 0 16 12" fill="currentColor">
          <rect x="0" y="4" width="3" height="8" rx="1" opacity="0.4" />
          <rect x="4.5" y="2.5" width="3" height="9.5" rx="1" opacity="0.6" />
          <rect x="9" y="0.5" width="3" height="11.5" rx="1" opacity="0.8" />
          <rect x="13.5" y="0" width="2.5" height="12" rx="1" />
        </svg>
        <svg width="15" height="12" viewBox="0 0 15 12" fill="currentColor">
          <path d="M7.5 2.5C9.8 2.5 11.9 3.5 13.4 5.1L14.5 4C12.7 2.1 10.2 1 7.5 1C4.8 1 2.3 2.1 0.5 4L1.6 5.1C3.1 3.5 5.2 2.5 7.5 2.5Z" opacity="0.4"/>
          <path d="M7.5 5C9 5 10.4 5.6 11.4 6.6L12.5 5.5C11.2 4.2 9.4 3.5 7.5 3.5C5.6 3.5 3.8 4.2 2.5 5.5L3.6 6.6C4.6 5.6 6 5 7.5 5Z" opacity="0.7"/>
          <circle cx="7.5" cy="9.5" r="1.5" />
        </svg>
        <div className="flex items-center gap-0.5">
          <div className={`w-6 h-3 rounded-sm border ${dark ? 'border-white/60' : 'border-gray-400'} p-px relative`}>
            <div className={`h-full rounded-sm ${dark ? 'bg-white' : 'bg-gray-800'}`} style={{ width: '80%' }} />
          </div>
        </div>
      </div>
    </div>
  );
}

interface BottomNavProps {
  active: 'home' | 'search' | 'cart' | 'favorites' | 'profile';
  navigate: (screen: Screen) => void;
  cartCount?: number;
}

export function BottomNav({ active, navigate, cartCount = 0 }: BottomNavProps) {
  const items = [
    { key: 'home' as const, icon: Home, label: 'Home', screen: 'home' as Screen },
    { key: 'search' as const, icon: Search, label: 'Search', screen: 'search' as Screen },
    { key: 'cart' as const, icon: ShoppingBag, label: 'Cart', screen: 'cart' as Screen },
    { key: 'favorites' as const, icon: Heart, label: 'Saved', screen: 'favorites' as Screen },
    { key: 'profile' as const, icon: User, label: 'Profile', screen: 'profile' as Screen },
  ];

  return (
    <div className="flex items-center border-t bg-white" style={{ borderColor: 'rgba(0,0,0,0.08)', paddingBottom: 'env(safe-area-inset-bottom)' }}>
      {items.map(({ key, icon: Icon, label, screen }) => (
        <button
          key={key}
          onClick={() => navigate(screen)}
          className="flex-1 flex flex-col items-center py-2.5 gap-0.5 relative"
        >
          <div className="relative">
            <Icon
              size={22}
              strokeWidth={active === key ? 2.5 : 1.8}
              color={active === key ? '#FF6B35' : '#999'}
            />
            {key === 'cart' && cartCount > 0 && (
              <div className="absolute -top-1 -right-1 w-4 h-4 rounded-full flex items-center justify-center" style={{ background: '#FF6B35', fontSize: 9, color: 'white', fontWeight: 700 }}>
                {cartCount}
              </div>
            )}
          </div>
          <span style={{ fontSize: 10, fontWeight: active === key ? 600 : 400, color: active === key ? '#FF6B35' : '#999' }}>
            {label}
          </span>
        </button>
      ))}
    </div>
  );
}

interface BackHeaderProps {
  title: string;
  onBack: () => void;
  rightElement?: ReactNode;
  dark?: boolean;
}

export function BackHeader({ title, onBack, rightElement, dark = false }: BackHeaderProps) {
  return (
    <div className={`flex items-center justify-between px-4 py-3 ${dark ? 'text-white' : 'text-gray-900'}`}>
      <button
        onClick={onBack}
        className={`w-9 h-9 rounded-full flex items-center justify-center ${dark ? 'bg-white/20' : 'bg-gray-100'}`}
      >
        <ArrowLeft size={20} color={dark ? 'white' : '#111'} />
      </button>
      <span style={{ fontSize: 16, fontWeight: 700 }}>{title}</span>
      <div className="w-9">{rightElement}</div>
    </div>
  );
}

interface RatingBadgeProps {
  rating: number;
  small?: boolean;
}

export function RatingBadge({ rating, small = false }: RatingBadgeProps) {
  return (
    <div className="flex items-center gap-1 rounded-full px-2 py-0.5" style={{ background: '#22C55E' }}>
      <Star size={small ? 10 : 12} fill="white" color="white" />
      <span style={{ fontSize: small ? 11 : 12, fontWeight: 700, color: 'white' }}>{rating}</span>
    </div>
  );
}

interface RestaurantCardProps {
  restaurant: {
    id: string;
    name: string;
    cuisine: string;
    rating: number;
    time: string;
    distance: string;
    priceRange: string;
    image: string;
    offer?: string;
    isOpen: boolean;
  };
  onClick: () => void;
  horizontal?: boolean;
}

export function RestaurantCard({ restaurant, onClick, horizontal = false }: RestaurantCardProps) {
  if (horizontal) {
    return (
      <button onClick={onClick} className="flex items-center gap-3 w-full text-left bg-white rounded-2xl p-3" style={{ boxShadow: '0 1px 8px rgba(0,0,0,0.06)' }}>
        <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 bg-gray-100">
          <img src={restaurant.image} alt={restaurant.name} className="w-full h-full object-cover" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between">
            <span style={{ fontSize: 14, fontWeight: 700 }} className="text-gray-900 truncate">{restaurant.name}</span>
            <RatingBadge rating={restaurant.rating} small />
          </div>
          <p style={{ fontSize: 12 }} className="text-gray-500 truncate mt-0.5">{restaurant.cuisine}</p>
          <div className="flex items-center gap-2 mt-1">
            <div className="flex items-center gap-1">
              <Clock size={11} color="#888" />
              <span style={{ fontSize: 11, color: '#888' }}>{restaurant.time}</span>
            </div>
            <span style={{ fontSize: 11, color: '#ccc' }}>·</span>
            <div className="flex items-center gap-1">
              <MapPin size={11} color="#888" />
              <span style={{ fontSize: 11, color: '#888' }}>{restaurant.distance}</span>
            </div>
            <span style={{ fontSize: 11, color: '#ccc' }}>·</span>
            <span style={{ fontSize: 11, color: '#888' }}>{restaurant.priceRange}</span>
          </div>
          {restaurant.offer && (
            <div className="mt-1.5 rounded-md px-2 py-0.5 inline-flex" style={{ background: '#FFF0EA' }}>
              <span style={{ fontSize: 10, fontWeight: 600, color: '#FF6B35' }}>🏷 {restaurant.offer}</span>
            </div>
          )}
        </div>
      </button>
    );
  }

  return (
    <button onClick={onClick} className="w-full text-left bg-white rounded-2xl overflow-hidden" style={{ boxShadow: '0 1px 8px rgba(0,0,0,0.08)' }}>
      <div className="relative">
        <div className="h-36 bg-gray-100">
          <img src={restaurant.image} alt={restaurant.name} className="w-full h-full object-cover" />
        </div>
        {!restaurant.isOpen && (
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            <span style={{ fontSize: 14, fontWeight: 700, color: 'white', background: 'rgba(0,0,0,0.6)', padding: '4px 12px', borderRadius: 20 }}>Closed Now</span>
          </div>
        )}
        {restaurant.offer && (
          <div className="absolute bottom-2 left-2 rounded-lg px-2 py-1" style={{ background: '#FF6B35' }}>
            <span style={{ fontSize: 10, fontWeight: 700, color: 'white' }}>🏷 {restaurant.offer}</span>
          </div>
        )}
      </div>
      <div className="p-3">
        <div className="flex items-center justify-between">
          <span style={{ fontSize: 15, fontWeight: 700 }} className="text-gray-900">{restaurant.name}</span>
          <RatingBadge rating={restaurant.rating} />
        </div>
        <p style={{ fontSize: 12 }} className="text-gray-500 mt-0.5">{restaurant.cuisine}</p>
        <div className="flex items-center gap-2 mt-2">
          <div className="flex items-center gap-1">
            <Clock size={12} color="#888" />
            <span style={{ fontSize: 12, color: '#888' }}>{restaurant.time}</span>
          </div>
          <span style={{ color: '#ddd' }}>·</span>
          <div className="flex items-center gap-1">
            <MapPin size={12} color="#888" />
            <span style={{ fontSize: 12, color: '#888' }}>{restaurant.distance}</span>
          </div>
          <span style={{ color: '#ddd' }}>·</span>
          <span style={{ fontSize: 12, color: '#888' }}>{restaurant.priceRange}</span>
        </div>
      </div>
    </button>
  );
}

interface MenuItemCardProps {
  item: {
    id: string;
    name: string;
    description: string;
    price: number;
    image: string;
    isVeg: boolean;
    isBestSeller?: boolean;
    isSpicy?: boolean;
    rating?: number;
  };
  onAdd: () => void;
  quantity?: number;
  onIncrement?: () => void;
  onDecrement?: () => void;
}

export function MenuItemCard({ item, onAdd, quantity = 0, onIncrement, onDecrement }: MenuItemCardProps) {
  return (
    <div className="flex gap-3 py-3 border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-1.5 mb-1">
          <div className={`w-4 h-4 rounded-sm border-2 flex items-center justify-center flex-shrink-0 ${item.isVeg ? 'border-green-500' : 'border-red-500'}`}>
            <div className={`w-2 h-2 rounded-full ${item.isVeg ? 'bg-green-500' : 'bg-red-500'}`} />
          </div>
          {item.isBestSeller && (
            <span style={{ fontSize: 10, fontWeight: 600, color: '#FF6B35', background: '#FFF0EA', padding: '1px 6px', borderRadius: 4 }}>⭐ Bestseller</span>
          )}
          {item.isSpicy && (
            <span style={{ fontSize: 10 }}>🌶️</span>
          )}
        </div>
        <p style={{ fontSize: 14, fontWeight: 600 }} className="text-gray-900">{item.name}</p>
        {item.rating && (
          <div className="flex items-center gap-1 mt-0.5">
            <Star size={11} fill="#F59E0B" color="#F59E0B" />
            <span style={{ fontSize: 11, color: '#888' }}>{item.rating}</span>
          </div>
        )}
        <p style={{ fontSize: 11, color: '#888', lineHeight: 1.4 }} className="mt-1 line-clamp-2">{item.description}</p>
        <p style={{ fontSize: 15, fontWeight: 700 }} className="text-gray-900 mt-2">${item.price.toFixed(2)}</p>
      </div>
      <div className="flex flex-col items-center gap-2 flex-shrink-0">
        <div className="w-20 h-20 rounded-xl overflow-hidden bg-gray-100">
          <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
        </div>
        {quantity === 0 ? (
          <button
            onClick={onAdd}
            className="w-20 py-1.5 rounded-xl border-2 text-center"
            style={{ borderColor: '#FF6B35', color: '#FF6B35', fontSize: 13, fontWeight: 700 }}
          >
            ADD
          </button>
        ) : (
          <div className="flex items-center gap-2 w-20 justify-between py-1 px-2 rounded-xl" style={{ background: '#FF6B35' }}>
            <button onClick={onDecrement} style={{ color: 'white', fontSize: 18, fontWeight: 700, lineHeight: 1 }}>-</button>
            <span style={{ fontSize: 13, fontWeight: 700, color: 'white' }}>{quantity}</span>
            <button onClick={onIncrement} style={{ color: 'white', fontSize: 18, fontWeight: 700, lineHeight: 1 }}>+</button>
          </div>
        )}
      </div>
    </div>
  );
}

export function SettingsRow({ icon, label, value, onPress, showArrow = true }: {
  icon: ReactNode;
  label: string;
  value?: string;
  onPress?: () => void;
  showArrow?: boolean;
}) {
  return (
    <button
      onClick={onPress}
      className="flex items-center gap-3 w-full px-4 py-3.5 border-b text-left"
      style={{ borderColor: 'rgba(0,0,0,0.05)' }}
    >
      <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: '#FFF0EA' }}>
        {icon}
      </div>
      <span style={{ fontSize: 14, fontWeight: 500 }} className="flex-1 text-gray-800">{label}</span>
      {value && <span style={{ fontSize: 12, color: '#888' }}>{value}</span>}
      {showArrow && <ChevronRight size={16} color="#bbb" />}
    </button>
  );
}
