import { useState } from 'react';
import { ArrowLeft, Star, LogOut, ChevronRight, ChevronDown, Search } from 'lucide-react';
import { StatusBar, BottomNav, RestaurantCard } from './ui-components';
import { RESTAURANTS, NOTIFICATIONS, ORDER_HISTORY } from './data';
import type { Screen, CartItem, Restaurant } from './types';

interface ProfileProps {
  navigate: (screen: Screen) => void;
  goBack: () => void;
  cart: CartItem[];
  favorites: string[];
  onSelectRestaurant: (r: Restaurant) => void;
}

export function UserProfileScreen({ navigate, cart, goBack }: ProfileProps) {
  const cartCount = cart.reduce((s, i) => s + i.quantity, 0);

  return (
    <div className="flex flex-col h-full bg-white">
      <StatusBar />

      {/* Header */}
      <div className="px-4 pt-3 pb-5" style={{ background: 'linear-gradient(160deg, #FF6B35 0%, #FF8C00 100%)' }}>
        <h1 style={{ fontSize: 20, fontWeight: 800, color: 'white', marginBottom: 16 }}>Profile</h1>
        <div className="flex items-center gap-4">
          <div className="relative">
            <div className="w-20 h-20 rounded-full overflow-hidden border-3 border-white" style={{ borderWidth: 3, borderColor: 'white', background: '#FFF0EA' }}>
              <div className="w-full h-full flex items-center justify-center" style={{ background: '#FFF0EA', fontSize: 36 }}>👨‍💼</div>
            </div>
            <div className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full flex items-center justify-center" style={{ background: '#22C55E', border: '2px solid white' }}>
              <span style={{ fontSize: 12 }}>✏️</span>
            </div>
          </div>
          <div>
            <h2 style={{ fontSize: 20, fontWeight: 800, color: 'white' }}>Alex Johnson</h2>
            <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.85)' }}>alex.johnson@email.com</p>
            <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.85)' }}>+1 (555) 000-0021</p>
          </div>
        </div>

        {/* Stats */}
        <div className="flex gap-3 mt-5">
          {[
            { label: 'Orders', value: '47' },
            { label: 'Reviews', value: '12' },
            { label: 'Saved', value: '8' },
          ].map(({ label, value }) => (
            <div key={label} className="flex-1 py-2 rounded-xl text-center" style={{ background: 'rgba(255,255,255,0.2)' }}>
              <p style={{ fontSize: 20, fontWeight: 900, color: 'white' }}>{value}</p>
              <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.8)' }}>{label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto" style={{ scrollbarWidth: 'none' }}>
        {/* Quick actions */}
        <div className="grid grid-cols-4 gap-2 px-4 py-4">
          {[
            { icon: '📦', label: 'Orders', screen: 'order-history' as Screen },
            { icon: '❤️', label: 'Saved', screen: 'favorites' as Screen },
            { icon: '🏠', label: 'Address', screen: 'delivery-address' as Screen },
            { icon: '💳', label: 'Payments', screen: 'payment' as Screen },
          ].map(({ icon, label, screen }) => (
            <button key={label} onClick={() => navigate(screen)} className="flex flex-col items-center gap-1.5 p-3 rounded-2xl" style={{ background: '#F9F9F9' }}>
              <span style={{ fontSize: 24 }}>{icon}</span>
              <span style={{ fontSize: 11, fontWeight: 600, color: '#555' }}>{label}</span>
            </button>
          ))}
        </div>

        {/* Menu items */}
        <div className="mx-4 rounded-2xl overflow-hidden border mb-3" style={{ borderColor: '#E5E7EB' }}>
          {[
            { icon: '👤', label: 'Edit Profile', sub: 'Update your details', screen: 'profile' as Screen },
            { icon: '📍', label: 'Delivery Addresses', sub: '3 saved addresses', screen: 'delivery-address' as Screen },
            { icon: '💳', label: 'Payment Methods', sub: 'Cards, UPI, Wallet', screen: 'payment' as Screen },
            { icon: '⭐', label: 'My Reviews', sub: '12 restaurants reviewed', screen: 'order-history' as Screen },
          ].map(({ icon, label, sub, screen }, i, arr) => (
            <button
              key={label}
              onClick={() => navigate(screen)}
              className="flex items-center gap-3 w-full px-4 py-3.5 text-left"
              style={{ borderBottom: i < arr.length - 1 ? '1px solid rgba(0,0,0,0.06)' : 'none' }}
            >
              <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: '#F5F5F5' }}>
                <span style={{ fontSize: 20 }}>{icon}</span>
              </div>
              <div className="flex-1">
                <p style={{ fontSize: 14, fontWeight: 600, color: '#111' }}>{label}</p>
                <p style={{ fontSize: 12, color: '#888' }}>{sub}</p>
              </div>
              <ChevronRight size={16} color="#ccc" />
            </button>
          ))}
        </div>

        <div className="mx-4 rounded-2xl overflow-hidden border mb-3" style={{ borderColor: '#E5E7EB' }}>
          {[
            { icon: '🔔', label: 'Notifications', sub: '3 unread', screen: 'notifications' as Screen },
            { icon: '⚙️', label: 'Settings', sub: 'Privacy, security, language', screen: 'settings' as Screen },
            { icon: '❓', label: 'Help & Support', sub: 'FAQs, chat support', screen: 'help-support' as Screen },
          ].map(({ icon, label, sub, screen }, i, arr) => (
            <button
              key={label}
              onClick={() => navigate(screen)}
              className="flex items-center gap-3 w-full px-4 py-3.5 text-left"
              style={{ borderBottom: i < arr.length - 1 ? '1px solid rgba(0,0,0,0.06)' : 'none' }}
            >
              <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: '#F5F5F5' }}>
                <span style={{ fontSize: 20 }}>{icon}</span>
              </div>
              <div className="flex-1">
                <p style={{ fontSize: 14, fontWeight: 600, color: '#111' }}>{label}</p>
                <p style={{ fontSize: 12, color: '#888' }}>{sub}</p>
              </div>
              <ChevronRight size={16} color="#ccc" />
            </button>
          ))}
        </div>

        {/* Logout */}
        <div className="mx-4 mb-6">
          <button
            onClick={() => navigate('logout-confirm')}
            className="flex items-center gap-3 w-full px-4 py-3.5 rounded-2xl border-2"
            style={{ borderColor: '#FEE2E2', background: '#FFF5F5' }}
          >
            <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: '#FEE2E2' }}>
              <LogOut size={18} color="#EF4444" />
            </div>
            <span style={{ fontSize: 14, fontWeight: 600, color: '#EF4444' }}>Log Out</span>
          </button>
        </div>

        <p style={{ fontSize: 11, color: '#ccc', textAlign: 'center', paddingBottom: 16 }}>FoodRush v2.4.1 · Made with ❤️</p>
      </div>

      <BottomNav active="profile" navigate={navigate} cartCount={cartCount} />
    </div>
  );
}

