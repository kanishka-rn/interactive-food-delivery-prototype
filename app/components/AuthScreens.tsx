import { useState, useRef, useEffect } from 'react';
import { Eye, EyeOff, Phone, Mail, Lock, User, ArrowLeft } from 'lucide-react';
import { StatusBar } from './ui-components';
import type { Screen } from './types';

interface Props {
  navigate: (screen: Screen) => void;
  goBack: () => void;
}

export function LoginScreen({ navigate, goBack }: Props) {
  const [showPassword, setShowPassword] = useState(false);
  const [loginMethod, setLoginMethod] = useState<'phone' | 'email'>('phone');
  const [value, setValue] = useState('');
  const [password, setPassword] = useState('');

  return (
    <div className="flex flex-col h-full bg-white">
      <StatusBar />

      {/* Header */}
      <div className="px-5 pt-4 pb-2">
        <button onClick={goBack} className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center">
          <ArrowLeft size={20} color="#111" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-5 pb-6">
        {/* Logo */}
        <div className="flex items-center gap-3 mt-4 mb-8">
          <div className="w-12 h-12 rounded-2xl flex items-center justify-center" style={{ background: '#FF6B35' }}>
            <span style={{ fontSize: 24 }}>🍔</span>
          </div>
          <div>
            <h1 style={{ fontSize: 24, fontWeight: 900, color: '#111' }}>Welcome back!</h1>
            <p style={{ fontSize: 13, color: '#888' }}>Sign in to continue ordering</p>
          </div>
        </div>

        {/* Toggle */}
        <div className="flex gap-1 p-1 rounded-2xl mb-6" style={{ background: '#F5F5F5' }}>
          {(['phone', 'email'] as const).map(m => (
            <button
              key={m}
              onClick={() => setLoginMethod(m)}
              className="flex-1 py-2.5 rounded-xl flex items-center justify-center gap-2 transition-all"
              style={{
                background: loginMethod === m ? 'white' : 'transparent',
                boxShadow: loginMethod === m ? '0 2px 8px rgba(0,0,0,0.08)' : 'none',
                fontSize: 13,
                fontWeight: 600,
                color: loginMethod === m ? '#FF6B35' : '#888',
              }}
            >
              {m === 'phone' ? <Phone size={15} /> : <Mail size={15} />}
              {m === 'phone' ? 'Phone' : 'Email'}
            </button>
          ))}
        </div>

        {/* Input */}
        <div className="space-y-4">
          <div>
            <label style={{ fontSize: 13, fontWeight: 600, color: '#333', display: 'block', marginBottom: 8 }}>
              {loginMethod === 'phone' ? 'Phone Number' : 'Email Address'}
            </label>
            <div className="flex items-center gap-3 rounded-2xl px-4 py-3.5" style={{ background: '#F5F5F5' }}>
              {loginMethod === 'phone' ? <Phone size={18} color="#888" /> : <Mail size={18} color="#888" />}
              {loginMethod === 'phone' && (
                <span style={{ fontSize: 14, fontWeight: 600, color: '#333', borderRight: '1px solid #ddd', paddingRight: 12 }}>+1</span>
              )}
              <input
                type={loginMethod === 'phone' ? 'tel' : 'email'}
                placeholder={loginMethod === 'phone' ? '(555) 000-0000' : 'you@email.com'}
                value={value}
                onChange={e => setValue(e.target.value)}
                className="flex-1 bg-transparent outline-none"
                style={{ fontSize: 14, color: '#111' }}
              />
            </div>
          </div>

          <div>
            <label style={{ fontSize: 13, fontWeight: 600, color: '#333', display: 'block', marginBottom: 8 }}>Password</label>
            <div className="flex items-center gap-3 rounded-2xl px-4 py-3.5" style={{ background: '#F5F5F5' }}>
              <Lock size={18} color="#888" />
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter your password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                className="flex-1 bg-transparent outline-none"
                style={{ fontSize: 14, color: '#111' }}
              />
              <button onClick={() => setShowPassword(!showPassword)}>
                {showPassword ? <EyeOff size={18} color="#888" /> : <Eye size={18} color="#888" />}
              </button>
            </div>
          </div>

          <div className="flex justify-end">
            <button style={{ fontSize: 13, fontWeight: 600, color: '#FF6B35' }}>Forgot Password?</button>
          </div>
        </div>

        {/* Login button */}
        <button
          onClick={() => navigate('otp')}
          className="w-full mt-6 py-4 rounded-2xl text-white"
          style={{ background: 'linear-gradient(135deg, #FF6B35, #FF8C00)', fontSize: 16, fontWeight: 700, boxShadow: '0 8px 24px rgba(255,107,53,0.35)' }}
        >
          Continue
        </button>

        {/* Divider */}
        <div className="flex items-center gap-3 my-6">
          <div className="flex-1 h-px" style={{ background: '#E5E7EB' }} />
          <span style={{ fontSize: 13, color: '#aaa' }}>or continue with</span>
          <div className="flex-1 h-px" style={{ background: '#E5E7EB' }} />
        </div>

        {/* Social login */}
        <div className="flex gap-3">
          {[
            { name: 'Google', emoji: '🟠', bg: '#F8F9FA' },
            { name: 'Apple', emoji: '🍎', bg: '#000', text: 'white' },
            { name: 'Facebook', emoji: '📘', bg: '#1877F2', text: 'white' },
          ].map(({ name, emoji, bg, text }) => (
            <button
              key={name}
              className="flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl border"
              style={{ background: bg, borderColor: bg === '#F8F9FA' ? '#E5E7EB' : bg, fontSize: 13, fontWeight: 600, color: text || '#333' }}
            >
              <span>{emoji}</span>
              <span>{name}</span>
            </button>
          ))}
        </div>

        {/* Sign up */}
        <p style={{ fontSize: 13, color: '#888', textAlign: 'center', marginTop: 24 }}>
          Don't have an account?{' '}
          <button onClick={() => navigate('signup')} style={{ color: '#FF6B35', fontWeight: 700 }}>Sign Up</button>
        </p>
      </div>
    </div>
  );
}

