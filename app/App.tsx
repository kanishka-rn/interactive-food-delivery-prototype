/* MARKER-MAKE-KIT-INVOKED */
import { useState, useCallback } from 'react';
import { SplashScreen, OnboardingScreen } from './components/SplashOnboarding';
import { LoginScreen, SignUpScreen, OTPScreen } from './components/AuthScreens';
import { HomeScreen, SearchScreen, FoodCategoriesScreen } from './components/HomeSearchScreens';
import {
  RestaurantListingScreen,
  RestaurantDetailScreen,
  FoodMenuScreen,
  FoodItemDetailScreen,
  AddToCartScreen,
} from './components/RestaurantScreens';
import {
  CartScreen,
  DeliveryAddressScreen,
  ApplyCouponScreen,
  PaymentMethodScreen,
  OrderReviewScreen,
  OrderConfirmationScreen,
  LiveOrderTrackingScreen,
} from './components/CartCheckoutScreens';
import {
  UserProfileScreen,
  SettingsScreen,
  OrderHistoryScreen,
  FavoritesScreen,
  NotificationsScreen,
  HelpSupportScreen,
  LogoutConfirmScreen,
} from './components/ProfileScreens';
import type { Screen, Restaurant, MenuItem, CartItem } from './components/types';

interface NavEntry {
  screen: Screen;
  params?: Record<string, unknown>;
}