export function SettingsScreen({ navigate, goBack }: ProfileProps) {
  const [notifications, setNotifications] = useState(true);
  const [smsAlerts, setSmsAlerts] = useState(false);
  const [locationServices, setLocationServices] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [offerAlerts, setOfferAlerts] = useState(true);

  const Toggle = ({ value, onChange }: { value: boolean; onChange: (v: boolean) => void }) => (
    <button
      onClick={() => onChange(!value)}
      className="w-12 h-6 rounded-full flex items-center px-1 transition-all duration-300"
      style={{ background: value ? '#FF6B35' : '#E5E7EB', justifyContent: value ? 'flex-end' : 'flex-start' }}
    >
      <div className="w-4 h-4 rounded-full bg-white transition-all" style={{ boxShadow: '0 1px 4px rgba(0,0,0,0.2)' }} />
    </button>
  );

  return (
    <div className="flex flex-col h-full bg-white">
      <StatusBar />
      <div className="px-4 pt-4 pb-3 flex items-center gap-3 border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}>
        <button onClick={goBack} className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center">
          <ArrowLeft size={20} color="#111" />
        </button>
        <h1 style={{ fontSize: 18, fontWeight: 800, color: '#111' }}>Settings</h1>
      </div>

      <div className="flex-1 overflow-y-auto" style={{ scrollbarWidth: 'none' }}>
        <div className="px-4 py-4 space-y-5">
          {/* Notifications */}
          <div>
            <p style={{ fontSize: 12, fontWeight: 700, color: '#888', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8 }}>Notifications</p>
            <div className="rounded-2xl overflow-hidden border" style={{ borderColor: '#E5E7EB' }}>
              {[
                { label: 'Push Notifications', sub: 'Order updates and alerts', value: notifications, onChange: setNotifications },
                { label: 'SMS Alerts', sub: 'Delivery status via SMS', value: smsAlerts, onChange: setSmsAlerts },
                { label: 'Offer Alerts', sub: 'Deals and promotions', value: offerAlerts, onChange: setOfferAlerts },
              ].map(({ label, sub, value, onChange }, i, arr) => (
                <div
                  key={label}
                  className="flex items-center gap-3 px-4 py-3.5"
                  style={{ borderBottom: i < arr.length - 1 ? '1px solid rgba(0,0,0,0.06)' : 'none' }}
                >
                  <div className="flex-1">
                    <p style={{ fontSize: 14, fontWeight: 600, color: '#111' }}>{label}</p>
                    <p style={{ fontSize: 12, color: '#888' }}>{sub}</p>
                  </div>
                  <Toggle value={value} onChange={onChange} />
                </div>
              ))}
            </div>
          </div>

          {/* Privacy */}
          <div>
            <p style={{ fontSize: 12, fontWeight: 700, color: '#888', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8 }}>Privacy</p>
            <div className="rounded-2xl overflow-hidden border" style={{ borderColor: '#E5E7EB' }}>
              {[
                { label: 'Location Services', sub: 'Used for accurate delivery', value: locationServices, onChange: setLocationServices },
                { label: 'Dark Mode', sub: 'Switch to dark theme', value: darkMode, onChange: setDarkMode },
              ].map(({ label, sub, value, onChange }, i, arr) => (
                <div
                  key={label}
                  className="flex items-center gap-3 px-4 py-3.5"
                  style={{ borderBottom: i < arr.length - 1 ? '1px solid rgba(0,0,0,0.06)' : 'none' }}
                >
                  <div className="flex-1">
                    <p style={{ fontSize: 14, fontWeight: 600, color: '#111' }}>{label}</p>
                    <p style={{ fontSize: 12, color: '#888' }}>{sub}</p>
                  </div>
                  <Toggle value={value} onChange={onChange} />
                </div>
              ))}
            </div>
          </div>

          {/* Account */}
          <div>
            <p style={{ fontSize: 12, fontWeight: 700, color: '#888', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8 }}>Account</p>
            <div className="rounded-2xl overflow-hidden border" style={{ borderColor: '#E5E7EB' }}>
              {[
                { label: 'Language', value: 'English', icon: '🌐' },
                { label: 'Currency', value: 'USD ($)', icon: '💰' },
                { label: 'Change Password', icon: '🔑' },
                { label: 'Linked Accounts', value: 'Google, Apple', icon: '🔗' },
              ].map(({ label, value, icon }, i, arr) => (
                <button
                  key={label}
                  className="flex items-center gap-3 w-full px-4 py-3.5 text-left"
                  style={{ borderBottom: i < arr.length - 1 ? '1px solid rgba(0,0,0,0.06)' : 'none' }}
                >
                  <span style={{ fontSize: 20 }}>{icon}</span>
                  <div className="flex-1">
                    <p style={{ fontSize: 14, fontWeight: 600, color: '#111' }}>{label}</p>
                  </div>
                  {value && <span style={{ fontSize: 12, color: '#888' }}>{value}</span>}
                  <ChevronRight size={16} color="#ccc" />
                </button>
              ))}
            </div>
          </div>

          {/* Legal */}
          <div>
            <p style={{ fontSize: 12, fontWeight: 700, color: '#888', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8 }}>Legal</p>
            <div className="rounded-2xl overflow-hidden border" style={{ borderColor: '#E5E7EB' }}>
              {['Terms of Service', 'Privacy Policy', 'Cookie Policy', 'Licenses'].map((item, i, arr) => (
                <button
                  key={item}
                  className="flex items-center justify-between w-full px-4 py-3.5"
                  style={{ borderBottom: i < arr.length - 1 ? '1px solid rgba(0,0,0,0.06)' : 'none' }}
                >
                  <span style={{ fontSize: 14, color: '#111' }}>{item}</span>
                  <ChevronRight size={16} color="#ccc" />
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={() => navigate('help-support')}
            className="w-full py-3.5 rounded-2xl"
            style={{ background: '#FFF0EA', color: '#FF6B35', fontSize: 14, fontWeight: 700 }}
          >
            Help & Support
          </button>
        </div>
      </div>
    </div>
  );
}

export function OrderHistoryScreen({ navigate, goBack, cart }: ProfileProps) {
  const [activeTab, setActiveTab] = useState<'all' | 'active' | 'past'>('all');
  const cartCount = cart.reduce((s, i) => s + i.quantity, 0);

  const filtered = activeTab === 'active'
    ? ORDER_HISTORY.filter(o => o.status === 'In Progress')
    : activeTab === 'past'
    ? ORDER_HISTORY.filter(o => o.status === 'Delivered' || o.status === 'Cancelled')
    : ORDER_HISTORY;

  return (
    <div className="flex flex-col h-full bg-white">
      <StatusBar />
      <div className="px-4 pt-4 pb-3 flex items-center gap-3 border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}>
        <button onClick={goBack} className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center">
          <ArrowLeft size={20} color="#111" />
        </button>
        <h1 style={{ fontSize: 18, fontWeight: 800, color: '#111' }}>Order History</h1>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 mx-4 my-3 p-1 rounded-2xl" style={{ background: '#F5F5F5' }}>
        {(['all', 'active', 'past'] as const).map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className="flex-1 py-2 rounded-xl capitalize transition-all"
            style={{
              background: activeTab === tab ? 'white' : 'transparent',
              color: activeTab === tab ? '#FF6B35' : '#888',
              fontSize: 13,
              fontWeight: activeTab === tab ? 700 : 500,
              boxShadow: activeTab === tab ? '0 2px 8px rgba(0,0,0,0.06)' : 'none',
            }}
          >
            {tab === 'all' ? 'All Orders' : tab === 'active' ? 'Active' : 'Past Orders'}
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto px-4 pb-4 space-y-3" style={{ scrollbarWidth: 'none' }}>
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center py-16">
            <span style={{ fontSize: 64 }}>📦</span>
            <p style={{ fontSize: 17, fontWeight: 700, color: '#111', marginTop: 16 }}>No orders yet</p>
            <button onClick={() => navigate('home')} className="mt-6 px-6 py-3 rounded-2xl text-white" style={{ background: '#FF6B35' }}>
              Order Now
            </button>
          </div>
        ) : (
          filtered.map(order => (
            <div key={order.id} className="rounded-2xl border overflow-hidden" style={{ borderColor: '#E5E7EB' }}>
              <div className="flex items-center gap-3 p-3 border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}>
                <div className="w-12 h-12 rounded-xl overflow-hidden bg-gray-100">
                  <img src={order.image} alt={order.restaurant} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <p style={{ fontSize: 14, fontWeight: 700, color: '#111' }}>{order.restaurant}</p>
                    <span
                      className="px-2 py-0.5 rounded-full"
                      style={{
                        background: order.status === 'Delivered' ? '#F0FFF4' : order.status === 'Cancelled' ? '#FFF5F5' : '#FFF0EA',
                        color: order.status === 'Delivered' ? '#22C55E' : order.status === 'Cancelled' ? '#EF4444' : '#FF6B35',
                        fontSize: 11,
                        fontWeight: 700,
                      }}
                    >
                      {order.status}
                    </span>
                  </div>
                  <p style={{ fontSize: 12, color: '#888' }}>{order.orderId} · {order.date}</p>
                </div>
              </div>
              <div className="px-3 py-2.5">
                <p style={{ fontSize: 12, color: '#888' }}>{order.items.join(' · ')}</p>
                <div className="flex items-center justify-between mt-2.5">
                  <p style={{ fontSize: 15, fontWeight: 700, color: '#111' }}>${order.total.toFixed(2)}</p>
                  <div className="flex gap-2">
                    {order.status === 'Delivered' && (
                      <button className="px-3 py-1.5 rounded-xl" style={{ background: '#F5F5F5', fontSize: 12, fontWeight: 600, color: '#555' }}>
                        Rate Order
                      </button>
                    )}
                    <button
                      className="px-3 py-1.5 rounded-xl text-white"
                      style={{ background: '#FF6B35', fontSize: 12, fontWeight: 600 }}
                      onClick={() => navigate('food-menu')}
                    >
                      Reorder
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      <BottomNav active="profile" navigate={navigate} cartCount={cartCount} />
    </div>
  );
}

export function FavoritesScreen({ navigate, cart, favorites, onSelectRestaurant }: ProfileProps) {
  const cartCount = cart.reduce((s, i) => s + i.quantity, 0);
  const favRestaurants = RESTAURANTS.filter(r => r.isFavorite);

  const handleClick = (r: Restaurant) => {
    onSelectRestaurant(r);
    navigate('restaurant-detail');
  };

  return (
    <div className="flex flex-col h-full bg-white">
      <StatusBar />
      <div className="px-4 pt-4 pb-3 border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}>
        <h1 style={{ fontSize: 20, fontWeight: 800, color: '#111' }}>Saved Places ❤️</h1>
        <p style={{ fontSize: 13, color: '#888', marginTop: 2 }}>{favRestaurants.length} restaurants saved</p>
      </div>

      <div className="flex-1 overflow-y-auto" style={{ scrollbarWidth: 'none' }}>
        {favRestaurants.length === 0 ? (
          <div className="flex flex-col items-center py-20 px-6 text-center">
            <span style={{ fontSize: 64 }}>💔</span>
            <h2 style={{ fontSize: 20, fontWeight: 800, color: '#111', marginTop: 16 }}>No saved restaurants</h2>
            <p style={{ fontSize: 14, color: '#888', marginTop: 8, lineHeight: 1.5 }}>Tap the ❤️ icon on any restaurant to save it here</p>
            <button onClick={() => navigate('home')} className="mt-8 px-6 py-3 rounded-2xl text-white" style={{ background: '#FF6B35' }}>
              Discover Restaurants
            </button>
          </div>
        ) : (
          <div className="px-4 py-4 space-y-3">
            {favRestaurants.map(r => (
              <RestaurantCard key={r.id} restaurant={r} onClick={() => handleClick(r)} horizontal />
            ))}

            {/* All restaurants section */}
            <div className="mt-4 pt-4 border-t" style={{ borderColor: 'rgba(0,0,0,0.06)' }}>
              <p style={{ fontSize: 15, fontWeight: 700, color: '#111', marginBottom: 12 }}>Discover More</p>
              {RESTAURANTS.filter(r => !r.isFavorite).slice(0, 3).map(r => (
                <div key={r.id} className="mb-3">
                  <RestaurantCard restaurant={r} onClick={() => handleClick(r)} horizontal />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <BottomNav active="favorites" navigate={navigate} cartCount={cartCount} />
    </div>
  );
}

export function NotificationsScreen({ navigate, cart, goBack }: ProfileProps) {
  const [read, setRead] = useState<string[]>([]);
  const cartCount = cart.reduce((s, i) => s + i.quantity, 0);

  const unreadCount = NOTIFICATIONS.filter(n => !n.read && !read.includes(n.id)).length;

  const typeIcons: Record<string, string> = { order: '📦', offer: '🏷', promo: '🎁' };
  const typeBg: Record<string, string> = { order: '#EFF6FF', offer: '#FFF0EA', promo: '#F0FFF4' };

  return (
    <div className="flex flex-col h-full bg-white">
      <StatusBar />
      <div className="px-4 pt-4 pb-3 flex items-center justify-between border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}>
        <div className="flex items-center gap-3">
          <button onClick={goBack} className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center">
            <ArrowLeft size={20} color="#111" />
          </button>
          <div>
            <h1 style={{ fontSize: 18, fontWeight: 800, color: '#111' }}>Notifications</h1>
            {unreadCount > 0 && <p style={{ fontSize: 12, color: '#FF6B35', fontWeight: 600 }}>{unreadCount} unread</p>}
          </div>
        </div>
        {unreadCount > 0 && (
          <button onClick={() => setRead(NOTIFICATIONS.map(n => n.id))} style={{ fontSize: 12, color: '#FF6B35', fontWeight: 600 }}>
            Mark all read
          </button>
        )}
      </div>

      <div className="flex-1 overflow-y-auto" style={{ scrollbarWidth: 'none' }}>
        {NOTIFICATIONS.length === 0 ? (
          <div className="flex flex-col items-center py-20">
            <span style={{ fontSize: 64 }}>🔔</span>
            <p style={{ fontSize: 17, fontWeight: 700, color: '#111', marginTop: 16 }}>No notifications</p>
          </div>
        ) : (
          <div className="divide-y" style={{ borderColor: 'rgba(0,0,0,0.05)' }}>
            {NOTIFICATIONS.map(notif => {
              const isRead = notif.read || read.includes(notif.id);
              return (
                <button
                  key={notif.id}
                  onClick={() => setRead(prev => [...prev, notif.id])}
                  className="flex items-start gap-3 w-full px-4 py-4 text-left"
                  style={{ background: isRead ? 'white' : '#FFFAF8' }}
                >
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: typeBg[notif.type] || '#F9F9F9' }}>
                    <span style={{ fontSize: 20 }}>{typeIcons[notif.type] || '🔔'}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p style={{ fontSize: 14, fontWeight: isRead ? 600 : 700, color: '#111' }}>{notif.title}</p>
                      {!isRead && <div className="w-2 h-2 rounded-full flex-shrink-0 ml-2" style={{ background: '#FF6B35' }} />}
                    </div>
                    <p style={{ fontSize: 12, color: '#888', marginTop: 2, lineHeight: 1.5 }}>{notif.message}</p>
                    <p style={{ fontSize: 11, color: '#bbb', marginTop: 4 }}>{notif.time}</p>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>

      <BottomNav active="profile" navigate={navigate} cartCount={cartCount} />
    </div>
  );
}

const FAQ_ITEMS = [
  { q: 'How do I track my order?', a: 'You can track your order in real-time from the Order Confirmation screen or via the Order History tab.' },
  { q: 'Can I cancel my order?', a: 'You can cancel an order within 2 minutes of placing it. After that, contact our support team.' },
  { q: 'What payment methods do you accept?', a: 'We accept all major credit/debit cards, UPI, Google Pay, Apple Pay, and cash on delivery.' },
  { q: 'How long does delivery take?', a: 'Delivery times vary by restaurant and location, typically 20-50 minutes. You\'ll see an estimate before ordering.' },
  { q: 'What if my food arrives cold or incorrect?', a: 'Please contact our support team via chat within 30 minutes of delivery for a resolution or refund.' },
  { q: 'How do I apply a coupon?', a: 'On the Cart screen, tap "Apply Coupon" and enter your code, or select from available offers.' },
];

export function HelpSupportScreen({ navigate, goBack }: ProfileProps) {
  const [expanded, setExpanded] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = FAQ_ITEMS.filter(f =>
    !searchQuery || f.q.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex flex-col h-full bg-white">
      <StatusBar />
      <div className="px-4 pt-4 pb-3 flex items-center gap-3 border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}>
        <button onClick={goBack} className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center">
          <ArrowLeft size={20} color="#111" />
        </button>
        <h1 style={{ fontSize: 18, fontWeight: 800, color: '#111' }}>Help & Support</h1>
      </div>

      <div className="flex-1 overflow-y-auto" style={{ scrollbarWidth: 'none' }}>
        {/* Banner */}
        <div className="mx-4 mt-4 p-4 rounded-2xl flex items-center gap-3" style={{ background: 'linear-gradient(135deg, #FF6B35, #FF8C00)' }}>
          <span style={{ fontSize: 40 }}>👋</span>
          <div>
            <p style={{ fontSize: 16, fontWeight: 800, color: 'white' }}>How can we help?</p>
            <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.85)' }}>We're here 24/7 to assist you</p>
          </div>
        </div>

        {/* Contact options */}
        <div className="flex gap-3 px-4 mt-4">
          {[
            { icon: '💬', label: 'Live Chat', sub: 'Avg. 2 min', color: '#22C55E' },
            { icon: '📞', label: 'Call Us', sub: '24/7', color: '#3B82F6' },
            { icon: '📧', label: 'Email', sub: '< 2 hrs', color: '#8B5CF6' },
          ].map(({ icon, label, sub, color }) => (
            <button key={label} className="flex-1 flex flex-col items-center p-3 rounded-2xl border" style={{ borderColor: '#E5E7EB' }}>
              <span style={{ fontSize: 24, marginBottom: 4 }}>{icon}</span>
              <p style={{ fontSize: 12, fontWeight: 700, color: '#111' }}>{label}</p>
              <p style={{ fontSize: 10, color, fontWeight: 600 }}>{sub}</p>
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="mx-4 mt-5">
          <div className="flex items-center gap-2 rounded-2xl px-4 py-3" style={{ background: '#F5F5F5' }}>
            <Search size={16} color="#888" />
            <input
              type="text"
              placeholder="Search FAQs..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="flex-1 bg-transparent outline-none"
              style={{ fontSize: 14, color: '#111' }}
            />
          </div>
        </div>

        {/* FAQs */}
        <div className="px-4 mt-4 pb-6">
          <p style={{ fontSize: 15, fontWeight: 700, color: '#111', marginBottom: 12 }}>Frequently Asked Questions</p>
          <div className="space-y-2">
            {filtered.map((faq, i) => (
              <div key={i} className="rounded-2xl border overflow-hidden" style={{ borderColor: '#E5E7EB' }}>
                <button
                  onClick={() => setExpanded(expanded === i ? null : i)}
                  className="flex items-center justify-between w-full px-4 py-3.5 text-left"
                >
                  <span style={{ fontSize: 13, fontWeight: 600, color: '#111', flex: 1, paddingRight: 8 }}>{faq.q}</span>
                  <ChevronDown
                    size={16}
                    color="#888"
                    style={{ transform: expanded === i ? 'rotate(180deg)' : 'rotate(0)', transition: 'transform 0.2s' }}
                  />
                </button>
                {expanded === i && (
                  <div className="px-4 pb-4 border-t" style={{ borderColor: 'rgba(0,0,0,0.06)' }}>
                    <p style={{ fontSize: 13, color: '#555', lineHeight: 1.6, paddingTop: 12 }}>{faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Order help */}
          <div className="mt-5 p-4 rounded-2xl" style={{ background: '#F9F9F9' }}>
            <p style={{ fontSize: 14, fontWeight: 700, color: '#111', marginBottom: 12 }}>Having issues with an order?</p>
            <button
              onClick={() => navigate('order-history')}
              className="w-full flex items-center justify-between py-3 px-4 rounded-xl text-white"
              style={{ background: '#FF6B35' }}
            >
              <span style={{ fontSize: 13, fontWeight: 600 }}>View Recent Orders</span>
              <ChevronRight size={16} color="white" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function LogoutConfirmScreen({ navigate, goBack }: ProfileProps) {
  return (
    <div className="flex flex-col h-full bg-white">
      <StatusBar />
      <div className="px-4 pt-4">
        <button onClick={goBack} className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center">
          <ArrowLeft size={20} color="#111" />
        </button>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center px-6">
        <div className="w-24 h-24 rounded-full flex items-center justify-center mb-6" style={{ background: '#FFF5F5' }}>
          <LogOut size={40} color="#EF4444" />
        </div>

        <h2 style={{ fontSize: 24, fontWeight: 800, color: '#111', textAlign: 'center' }}>Logging Out?</h2>
        <p style={{ fontSize: 14, color: '#888', textAlign: 'center', marginTop: 8, lineHeight: 1.6 }}>
          You'll be signed out of your FoodRush account. Your cart and saved places will be preserved.
        </p>

        <div className="w-full mt-10 space-y-3">
          <button
            onClick={() => navigate('login')}
            className="w-full py-4 rounded-2xl text-white"
            style={{ background: '#EF4444', fontSize: 16, fontWeight: 700 }}
          >
            Yes, Log Out
          </button>
          <button
            onClick={goBack}
            className="w-full py-4 rounded-2xl border-2"
            style={{ borderColor: '#E5E7EB', color: '#111', fontSize: 16, fontWeight: 700 }}
          >
            Cancel
          </button>
        </div>

        <p style={{ fontSize: 12, color: '#bbb', marginTop: 24, textAlign: 'center' }}>
          Need help? Visit{' '}
          <button onClick={() => navigate('help-support')} style={{ color: '#FF6B35', fontWeight: 600 }}>Help & Support</button>
        </p>
      </div>
    </div>
  );
}
