import { useState, useEffect } from 'react';
import { ArrowLeft, MapPin, Tag, CreditCard, Truck, Banknote, Smartphone, Plus, Check, ChevronRight, Star } from 'lucide-react';
import { StatusBar } from './ui-components';
import { COUPONS } from './data';
import type { Screen, CartItem } from './types';

interface Props {
  navigate: (screen: Screen) => void;
  goBack: () => void;
  cart: CartItem[];
  onUpdateCart: (itemId: string, quantity: number) => void;
  onClearCart: () => void;
}

function PriceRow({ label, value, isTotal, isSaving }: { label: string; value: string; isTotal?: boolean; isSaving?: boolean }) {
  return (
    <div className="flex items-center justify-between py-1.5">
      <span style={{ fontSize: isTotal ? 15 : 13, fontWeight: isTotal ? 700 : 400, color: '#555' }}>{label}</span>
      <span style={{ fontSize: isTotal ? 17 : 13, fontWeight: isTotal ? 800 : 500, color: isSaving ? '#22C55E' : isTotal ? '#111' : '#555' }}>{value}</span>
    </div>
  );
}

export function CartScreen({ navigate, goBack, cart, onUpdateCart, onClearCart }: Props) {
  const subtotal = cart.reduce((s, i) => s + i.item.price * i.quantity, 0);
  const deliveryFee = subtotal > 15 ? 0 : 2.99;
  const tax = subtotal * 0.08;
  const total = subtotal + deliveryFee + tax;
  const itemCount = cart.reduce((s, i) => s + i.quantity, 0);

  if (cart.length === 0) {
    return (
      <div className="flex flex-col h-full bg-white">
        <StatusBar />
        <div className="px-4 pt-4 flex items-center gap-3">
          <button onClick={goBack} className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center">
            <ArrowLeft size={20} color="#111" />
          </button>
          <h1 style={{ fontSize: 18, fontWeight: 800, color: '#111' }}>Your Cart</h1>
        </div>
        <div className="flex-1 flex flex-col items-center justify-center px-6 text-center">
          <span style={{ fontSize: 72 }}>🛒</span>
          <h2 style={{ fontSize: 20, fontWeight: 800, color: '#111', marginTop: 16 }}>Your cart is empty</h2>
          <p style={{ fontSize: 14, color: '#888', marginTop: 8, lineHeight: 1.5 }}>Add delicious items from our restaurants to get started</p>
          <button
            onClick={() => navigate('home')}
            className="mt-8 px-8 py-3.5 rounded-2xl text-white"
            style={{ background: 'linear-gradient(135deg, #FF6B35, #FF8C00)', fontSize: 15, fontWeight: 700 }}
          >
            Browse Restaurants
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-white">
      <StatusBar />
      <div className="px-4 pt-4 pb-3 flex items-center justify-between border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}>
        <div className="flex items-center gap-3">
          <button onClick={goBack} className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center">
            <ArrowLeft size={20} color="#111" />
          </button>
          <div>
            <h1 style={{ fontSize: 18, fontWeight: 800, color: '#111' }}>Your Cart</h1>
            <p style={{ fontSize: 12, color: '#888' }}>{itemCount} item{itemCount > 1 ? 's' : ''} from Burger Palace</p>
          </div>
        </div>
        <button onClick={onClearCart} style={{ fontSize: 12, color: '#EF4444', fontWeight: 600 }}>Clear All</button>
      </div>

      <div className="flex-1 overflow-y-auto" style={{ scrollbarWidth: 'none' }}>
        {/* Restaurant info */}
        <div className="mx-4 mt-4 flex items-center gap-3 p-3 rounded-2xl" style={{ background: '#F9F9F9' }}>
          <div className="w-12 h-12 rounded-xl overflow-hidden">
            <img src="https://images.unsplash.com/photo-1586816001966-79b736744398?w=100&h=100&fit=crop" alt="Burger Palace" className="w-full h-full object-cover" />
          </div>
          <div>
            <p style={{ fontSize: 14, fontWeight: 700, color: '#111' }}>Burger Palace</p>
            <p style={{ fontSize: 12, color: '#888' }}>American · 25-30 min</p>
          </div>
        </div>

        {/* Cart items */}
        <div className="px-4 mt-4">
          <h3 style={{ fontSize: 14, fontWeight: 700, color: '#111', marginBottom: 12 }}>Order Items</h3>
          <div className="space-y-3">
            {cart.map(ci => (
              <div key={ci.item.id} className="flex items-center gap-3">
                <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0 bg-gray-100">
                  <img src={ci.item.image} alt={ci.item.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1">
                    <div className={`w-3 h-3 rounded-sm border ${ci.item.isVeg ? 'border-green-500' : 'border-red-500'} flex items-center justify-center`}>
                      <div className={`w-1.5 h-1.5 rounded-full ${ci.item.isVeg ? 'bg-green-500' : 'bg-red-500'}`} />
                    </div>
                    <p style={{ fontSize: 13, fontWeight: 600, color: '#111' }} className="truncate">{ci.item.name}</p>
                  </div>
                  <p style={{ fontSize: 14, fontWeight: 700, color: '#FF6B35', marginTop: 2 }}>${(ci.item.price * ci.quantity).toFixed(2)}</p>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <button
                    onClick={() => onUpdateCart(ci.item.id, ci.quantity - 1)}
                    className="w-7 h-7 rounded-lg flex items-center justify-center"
                    style={{ background: ci.quantity === 1 ? '#FFF0EA' : '#FF6B35' }}
                  >
                    <span style={{ fontSize: 16, fontWeight: 700, color: ci.quantity === 1 ? '#FF6B35' : 'white' }}>-</span>
                  </button>
                  <span style={{ fontSize: 14, fontWeight: 700, color: '#111', minWidth: 16, textAlign: 'center' }}>{ci.quantity}</span>
                  <button
                    onClick={() => onUpdateCart(ci.item.id, ci.quantity + 1)}
                    className="w-7 h-7 rounded-lg flex items-center justify-center"
                    style={{ background: '#FF6B35' }}
                  >
                    <span style={{ fontSize: 16, fontWeight: 700, color: 'white' }}>+</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Add more */}
        <button
          onClick={() => navigate('food-menu')}
          className="mx-4 mt-4 flex items-center gap-2 p-3 rounded-xl border-2 border-dashed w-[calc(100%-32px)]"
          style={{ borderColor: '#FF6B35' }}
        >
          <Plus size={16} color="#FF6B35" />
          <span style={{ fontSize: 13, fontWeight: 600, color: '#FF6B35' }}>Add More Items</span>
        </button>

        {/* Coupon */}
        <button
          onClick={() => navigate('apply-coupon')}
          className="mx-4 mt-4 flex items-center gap-3 p-3.5 rounded-2xl"
          style={{ background: '#FFF0EA' }}
        >
          <Tag size={18} color="#FF6B35" />
          <span style={{ fontSize: 14, fontWeight: 600, color: '#FF6B35', flex: 1 }}>Apply Coupon / Offer</span>
          <ChevronRight size={16} color="#FF6B35" />
        </button>

        {/* Delivery info */}
        <div className="mx-4 mt-3 p-3 rounded-2xl" style={{ background: '#F0FFF4' }}>
          <div className="flex items-center gap-2">
            <Truck size={16} color="#22C55E" />
            <span style={{ fontSize: 13, fontWeight: 600, color: '#22C55E' }}>
              {deliveryFee === 0 ? 'Free delivery on this order! 🎉' : `Add $${(15 - subtotal).toFixed(2)} more for free delivery`}
            </span>
          </div>
        </div>

        {/* Price breakdown */}
        <div className="mx-4 mt-4 p-4 rounded-2xl" style={{ background: '#F9F9F9' }}>
          <h3 style={{ fontSize: 14, fontWeight: 700, color: '#111', marginBottom: 8 }}>Price Details</h3>
          <PriceRow label="Subtotal" value={`$${subtotal.toFixed(2)}`} />
          <PriceRow label="Delivery Fee" value={deliveryFee === 0 ? 'FREE' : `$${deliveryFee.toFixed(2)}`} />
          <PriceRow label="Tax (8%)" value={`$${tax.toFixed(2)}`} />
          <div className="h-px my-2" style={{ background: 'rgba(0,0,0,0.08)' }} />
          <PriceRow label="Total Amount" value={`$${total.toFixed(2)}`} isTotal />
        </div>

        <div className="h-6" />
      </div>

      <div className="px-4 pb-5 pt-3 border-t" style={{ borderColor: 'rgba(0,0,0,0.06)' }}>
        <button
          onClick={() => navigate('delivery-address')}
          className="w-full py-4 rounded-2xl text-white flex items-center justify-between px-5"
          style={{ background: 'linear-gradient(135deg, #FF6B35, #FF8C00)', boxShadow: '0 8px 24px rgba(255,107,53,0.35)' }}
        >
          <span style={{ fontSize: 15, fontWeight: 700 }}>Proceed to Checkout</span>
          <span style={{ fontSize: 15, fontWeight: 700 }}>${total.toFixed(2)}</span>
        </button>
      </div>
    </div>
  );
}

const SAVED_ADDRESSES = [
  { id: 'a1', type: 'Home', address: '123 Main Street', city: 'New York, NY 10001', icon: '🏠', isDefault: true },
  { id: 'a2', type: 'Work', address: '456 Office Blvd, Suite 12', city: 'New York, NY 10002', icon: '🏢', isDefault: false },
  { id: 'a3', type: 'Partner\'s Place', address: '789 Park Avenue', city: 'Brooklyn, NY 11201', icon: '❤️', isDefault: false },
];

export function DeliveryAddressScreen({ navigate, goBack }: Props) {
  const [selected, setSelected] = useState('a1');

  return (
    <div className="flex flex-col h-full bg-white">
      <StatusBar />
      <div className="px-4 pt-4 pb-3 flex items-center gap-3 border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}>
        <button onClick={goBack} className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center">
          <ArrowLeft size={20} color="#111" />
        </button>
        <h1 style={{ fontSize: 18, fontWeight: 800, color: '#111' }}>Delivery Address</h1>
      </div>

      <div className="flex-1 overflow-y-auto" style={{ scrollbarWidth: 'none' }}>
        {/* Map preview */}
        <div className="relative h-44 bg-gray-100 mx-4 mt-4 rounded-2xl overflow-hidden">
          <div className="w-full h-full" style={{ background: 'linear-gradient(135deg, #e8f4f8, #d0e8f0)' }}>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="flex flex-col items-center">
                <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: '#FF6B35', boxShadow: '0 4px 16px rgba(255,107,53,0.4)' }}>
                  <MapPin size={20} fill="white" color="white" />
                </div>
                <div className="w-3 h-3 rounded-full mt-1" style={{ background: 'rgba(255,107,53,0.3)' }} />
              </div>
            </div>
            {/* Fake map grid */}
            <svg width="100%" height="100%" style={{ opacity: 0.3 }}>
              <defs><pattern id="grid" width="30" height="30" patternUnits="userSpaceOnUse">
                <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#888" strokeWidth="0.5" />
              </pattern></defs>
              <rect width="100%" height="100%" fill="url(#grid)" />
            </svg>
            <p style={{ position: 'absolute', bottom: 8, left: 12, fontSize: 12, fontWeight: 600, color: '#333', background: 'white', padding: '2px 8px', borderRadius: 8 }}>
              123 Main St, New York
            </p>
          </div>
        </div>

        <div className="px-4 mt-5">
          <h3 style={{ fontSize: 15, fontWeight: 700, color: '#111', marginBottom: 12 }}>Saved Addresses</h3>
          <div className="space-y-3">
            {SAVED_ADDRESSES.map(addr => (
              <button
                key={addr.id}
                onClick={() => setSelected(addr.id)}
                className="flex items-center gap-3 w-full p-3.5 rounded-2xl border-2 transition-all text-left"
                style={{
                  borderColor: selected === addr.id ? '#FF6B35' : '#E5E7EB',
                  background: selected === addr.id ? '#FFF0EA' : 'white',
                }}
              >
                <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: selected === addr.id ? '#FF6B35' : '#F5F5F5' }}>
                  <span style={{ fontSize: 20 }}>{addr.icon}</span>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <p style={{ fontSize: 14, fontWeight: 700, color: '#111' }}>{addr.type}</p>
                    {addr.isDefault && (
                      <span className="px-2 py-0.5 rounded-full" style={{ background: '#FFF0EA', fontSize: 10, fontWeight: 700, color: '#FF6B35' }}>Default</span>
                    )}
                  </div>
                  <p style={{ fontSize: 12, color: '#555', marginTop: 1 }}>{addr.address}</p>
                  <p style={{ fontSize: 12, color: '#888' }}>{addr.city}</p>
                </div>
                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${selected === addr.id ? 'border-orange-500' : 'border-gray-300'}`}>
                  {selected === addr.id && <div className="w-2.5 h-2.5 rounded-full" style={{ background: '#FF6B35' }} />}
                </div>
              </button>
            ))}
          </div>

          <button
            className="flex items-center gap-3 w-full p-4 rounded-2xl border-2 border-dashed mt-3"
            style={{ borderColor: '#FF6B35' }}
          >
            <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: '#FFF0EA' }}>
              <Plus size={20} color="#FF6B35" />
            </div>
            <span style={{ fontSize: 14, fontWeight: 600, color: '#FF6B35' }}>Add New Address</span>
          </button>
        </div>

        {/* Delivery instructions */}
        <div className="px-4 mt-5 mb-4">
          <h3 style={{ fontSize: 15, fontWeight: 700, color: '#111', marginBottom: 8 }}>Delivery Instructions</h3>
          <div className="flex gap-2 flex-wrap">
            {['Ring the bell', 'Leave at door', 'Call on arrival', 'No contact'].map(inst => (
              <button key={inst} className="px-3 py-1.5 rounded-full border" style={{ borderColor: '#E5E7EB', fontSize: 12, color: '#555' }}>
                {inst}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="px-4 pb-5 pt-3 border-t" style={{ borderColor: 'rgba(0,0,0,0.06)' }}>
        <button
          onClick={() => navigate('apply-coupon')}
          className="w-full py-4 rounded-2xl text-white"
          style={{ background: 'linear-gradient(135deg, #FF6B35, #FF8C00)', fontSize: 15, fontWeight: 700, boxShadow: '0 8px 24px rgba(255,107,53,0.35)' }}
        >
          Deliver Here
        </button>
      </div>
    </div>
  );
}

export function ApplyCouponScreen({ navigate, goBack }: Props) {
  const [code, setCode] = useState('');
  const [applied, setApplied] = useState<string | null>(null);

  const handleApply = (couponCode: string) => {
    setApplied(couponCode);
    setTimeout(() => navigate('payment'), 800);
  };

  return (
    <div className="flex flex-col h-full bg-white">
      <StatusBar />
      <div className="px-4 pt-4 pb-3 flex items-center gap-3 border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}>
        <button onClick={goBack} className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center">
          <ArrowLeft size={20} color="#111" />
        </button>
        <h1 style={{ fontSize: 18, fontWeight: 800, color: '#111' }}>Apply Coupon</h1>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-4" style={{ scrollbarWidth: 'none' }}>
        {/* Code input */}
        <div className="flex gap-2 mb-6">
          <div className="flex-1 flex items-center gap-2 rounded-2xl px-4 py-3" style={{ background: '#F5F5F5' }}>
            <Tag size={16} color="#FF6B35" />
            <input
              type="text"
              placeholder="Enter coupon code"
              value={code}
              onChange={e => setCode(e.target.value.toUpperCase())}
              className="flex-1 bg-transparent outline-none"
              style={{ fontSize: 14, color: '#111', fontWeight: 600 }}
            />
          </div>
          <button
            onClick={() => code && handleApply(code)}
            className="px-5 rounded-2xl font-bold"
            style={{ background: code ? '#FF6B35' : '#E5E7EB', color: code ? 'white' : '#aaa', fontSize: 14 }}
          >
            Apply
          </button>
        </div>

        {/* Available coupons */}
        <h3 style={{ fontSize: 15, fontWeight: 700, color: '#111', marginBottom: 12 }}>Available Coupons</h3>
        <div className="space-y-3">
          {COUPONS.map(coupon => (
            <div
              key={coupon.code}
              className="rounded-2xl overflow-hidden border"
              style={{ borderColor: applied === coupon.code ? '#FF6B35' : '#E5E7EB', opacity: coupon.applicable ? 1 : 0.5 }}
            >
              <div className="flex items-center gap-3 p-4" style={{ background: applied === coupon.code ? '#FFF0EA' : 'white' }}>
                <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: '#FFF0EA' }}>
                  <span style={{ fontSize: 24 }}>🏷</span>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span style={{ fontSize: 14, fontWeight: 800, color: '#FF6B35', fontFamily: 'monospace' }}>{coupon.code}</span>
                    <span className="px-2 py-0.5 rounded-full" style={{ background: '#FFF0EA', fontSize: 11, fontWeight: 700, color: '#FF6B35' }}>
                      {coupon.discount} OFF
                    </span>
                  </div>
                  <p style={{ fontSize: 12, color: '#555', marginTop: 2 }}>{coupon.description}</p>
                  <div className="flex items-center gap-3 mt-1">
                    <span style={{ fontSize: 11, color: '#888' }}>Min: {coupon.minOrder}</span>
                    <span style={{ fontSize: 11, color: '#888' }}>Expires: {coupon.expiry}</span>
                  </div>
                </div>
                {coupon.applicable ? (
                  <button
                    onClick={() => handleApply(coupon.code)}
                    className="px-3 py-1.5 rounded-xl"
                    style={{ background: applied === coupon.code ? '#22C55E' : '#FF6B35', color: 'white', fontSize: 12, fontWeight: 700 }}
                  >
                    {applied === coupon.code ? '✓ Applied' : 'Apply'}
                  </button>
                ) : (
                  <span style={{ fontSize: 11, color: '#aaa' }}>Not applicable</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {!applied && (
        <div className="px-4 pb-5 pt-3">
          <button
            onClick={() => navigate('payment')}
            style={{ fontSize: 13, color: '#888', textAlign: 'center', display: 'block', width: '100%' }}
          >
            Skip for now →
          </button>
        </div>
      )}
    </div>
  );
}

const PAYMENT_METHODS = [
  { id: 'card', icon: <CreditCard size={20} color="#6366f1" />, name: 'Credit / Debit Card', sub: '•••• •••• •••• 4242', iconBg: '#EEF2FF' },
  { id: 'upi', icon: <Smartphone size={20} color="#10B981" />, name: 'UPI / Google Pay', sub: 'user@oksbi', iconBg: '#ECFDF5' },
  { id: 'cash', icon: <Banknote size={20} color="#F59E0B" />, name: 'Cash on Delivery', sub: 'Pay when delivered', iconBg: '#FFFBEB' },
];

export function PaymentMethodScreen({ navigate, goBack }: Props) {
  const [selected, setSelected] = useState('card');

  return (
    <div className="flex flex-col h-full bg-white">
      <StatusBar />
      <div className="px-4 pt-4 pb-3 flex items-center gap-3 border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}>
        <button onClick={goBack} className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center">
          <ArrowLeft size={20} color="#111" />
        </button>
        <h1 style={{ fontSize: 18, fontWeight: 800, color: '#111' }}>Payment Method</h1>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-4" style={{ scrollbarWidth: 'none' }}>
        {/* Secure badge */}
        <div className="flex items-center gap-2 mb-5 p-3 rounded-2xl" style={{ background: '#F0FFF4' }}>
          <span style={{ fontSize: 16 }}>🔒</span>
          <span style={{ fontSize: 13, color: '#22C55E', fontWeight: 600 }}>All payments are 256-bit SSL encrypted</span>
        </div>

        <h3 style={{ fontSize: 15, fontWeight: 700, color: '#111', marginBottom: 12 }}>Choose Payment</h3>
        <div className="space-y-3">
          {PAYMENT_METHODS.map(method => (
            <button
              key={method.id}
              onClick={() => setSelected(method.id)}
              className="flex items-center gap-3 w-full p-4 rounded-2xl border-2 text-left transition-all"
              style={{
                borderColor: selected === method.id ? '#FF6B35' : '#E5E7EB',
                background: selected === method.id ? '#FFF0EA' : 'white',
              }}
            >
              <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: method.iconBg }}>
                {method.icon}
              </div>
              <div className="flex-1">
                <p style={{ fontSize: 14, fontWeight: 700, color: '#111' }}>{method.name}</p>
                <p style={{ fontSize: 12, color: '#888', marginTop: 1 }}>{method.sub}</p>
              </div>
              <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${selected === method.id ? 'border-orange-500' : 'border-gray-300'}`}>
                {selected === method.id && <div className="w-2.5 h-2.5 rounded-full" style={{ background: '#FF6B35' }} />}
              </div>
            </button>
          ))}
        </div>

        {/* Add new card */}
        <button className="flex items-center gap-3 w-full p-4 rounded-2xl border-2 border-dashed mt-3" style={{ borderColor: '#FF6B35' }}>
          <div className="w-11 h-11 rounded-xl flex items-center justify-center" style={{ background: '#FFF0EA' }}>
            <Plus size={20} color="#FF6B35" />
          </div>
          <span style={{ fontSize: 14, fontWeight: 600, color: '#FF6B35' }}>Add New Card</span>
        </button>

        {/* Wallet balance */}
        <div className="mt-5 p-4 rounded-2xl border" style={{ borderColor: '#E5E7EB' }}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span style={{ fontSize: 20 }}>👛</span>
              <div>
                <p style={{ fontSize: 14, fontWeight: 700, color: '#111' }}>FoodRush Wallet</p>
                <p style={{ fontSize: 12, color: '#888' }}>Balance: $12.50</p>
              </div>
            </div>
            <div className="w-10 h-6 rounded-full flex items-center px-1 transition-all" style={{ background: '#E5E7EB' }}>
              <div className="w-4 h-4 rounded-full bg-white transition-all" />
            </div>
          </div>
        </div>
      </div>

      <div className="px-4 pb-5 pt-3 border-t" style={{ borderColor: 'rgba(0,0,0,0.06)' }}>
        <button
          onClick={() => navigate('order-review')}
          className="w-full py-4 rounded-2xl text-white"
          style={{ background: 'linear-gradient(135deg, #FF6B35, #FF8C00)', fontSize: 15, fontWeight: 700, boxShadow: '0 8px 24px rgba(255,107,53,0.35)' }}
        >
          Continue
        </button>
      </div>
    </div>
  );
}