export default function App() {
  const [navHistory, setNavHistory] = useState<NavEntry[]>([{ screen: 'splash' }]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [selectedRestaurant, setSelectedRestaurant] = useState<Restaurant | undefined>();
  const [selectedMenuItem, setSelectedMenuItem] = useState<MenuItem | undefined>();

  const currentEntry = navHistory[navHistory.length - 1];
  const currentScreen = currentEntry.screen;

  const navigate = useCallback((screen: Screen, params?: Record<string, unknown>) => {
    setNavHistory(prev => [...prev, { screen, params }]);
  }, []);

  const goBack = useCallback(() => {
    setNavHistory(prev => prev.length > 1 ? prev.slice(0, -1) : prev);
  }, []);

  const handleAddToCart = useCallback((item: MenuItem) => {
    setCart(prev => {
      const existing = prev.find(c => c.item.id === item.id);
      if (existing) {
        return prev.map(c => c.item.id === item.id ? { ...c, quantity: c.quantity + 1 } : c);
      }
      return [...prev, { item, quantity: 1 }];
    });
  }, []);

  const handleUpdateCart = useCallback((itemId: string, quantity: number) => {
    if (quantity <= 0) {
      setCart(prev => prev.filter(c => c.item.id !== itemId));
    } else {
      setCart(prev => prev.map(c => c.item.id === itemId ? { ...c, quantity } : c));
    }
  }, []);

  const handleClearCart = useCallback(() => {
    setCart([]);
  }, []);

  const sharedProps = {
    navigate,
    goBack,
    cart,
    favorites,
    onSelectRestaurant: setSelectedRestaurant,
    onSelectMenuItem: setSelectedMenuItem,
    onAddToCart: handleAddToCart,
    onUpdateCart: handleUpdateCart,
    onClearCart: handleClearCart,
    selectedRestaurant,
    selectedMenuItem,
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'splash':
        return <SplashScreen navigate={navigate} />;
      case 'onboarding-1':
      case 'onboarding-2':
      case 'onboarding-3':
        return <OnboardingScreen screenKey={currentScreen} navigate={navigate} />;
      case 'login':
        return <LoginScreen navigate={navigate} goBack={goBack} />;
      case 'signup':
        return <SignUpScreen navigate={navigate} goBack={goBack} />;
      case 'otp':
        return <OTPScreen navigate={navigate} goBack={goBack} />;
      case 'home':
        return <HomeScreen {...sharedProps} />;
      case 'search':
        return <SearchScreen {...sharedProps} />;
      case 'categories':
        return <FoodCategoriesScreen {...sharedProps} />;
      case 'restaurant-list':
        return <RestaurantListingScreen {...sharedProps} />;
      case 'restaurant-detail':
        return <RestaurantDetailScreen {...sharedProps} />;
      case 'food-menu':
        return <FoodMenuScreen {...sharedProps} />;
      case 'food-detail':
        return <FoodItemDetailScreen {...sharedProps} />;
      case 'add-to-cart':
        return <AddToCartScreen {...sharedProps} />;
      case 'cart':
        return <CartScreen {...sharedProps} />;
      case 'delivery-address':
        return <DeliveryAddressScreen {...sharedProps} />;
      case 'apply-coupon':
        return <ApplyCouponScreen {...sharedProps} />;
      case 'payment':
        return <PaymentMethodScreen {...sharedProps} />;
      case 'order-review':
        return <OrderReviewScreen {...sharedProps} />;
      case 'order-confirmation':
        return <OrderConfirmationScreen navigate={navigate} />;
      case 'live-tracking':
        return <LiveOrderTrackingScreen navigate={navigate} goBack={goBack} />;
      case 'profile':
        return <UserProfileScreen {...sharedProps} />;
      case 'settings':
        return <SettingsScreen {...sharedProps} />;
      case 'order-history':
        return <OrderHistoryScreen {...sharedProps} />;
      case 'favorites':
        return <FavoritesScreen {...sharedProps} />;
      case 'notifications':
        return <NotificationsScreen {...sharedProps} />;
      case 'help-support':
        return <HelpSupportScreen {...sharedProps} />;
      case 'logout-confirm':
        return <LogoutConfirmScreen {...sharedProps} />;
      default:
        return <SplashScreen navigate={navigate} />;
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center py-6 px-4"
      style={{
        background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      }}
    >
      {/* Left info panel — desktop only */}
      <div className="hidden lg:flex flex-col items-center mr-8 flex-shrink-0">
        <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-3" style={{ background: '#FF6B35' }}>
          <span style={{ fontSize: 28 }}>🍔</span>
        </div>
        <h1 style={{ fontSize: 26, fontWeight: 900, color: 'white', letterSpacing: -1 }}>FoodRush</h1>
        <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.55)', marginTop: 3 }}>Food Delivery App</p>

        <div className="mt-6 space-y-2 text-left w-44">
          {['29 Interactive Screens', 'Complete User Flows', 'Mobile-first Design', 'Real Restaurant Data'].map(f => (
            <div key={f} className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: '#FF6B35' }}>
                <span style={{ fontSize: 10, color: 'white' }}>✓</span>
              </div>
              <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.75)' }}>{f}</span>
            </div>
          ))}
        </div>

        <div className="mt-6 grid grid-cols-2 gap-1.5 w-44">
          {(['home', 'search', 'food-menu', 'cart', 'order-confirmation', 'live-tracking', 'profile', 'settings'] as Screen[]).map(s => (
            <button
              key={s}
              onClick={() => navigate(s)}
              className="px-2 py-1.5 rounded-lg text-left transition-all"
              style={{
                background: currentScreen === s ? '#FF6B35' : 'rgba(255,255,255,0.08)',
                color: currentScreen === s ? 'white' : 'rgba(255,255,255,0.55)',
                fontSize: 10,
                fontWeight: currentScreen === s ? 700 : 400,
              }}
            >
              {s.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}
            </button>
          ))}
        </div>
      </div>

      {/* Phone frame */}
      <div
        className="relative flex-shrink-0"
        style={{
          width: 390,
          height: 844,
          borderRadius: 52,
          background: '#111',
          padding: 4,
          boxShadow: '0 40px 100px rgba(0,0,0,0.7), 0 0 0 2px rgba(255,255,255,0.1)',
        }}
      >
        {/* Notch */}
        <div
          className="absolute z-50"
          style={{
            top: 4,
            left: '50%',
            transform: 'translateX(-50%)',
            width: 126,
            height: 34,
            background: '#111',
            borderRadius: '0 0 24px 24px',
          }}
        />

        {/* Volume + power buttons */}
        <div className="absolute" style={{ left: -3, top: 118, width: 3, height: 30, background: '#222', borderRadius: '2px 0 0 2px' }} />
        <div className="absolute" style={{ left: -3, top: 162, width: 3, height: 46, background: '#222', borderRadius: '2px 0 0 2px' }} />
        <div className="absolute" style={{ left: -3, top: 218, width: 3, height: 46, background: '#222', borderRadius: '2px 0 0 2px' }} />
        <div className="absolute" style={{ right: -3, top: 162, width: 3, height: 62, background: '#222', borderRadius: '0 2px 2px 0' }} />

        {/* Screen */}
        <div
          className="w-full h-full overflow-hidden"
          style={{ borderRadius: 48, background: '#fff', position: 'relative' }}
        >
          <div key={currentScreen} className="w-full h-full">
            {renderScreen()}
          </div>
        </div>

        {/* Home bar */}
        <div
          className="absolute"
          style={{
            bottom: 8,
            left: '50%',
            transform: 'translateX(-50%)',
            width: 130,
            height: 4,
            background: 'rgba(255,255,255,0.25)',
            borderRadius: 4,
          }}
        />
      </div>

      {/* Right nav panel — all 29 screens */}
      <div
        className="hidden lg:flex flex-col gap-1 ml-8 flex-shrink-0"
        style={{ maxHeight: 844, overflowY: 'auto', scrollbarWidth: 'none' }}
      >
        <p style={{ fontSize: 10, color: 'rgba(255,255,255,0.35)', marginBottom: 6, textTransform: 'uppercase', letterSpacing: 1, fontWeight: 600 }}>
          All 29 Screens
        </p>
        {([
          ['splash', '🌟 Splash'],
          ['onboarding-1', '📖 Onboarding 1'],
          ['onboarding-2', '📖 Onboarding 2'],
          ['onboarding-3', '📖 Onboarding 3'],
          ['login', '🔐 Login'],
          ['signup', '✍️ Sign Up'],
          ['otp', '📱 OTP Verify'],
          ['home', '🏠 Home'],
          ['search', '🔍 Search'],
          ['categories', '🍕 Categories'],
          ['restaurant-list', '🏪 Restaurants'],
          ['restaurant-detail', '📋 Rest. Detail'],
          ['food-menu', '🍽 Food Menu'],
          ['food-detail', '🍔 Item Detail'],
          ['add-to-cart', '➕ Add to Cart'],
          ['cart', '🛒 Cart'],
          ['delivery-address', '📍 Address'],
          ['apply-coupon', '🏷 Coupon'],
          ['payment', '💳 Payment'],
          ['order-review', '📝 Order Review'],
          ['order-confirmation', '✅ Confirmed'],
          ['live-tracking', '📡 Live Track'],
          ['order-history', '📦 History'],
          ['favorites', '❤️ Favorites'],
          ['notifications', '🔔 Notifications'],
          ['profile', '👤 Profile'],
          ['settings', '⚙️ Settings'],
          ['help-support', '❓ Help'],
          ['logout-confirm', '🚪 Logout'],
        ] as [Screen, string][]).map(([screen, label]) => (
          <button
            key={screen}
            onClick={() => navigate(screen)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-xl text-left transition-all"
            style={{
              background: currentScreen === screen ? '#FF6B35' : 'rgba(255,255,255,0.06)',
              color: currentScreen === screen ? 'white' : 'rgba(255,255,255,0.6)',
              fontSize: 12,
              fontWeight: currentScreen === screen ? 700 : 400,
              minWidth: 148,
            }}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
