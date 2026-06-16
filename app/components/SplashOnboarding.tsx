import { useEffect, useState } from 'react';
import { StatusBar } from './ui-components';
import type { Screen } from './types';

interface Props {
  navigate: (screen: Screen) => void;
}

export function SplashScreen({ navigate }: Props) {
  useEffect(() => {
    const timer = setTimeout(() => navigate('onboarding-1'), 2500);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="flex flex-col items-center justify-center h-full relative" style={{ background: 'linear-gradient(160deg, #FF6B35 0%, #FF8C00 100%)' }}>
      <div className="flex flex-col items-center gap-4">
        <div className="w-24 h-24 rounded-3xl bg-white flex items-center justify-center" style={{ boxShadow: '0 20px 40px rgba(0,0,0,0.15)' }}>
          <span style={{ fontSize: 48 }}>🍔</span>
        </div>
        <div className="text-center">
          <h1 style={{ fontSize: 36, fontWeight: 900, color: 'white', letterSpacing: -1 }}>FoodRush</h1>
          <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.8)', marginTop: 4 }}>Delicious food, delivered fast</p>
        </div>
      </div>

      <div className="absolute bottom-16 flex items-center gap-2">
        <div className="w-2 h-2 rounded-full bg-white animate-bounce" style={{ animationDelay: '0ms' }} />
        <div className="w-2 h-2 rounded-full bg-white animate-bounce" style={{ animationDelay: '150ms' }} />
        <div className="w-2 h-2 rounded-full bg-white animate-bounce" style={{ animationDelay: '300ms' }} />
      </div>

      <div className="absolute bottom-8">
        <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.6)' }}>Version 2.4.1</p>
      </div>

      {/* Decorative circles */}
      <div className="absolute top-0 right-0 w-48 h-48 rounded-full opacity-10" style={{ background: 'white', transform: 'translate(30%, -30%)' }} />
      <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full opacity-10" style={{ background: 'white', transform: 'translate(-30%, 30%)' }} />
    </div>
  );
}

const ONBOARDING_DATA = [
  {
    screen: 'onboarding-1' as Screen,
    image: 'https://images.unsplash.com/photo-1565895405140-6b9830a88c19?w=400&h=400&fit=crop&auto=format',
    emoji: '🗺️',
    title: 'Discover Great Food Near You',
    subtitle: 'Explore hundreds of restaurants and cuisines from the comfort of your home',
    bg: '#FFF0EA',
    nextScreen: 'onboarding-2' as Screen,
    dot: 0,
  },
  {
    screen: 'onboarding-2' as Screen,
    image: 'https://images.unsplash.com/photo-1586816001966-79b736744398?w=400&h=400&fit=crop&auto=format',
    emoji: '⚡',
    title: 'Lightning Fast Delivery',
    subtitle: 'Get your favourite meals delivered to your door in 30 minutes or less',
    bg: '#EAF5FF',
    nextScreen: 'onboarding-3' as Screen,
    dot: 1,
  },
  {
    screen: 'onboarding-3' as Screen,
    image: 'https://images.unsplash.com/photo-1568376794508-ae52c6ab3929?w=400&h=400&fit=crop&auto=format',
    emoji: '💳',
    title: 'Easy & Secure Payments',
    subtitle: 'Pay with card, UPI, wallet, or cash. Track your order live in real time',
    bg: '#EAF5EA',
    nextScreen: 'login' as Screen,
    dot: 2,
  },
];

interface OnboardingProps {
  screenKey: 'onboarding-1' | 'onboarding-2' | 'onboarding-3';
  navigate: (screen: Screen) => void;
}

export function OnboardingScreen({ screenKey, navigate }: OnboardingProps) {
  const data = ONBOARDING_DATA.find(d => d.screen === screenKey)!;
  const [imgLoaded, setImgLoaded] = useState(false);

  return (
    <div className="flex flex-col h-full" style={{ background: data.bg }}>
      <StatusBar />

      {/* Skip */}
      <div className="flex justify-end px-5 pt-2">
        <button onClick={() => navigate('login')} style={{ fontSize: 14, fontWeight: 600, color: '#888' }}>
          Skip
        </button>
      </div>

      {/* Image */}
      <div className="flex-1 flex items-center justify-center px-8 py-4">
        <div className="relative w-full max-w-xs">
          <div className="w-full aspect-square rounded-3xl overflow-hidden bg-gray-100" style={{ boxShadow: '0 20px 60px rgba(0,0,0,0.12)' }}>
            <img
              src={data.image}
              alt={data.title}
              className={`w-full h-full object-cover transition-opacity duration-500 ${imgLoaded ? 'opacity-100' : 'opacity-0'}`}
              onLoad={() => setImgLoaded(true)}
            />
            {!imgLoaded && (
              <div className="absolute inset-0 flex items-center justify-center">
                <span style={{ fontSize: 80 }}>{data.emoji}</span>
              </div>
            )}
          </div>
          {/* Badge */}
          <div className="absolute -bottom-4 -right-4 w-16 h-16 rounded-2xl flex items-center justify-center" style={{ background: '#FF6B35', boxShadow: '0 8px 24px rgba(255,107,53,0.4)' }}>
            <span style={{ fontSize: 30 }}>{data.emoji}</span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="bg-white rounded-t-3xl px-6 pt-8 pb-10" style={{ boxShadow: '0 -4px 24px rgba(0,0,0,0.06)' }}>
        {/* Dots */}
        <div className="flex gap-2 justify-center mb-6">
          {[0, 1, 2].map(i => (
            <div
              key={i}
              className="rounded-full transition-all duration-300"
              style={{
                width: i === data.dot ? 24 : 8,
                height: 8,
                background: i === data.dot ? '#FF6B35' : '#E5E7EB',
              }}
            />
          ))}
        </div>

        <h2 style={{ fontSize: 26, fontWeight: 800, color: '#111', lineHeight: 1.2, textAlign: 'center' }}>
          {data.title}
        </h2>
        <p style={{ fontSize: 14, color: '#888', lineHeight: 1.6, textAlign: 'center', marginTop: 12 }}>
          {data.subtitle}
        </p>

        <button
          onClick={() => navigate(data.nextScreen)}
          className="w-full mt-8 py-4 rounded-2xl text-white flex items-center justify-center gap-2"
          style={{ background: 'linear-gradient(135deg, #FF6B35, #FF8C00)', fontSize: 16, fontWeight: 700, boxShadow: '0 8px 24px rgba(255,107,53,0.35)' }}
        >
          {data.nextScreen === 'login' ? 'Get Started' : 'Continue'}
          <span>→</span>
        </button>

        {data.nextScreen !== 'login' && (
          <p style={{ fontSize: 13, color: '#ccc', textAlign: 'center', marginTop: 16 }}>
            {3 - data.dot} more screen{3 - data.dot > 1 ? 's' : ''}
          </p>
        )}
      </div>
    </div>
  );
}