export function OrderReviewScreen({ navigate, goBack, cart, onClearCart }: Props) {
  const subtotal = cart.reduce((s, i) => s + i.item.price * i.quantity, 0);
  const deliveryFee = subtotal > 15 ? 0 : 2.99;
  const tax = subtotal * 0.08;
  const discount = 2.00;
  const total = subtotal + deliveryFee + tax - discount;

  return (
    <div className="flex flex-col h-full bg-white">
      <StatusBar />
      <div className="px-4 pt-4 pb-3 flex items-center gap-3 border-b" style={{ borderColor: 'rgba(0,0,0,0.06)' }}>
        <button onClick={goBack} className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center">
          <ArrowLeft size={20} color="#111" />
        </button>
        <h1 style={{ fontSize: 18, fontWeight: 800, color: '#111' }}>Review Order</h1>
      </div>

      <div className="flex-1 overflow-y-auto" style={{ scrollbarWidth: 'none' }}>
        <div className="px-4 py-4 space-y-4">
          {/* Delivery */}
          <div className="p-4 rounded-2xl border" style={{ borderColor: '#E5E7EB' }}>
            <div className="flex items-center justify-between mb-3">
              <p style={{ fontSize: 14, fontWeight: 700, color: '#111' }}>Delivery Details</p>
              <button style={{ fontSize: 12, color: '#FF6B35', fontWeight: 600 }}>Change</button>
            </div>
            <div className="flex items-start gap-2">
              <MapPin size={16} color="#FF6B35" className="mt-0.5" />
              <div>
                <p style={{ fontSize: 13, fontWeight: 600, color: '#111' }}>🏠 Home — 123 Main Street</p>
                <p style={{ fontSize: 12, color: '#888' }}>New York, NY 10001</p>
                <p style={{ fontSize: 12, color: '#888', marginTop: 2 }}>Estimated: 25-30 min</p>
              </div>
            </div>
          </div>

          {/* Order items */}
          <div className="p-4 rounded-2xl border" style={{ borderColor: '#E5E7EB' }}>
            <div className="flex items-center justify-between mb-3">
              <p style={{ fontSize: 14, fontWeight: 700, color: '#111' }}>Order Items ({cart.reduce((s, i) => s + i.quantity, 0)})</p>
              <button onClick={() => navigate('cart')} style={{ fontSize: 12, color: '#FF6B35', fontWeight: 600 }}>Edit</button>
            </div>
            <div className="space-y-2">
              {cart.map(ci => (
                <div key={ci.item.id} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: '#FF6B35' }}>
                      <span style={{ fontSize: 11, fontWeight: 700, color: 'white' }}>{ci.quantity}x</span>
                    </div>
                    <span style={{ fontSize: 13, color: '#333' }}>{ci.item.name}</span>
                  </div>
                  <span style={{ fontSize: 13, fontWeight: 600, color: '#111' }}>${(ci.item.price * ci.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Payment */}
          <div className="p-4 rounded-2xl border" style={{ borderColor: '#E5E7EB' }}>
            <div className="flex items-center justify-between mb-3">
              <p style={{ fontSize: 14, fontWeight: 700, color: '#111' }}>Payment Method</p>
              <button onClick={() => navigate('payment')} style={{ fontSize: 12, color: '#FF6B35', fontWeight: 600 }}>Change</button>
            </div>
            <div className="flex items-center gap-2">
              <CreditCard size={18} color="#6366f1" />
              <span style={{ fontSize: 13, color: '#333' }}>Credit Card •••• 4242</span>
            </div>
          </div>

          {/* Price summary */}
          <div className="p-4 rounded-2xl" style={{ background: '#F9F9F9' }}>
            <p style={{ fontSize: 14, fontWeight: 700, color: '#111', marginBottom: 8 }}>Price Summary</p>
            <PriceRow label="Item Total" value={`$${subtotal.toFixed(2)}`} />
            <PriceRow label="Delivery Fee" value={deliveryFee === 0 ? 'FREE' : `$${deliveryFee.toFixed(2)}`} />
            <PriceRow label="Taxes & Fees" value={`$${tax.toFixed(2)}`} />
            <PriceRow label="Coupon Discount (SAVE20)" value={`-$${discount.toFixed(2)}`} isSaving />
            <div className="h-px my-2" style={{ background: 'rgba(0,0,0,0.08)' }} />
            <PriceRow label="Grand Total" value={`$${total.toFixed(2)}`} isTotal />
          </div>

          <p style={{ fontSize: 12, color: '#aaa', textAlign: 'center' }}>
            By placing the order, you agree to our{' '}
            <span style={{ color: '#FF6B35' }}>Terms of Service</span>
          </p>
        </div>
      </div>

      <div className="px-4 pb-5 pt-3 border-t" style={{ borderColor: 'rgba(0,0,0,0.06)' }}>
        <button
          onClick={() => { onClearCart(); navigate('order-confirmation'); }}
          className="w-full py-4 rounded-2xl text-white flex items-center justify-between px-5"
          style={{ background: 'linear-gradient(135deg, #FF6B35, #FF8C00)', boxShadow: '0 8px 24px rgba(255,107,53,0.35)' }}
        >
          <span style={{ fontSize: 15, fontWeight: 700 }}>Place Order</span>
          <span style={{ fontSize: 15, fontWeight: 700 }}>${total.toFixed(2)}</span>
        </button>
      </div>
    </div>
  );
}


export function OrderConfirmationScreen({ navigate }: { navigate: (s: Screen) => void }) {
  const [step, setStep] = useState(0);
  const orderId = 'ORD-' + Math.floor(Math.random() * 9000 + 1000);

  const steps = ['Order Placed', 'Restaurant Confirmed', 'Preparing', 'Out for Delivery'];

  useEffect(() => {
    const t = setInterval(() => setStep(s => s < 2 ? s + 1 : s), 2000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="flex flex-col h-full" style={{ background: 'linear-gradient(160deg, #FF6B35 0%, #FF8C00 60%, #FFF8F0 100%)' }}>
      <StatusBar dark />

      <div className="flex-1 flex flex-col items-center justify-center px-6 text-center">
        {/* Animated checkmark */}
        <div className="w-28 h-28 rounded-full bg-white flex items-center justify-center mb-6" style={{ boxShadow: '0 20px 60px rgba(0,0,0,0.15)' }}>
          <div className="w-20 h-20 rounded-full flex items-center justify-center" style={{ background: '#22C55E' }}>
            <Check size={40} color="white" strokeWidth={3} />
          </div>
        </div>

        <h1 style={{ fontSize: 28, fontWeight: 900, color: 'white' }}>Order Placed! 🎉</h1>
        <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.9)', marginTop: 8 }}>Your delicious food is on its way</p>
        <div className="mt-4 px-4 py-2 rounded-full" style={{ background: 'rgba(255,255,255,0.2)' }}>
          <span style={{ fontSize: 14, fontWeight: 700, color: 'white' }}>Order ID: {orderId}</span>
        </div>
      </div>

      {/* White card */}
      <div className="bg-white rounded-t-3xl px-5 py-6">
        {/* Progress steps */}
        <div className="mb-6">
          <h3 style={{ fontSize: 15, fontWeight: 700, color: '#111', marginBottom: 16 }}>Order Status</h3>
          <div className="relative">
            <div className="absolute left-4 top-0 bottom-0 w-0.5" style={{ background: '#E5E7EB' }} />
            <div className="absolute left-4 top-0 w-0.5 transition-all duration-1000" style={{ background: '#FF6B35', height: `${(step / (steps.length - 1)) * 100}%` }} />
            <div className="space-y-5">
              {steps.map((s, i) => (
                <div key={s} className="flex items-center gap-4 relative">
                  <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center z-10 transition-all duration-500 ${i <= step ? 'border-orange-500 bg-orange-500' : 'border-gray-200 bg-white'}`}>
                    {i < step ? (
                      <Check size={14} color="white" />
                    ) : i === step ? (
                      <div className="w-3 h-3 rounded-full bg-white" />
                    ) : null}
                  </div>
                  <div>
                    <p style={{ fontSize: 13, fontWeight: i <= step ? 700 : 400, color: i <= step ? '#111' : '#aaa' }}>{s}</p>
                    {i === step && <p style={{ fontSize: 11, color: '#FF6B35', fontWeight: 600 }}>In progress...</p>}
                    {i < step && <p style={{ fontSize: 11, color: '#22C55E' }}>Completed ✓</p>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex gap-3">
          <button
            onClick={() => navigate('live-tracking')}
            className="flex-1 py-3.5 rounded-2xl text-white"
            style={{ background: 'linear-gradient(135deg, #FF6B35, #FF8C00)', fontSize: 14, fontWeight: 700 }}
          >
            Track Order 📍
          </button>
          <button
            onClick={() => navigate('home')}
            className="flex-1 py-3.5 rounded-2xl border-2"
            style={{ borderColor: '#FF6B35', color: '#FF6B35', fontSize: 14, fontWeight: 700 }}
          >
            Back to Home
          </button>
        </div>
      </div>
    </div>
  );
}

export function LiveOrderTrackingScreen({ navigate, goBack }: { navigate: (s: Screen) => void; goBack: () => void }) {
  const [eta, setEta] = useState(23);

  useEffect(() => {
    const t = setInterval(() => setEta(e => e > 0 ? e - 1 : 0), 60000);
    return () => clearInterval(t);
  }, []);

  const trackingSteps = [
    { label: 'Order Placed', done: true, time: '12:30 PM' },
    { label: 'Restaurant Accepted', done: true, time: '12:32 PM' },
    { label: 'Food Being Prepared', done: true, time: '12:35 PM' },
    { label: 'Out for Delivery', done: false, active: true },
    { label: 'Delivered', done: false },
  ];

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Map area */}
      <div className="relative flex-shrink-0" style={{ height: '45%' }}>
        <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, #e8f4f8, #d0e8f0)' }}>
          <svg width="100%" height="100%" style={{ opacity: 0.4 }}>
            <defs><pattern id="mapgrid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#4B9CD3" strokeWidth="0.5" />
            </pattern></defs>
            <rect width="100%" height="100%" fill="url(#mapgrid)" />
            <line x1="0" y1="60%" x2="100%" y2="60%" stroke="#4B9CD3" strokeWidth="4" opacity="0.5" />
            <line x1="30%" y1="0" x2="30%" y2="100%" stroke="#4B9CD3" strokeWidth="3" opacity="0.3" />
            <line x1="70%" y1="0" x2="70%" y2="100%" stroke="#4B9CD3" strokeWidth="3" opacity="0.3" />
          </svg>
          {/* Delivery route line */}
          <svg className="absolute inset-0 w-full h-full">
            <path d="M 50% 80% Q 60% 50% 70% 35%" fill="none" stroke="#FF6B35" strokeWidth="3" strokeDasharray="8,4" />
          </svg>
          {/* Delivery person marker */}
          <div className="absolute" style={{ left: '65%', top: '40%', transform: 'translate(-50%, -50%)' }}>
            <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: '#FF6B35', boxShadow: '0 4px 16px rgba(255,107,53,0.5)' }}>
              <span style={{ fontSize: 20 }}>🏍</span>
            </div>
            <div className="w-3 h-3 rounded-full mx-auto" style={{ background: 'rgba(255,107,53,0.3)' }} />
          </div>
          {/* Home marker */}
          <div className="absolute" style={{ left: '48%', top: '78%', transform: 'translate(-50%, -50%)' }}>
            <div className="w-8 h-8 rounded-full flex items-center justify-center bg-white" style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.2)' }}>
              <span style={{ fontSize: 18 }}>🏠</span>
            </div>
          </div>
          {/* Restaurant marker */}
          <div className="absolute" style={{ left: '75%', top: '25%', transform: 'translate(-50%, -50%)' }}>
            <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: '#22C55E', boxShadow: '0 2px 8px rgba(34,197,94,0.4)' }}>
              <span style={{ fontSize: 16 }}>🍔</span>
            </div>
          </div>
        </div>

        <StatusBar dark />

        <div className="absolute top-12 left-4 right-4 flex items-center justify-between">
          <button onClick={goBack} className="w-9 h-9 rounded-full bg-black/30 backdrop-blur-sm flex items-center justify-center">
            <ArrowLeft size={18} color="white" />
          </button>
          <div className="px-4 py-2 rounded-xl backdrop-blur-sm" style={{ background: 'rgba(0,0,0,0.4)' }}>
            <p style={{ fontSize: 13, fontWeight: 700, color: 'white' }}>Live Tracking 📍</p>
          </div>
          <div className="w-9" />
        </div>

        {/* ETA card */}
        <div className="absolute bottom-0 left-0 right-0 mx-4 mb-[-20px]">
          <div className="rounded-2xl p-4" style={{ background: 'white', boxShadow: '0 8px 32px rgba(0,0,0,0.12)' }}>
            <div className="flex items-center justify-between">
              <div>
                <p style={{ fontSize: 12, color: '#888' }}>Estimated Arrival</p>
                <p style={{ fontSize: 28, fontWeight: 900, color: '#FF6B35' }}>{eta} min</p>
              </div>
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center" style={{ background: '#FFF0EA' }}>
                <span style={{ fontSize: 30 }}>🏍</span>
              </div>
            </div>
            <div className="mt-2 h-1.5 rounded-full overflow-hidden" style={{ background: '#E5E7EB' }}>
              <div className="h-full rounded-full" style={{ background: '#FF6B35', width: '65%' }} />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom sheet */}
      <div className="flex-1 overflow-y-auto pt-8 px-4" style={{ scrollbarWidth: 'none' }}>
        {/* Delivery person */}
        <div className="flex items-center gap-3 p-3 rounded-2xl border mb-4" style={{ borderColor: '#E5E7EB' }}>
          <div className="w-12 h-12 rounded-full overflow-hidden bg-gray-200">
            <div className="w-full h-full flex items-center justify-center" style={{ background: '#FFF0EA', fontSize: 24 }}>👨‍🦱</div>
          </div>
          <div className="flex-1">
            <p style={{ fontSize: 14, fontWeight: 700, color: '#111' }}>Marcus Johnson</p>
            <div className="flex items-center gap-1">
              <Star size={12} fill="#F59E0B" color="#F59E0B" />
              <span style={{ fontSize: 12, color: '#888' }}>4.9 · Delivery Partner</span>
            </div>
          </div>
          <div className="flex gap-2">
            <button className="w-9 h-9 rounded-full flex items-center justify-center" style={{ background: '#F0FFF4' }}>
              <span style={{ fontSize: 18 }}>📞</span>
            </button>
            <button className="w-9 h-9 rounded-full flex items-center justify-center" style={{ background: '#FFF0EA' }}>
              <span style={{ fontSize: 18 }}>💬</span>
            </button>
          </div>
        </div>

        {/* Progress */}
        <h3 style={{ fontSize: 15, fontWeight: 700, color: '#111', marginBottom: 12 }}>Order Progress</h3>
        <div className="space-y-3 mb-4">
          {trackingSteps.map((s, i) => (
            <div key={s.label} className="flex items-center gap-3">
              <div className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 ${s.done ? 'bg-green-500' : (s as { active?: boolean }).active ? 'bg-orange-500' : 'bg-gray-200'}`}>
                {s.done ? <Check size={14} color="white" /> : (s as { active?: boolean }).active ? <div className="w-2.5 h-2.5 rounded-full bg-white animate-pulse" /> : null}
              </div>
              <div className="flex-1">
                <p style={{ fontSize: 13, fontWeight: s.done || (s as { active?: boolean }).active ? 600 : 400, color: s.done || (s as { active?: boolean }).active ? '#111' : '#aaa' }}>
                  {s.label}
                </p>
                {s.time && <p style={{ fontSize: 11, color: '#888' }}>{s.time}</p>}
                {(s as { active?: boolean }).active && <p style={{ fontSize: 11, color: '#FF6B35', fontWeight: 600 }}>Currently active</p>}
              </div>
            </div>
          ))}
        </div>

        <button
          onClick={() => navigate('home')}
          className="w-full py-3.5 rounded-2xl mb-4"
          style={{ background: '#F5F5F5', color: '#888', fontSize: 14, fontWeight: 600 }}
        >
          Back to Home
        </button>
      </div>
    </div>
  );
}