export function SignUpScreen({ navigate, goBack }: Props) {
  const [showPassword, setShowPassword] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');

  return (
    <div className="flex flex-col h-full bg-white">
      <StatusBar />
      <div className="px-5 pt-4">
        <button onClick={goBack} className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center">
          <ArrowLeft size={20} color="#111" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-5 pb-6">
        <div className="mt-4 mb-8">
          <h1 style={{ fontSize: 26, fontWeight: 900, color: '#111' }}>Create Account</h1>
          <p style={{ fontSize: 13, color: '#888', marginTop: 4 }}>Join FoodRush and start ordering!</p>
        </div>

        <div className="space-y-4">
          {[
            { label: 'Full Name', icon: <User size={18} color="#888" />, value: name, setter: setName, placeholder: 'John Doe', type: 'text' },
            { label: 'Email Address', icon: <Mail size={18} color="#888" />, value: email, setter: setEmail, placeholder: 'john@email.com', type: 'email' },
            { label: 'Phone Number', icon: <Phone size={18} color="#888" />, value: phone, setter: setPhone, placeholder: '(555) 000-0000', type: 'tel' },
          ].map(({ label, icon, value, setter, placeholder, type }) => (
            <div key={label}>
              <label style={{ fontSize: 13, fontWeight: 600, color: '#333', display: 'block', marginBottom: 8 }}>{label}</label>
              <div className="flex items-center gap-3 rounded-2xl px-4 py-3.5" style={{ background: '#F5F5F5' }}>
                {icon}
                <input
                  type={type}
                  placeholder={placeholder}
                  value={value}
                  onChange={e => setter(e.target.value)}
                  className="flex-1 bg-transparent outline-none"
                  style={{ fontSize: 14, color: '#111' }}
                />
              </div>
            </div>
          ))}

          <div>
            <label style={{ fontSize: 13, fontWeight: 600, color: '#333', display: 'block', marginBottom: 8 }}>Password</label>
            <div className="flex items-center gap-3 rounded-2xl px-4 py-3.5" style={{ background: '#F5F5F5' }}>
              <Lock size={18} color="#888" />
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="Minimum 8 characters"
                value={password}
                onChange={e => setPassword(e.target.value)}
                className="flex-1 bg-transparent outline-none"
                style={{ fontSize: 14, color: '#111' }}
              />
              <button onClick={() => setShowPassword(!showPassword)}>
                {showPassword ? <EyeOff size={18} color="#888" /> : <Eye size={18} color="#888" />}
              </button>
            </div>
          </div>

          {/* Password strength */}
          {password.length > 0 && (
            <div>
              <div className="flex gap-1 mt-1">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="flex-1 h-1 rounded-full" style={{
                    background: password.length >= i * 2 ? (password.length >= 8 ? '#22C55E' : '#F59E0B') : '#E5E7EB'
                  }} />
                ))}
              </div>
              <p style={{ fontSize: 11, color: password.length >= 8 ? '#22C55E' : '#F59E0B', marginTop: 4 }}>
                {password.length >= 8 ? 'Strong password' : 'Add more characters'}
              </p>
            </div>
          )}
        </div>

        <div className="mt-6 flex items-start gap-3">
          <div className="w-5 h-5 rounded border-2 flex-shrink-0 mt-0.5 flex items-center justify-center" style={{ borderColor: '#FF6B35', background: '#FF6B35' }}>
            <span style={{ color: 'white', fontSize: 12 }}>✓</span>
          </div>
          <p style={{ fontSize: 12, color: '#888', lineHeight: 1.5 }}>
            I agree to FoodRush's{' '}
            <span style={{ color: '#FF6B35', fontWeight: 600 }}>Terms of Service</span>
            {' '}and{' '}
            <span style={{ color: '#FF6B35', fontWeight: 600 }}>Privacy Policy</span>
          </p>
        </div>

        <button
          onClick={() => navigate('otp')}
          className="w-full mt-6 py-4 rounded-2xl text-white"
          style={{ background: 'linear-gradient(135deg, #FF6B35, #FF8C00)', fontSize: 16, fontWeight: 700, boxShadow: '0 8px 24px rgba(255,107,53,0.35)' }}
        >
          Create Account
        </button>

        <p style={{ fontSize: 13, color: '#888', textAlign: 'center', marginTop: 20 }}>
          Already have an account?{' '}
          <button onClick={() => navigate('login')} style={{ color: '#FF6B35', fontWeight: 700 }}>Sign In</button>
        </p>
      </div>
    </div>
  );
}

export function OTPScreen({ navigate, goBack }: Props) {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [timer, setTimer] = useState(30);
  const [verified, setVerified] = useState(false);
  const refs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    if (timer > 0) {
      const t = setTimeout(() => setTimer(timer - 1), 1000);
      return () => clearTimeout(t);
    }
  }, [timer]);

  const handleChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value.slice(-1);
    setOtp(newOtp);
    if (value && index < 5) refs.current[index + 1]?.focus();
    if (newOtp.every(d => d !== '')) {
      setTimeout(() => {
        setVerified(true);
        setTimeout(() => navigate('home'), 800);
      }, 300);
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      refs.current[index - 1]?.focus();
    }
  };

  return (
    <div className="flex flex-col h-full bg-white">
      <StatusBar />
      <div className="px-5 pt-4">
        <button onClick={goBack} className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center">
          <ArrowLeft size={20} color="#111" />
        </button>
      </div>

      <div className="flex-1 px-5 pt-6">
        <div className="mb-8">
          <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6" style={{ background: '#FFF0EA' }}>
            <span style={{ fontSize: 32 }}>📱</span>
          </div>
          <h1 style={{ fontSize: 26, fontWeight: 900, color: '#111' }}>Verify Your Number</h1>
          <p style={{ fontSize: 13, color: '#888', marginTop: 8, lineHeight: 1.5 }}>
            We've sent a 6-digit OTP to your phone number{' '}
            <span style={{ color: '#111', fontWeight: 600 }}>+1 (555) *** **21</span>
          </p>
        </div>

        {/* OTP inputs */}
        <div className="flex gap-2 mb-8">
          {otp.map((digit, i) => (
            <input
              key={i}
              ref={el => { refs.current[i] = el; }}
              type="tel"
              maxLength={1}
              value={digit}
              onChange={e => handleChange(i, e.target.value)}
              onKeyDown={e => handleKeyDown(i, e)}
              className="flex-1 aspect-square rounded-2xl text-center outline-none transition-all"
              style={{
                fontSize: 22,
                fontWeight: 700,
                background: digit ? '#FFF0EA' : '#F5F5F5',
                color: '#FF6B35',
                border: `2px solid ${digit ? '#FF6B35' : 'transparent'}`,
              }}
            />
          ))}
        </div>

        {verified && (
          <div className="flex items-center gap-2 mb-6 p-3 rounded-2xl" style={{ background: '#F0FFF4' }}>
            <span style={{ fontSize: 20 }}>✅</span>
            <span style={{ fontSize: 14, fontWeight: 600, color: '#22C55E' }}>OTP Verified! Redirecting...</span>
          </div>
        )}

        <button
          onClick={() => navigate('home')}
          className="w-full py-4 rounded-2xl text-white"
          style={{ background: 'linear-gradient(135deg, #FF6B35, #FF8C00)', fontSize: 16, fontWeight: 700, boxShadow: '0 8px 24px rgba(255,107,53,0.35)' }}
        >
          Verify OTP
        </button>

        <div className="mt-6 text-center">
          {timer > 0 ? (
            <p style={{ fontSize: 13, color: '#888' }}>
              Resend OTP in{' '}
              <span style={{ color: '#FF6B35', fontWeight: 700 }}>00:{String(timer).padStart(2, '0')}</span>
            </p>
          ) : (
            <button onClick={() => setTimer(30)} style={{ fontSize: 13, color: '#FF6B35', fontWeight: 700 }}>
              Resend OTP
            </button>
          )}
        </div>

        <p style={{ fontSize: 12, color: '#bbb', textAlign: 'center', marginTop: 32, lineHeight: 1.6 }}>
          By verifying, you agree to receive SMS notifications about your orders and account activity.
        </p>
      </div>
    </div>
  );
}
