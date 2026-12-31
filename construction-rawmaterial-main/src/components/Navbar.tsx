import React, { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Menu,
  X,
  ShoppingCart,
  User,
  ShieldCheck,
  ArrowRight,
  Sparkles,
  PhoneCall,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';

interface NavbarProps {
  onReplaySplash?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onReplaySplash }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { getCartDetails, companySettings, user } = useStore();
  const { totalCount } = getCartDetails();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems = [
    { label: 'Home', to: '/' },
    { label: 'Products', to: '/products' },
    { label: 'About Us', to: '/about' },
    { label: 'Manufacturing', to: '/manufacturing' },
    { label: 'Projects', to: '/projects' },
    { label: 'Resources', to: '/resources' },
    { label: 'Contact', to: '/contact' },
  ];

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#071126]/95 backdrop-blur-xl border-b border-white/10 shadow-xl text-white'
          : 'bg-[#071126] border-b border-white/10 text-white'
      }`}
    >
      {/* Top Architectural Brass Strip */}
      <div className="hidden lg:block bg-[#040A17] text-slate-300 text-[11px] py-1.5 border-b border-white/10">
        <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-10 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span className="text-brand-yellow font-bold tracking-[0.2em] uppercase">
              {companySettings.brandStatement}
            </span>
            <span className="text-white/20">|</span>
            <span className="text-slate-400">
              Direct Yard Dispatch &bull; Retail &amp; Bulk Project Supply
            </span>
          </div>
          <div className="flex items-center gap-5">
            {onReplaySplash && (
              <button
                onClick={onReplaySplash}
                className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-brand-yellow/15 border border-brand-yellow/40 text-brand-yellow hover:bg-brand-yellow hover:text-brand-navy font-bold transition"
                title="Replay Building Intro Animation"
              >
                <Sparkles className="w-3 h-3" />
                Replay Building Intro
              </button>
            )}
            <a
              href={`tel:${companySettings.phone}`}
              className="inline-flex items-center gap-1.5 font-semibold text-slate-200 hover:text-brand-yellow transition"
            >
              <PhoneCall className="w-3 h-3 text-brand-yellow" />
              {companySettings.phone}
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex items-center justify-between h-[74px] gap-4">
          {/* Logo & Brand */}
          <Link to="/" className="flex items-center gap-3 group shrink-0">
            <motion.img
              whileHover={{ rotate: [0, -4, 4, 0], scale: 1.06 }}
              transition={{ duration: 0.4 }}
              src="/images/logo.png"
              alt={`${companySettings.name} Logo`}
              className="w-11 h-11 object-contain rounded-xl bg-white p-0.5 border border-brand-yellow/40 shadow-sm shrink-0"
            />
            <div className="leading-tight">
              <div className="font-serif font-bold text-xl text-white tracking-tight">
                {companySettings.name}
              </div>
              <div className="text-[10px] font-bold tracking-[0.18em] uppercase text-brand-yellow hidden sm:block">
                Cement, Concrete &amp; Paver Blocks
              </div>
            </div>
          </Link>

          {/* Centered Navigation with Animated Active Pill */}
          <nav className="hidden xl:flex items-center gap-1 text-xs font-bold tracking-wider uppercase">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `relative px-3.5 py-2 rounded-lg transition whitespace-nowrap ${
                    isActive ? 'text-brand-navy' : 'text-slate-300 hover:text-white'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        className="absolute inset-0 rounded-lg bg-brand-yellow shadow-yellow -z-0"
                        transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2 shrink-0">
            <Link
              to="/account"
              title={user ? user.fullName : 'My Account'}
              className="hidden md:inline-flex items-center justify-center w-10 h-10 rounded-xl text-slate-300 hover:bg-white/10 hover:text-brand-yellow transition"
            >
              <User className="w-5 h-5" />
            </Link>

            {user?.role === 'admin' && (
              <Link
                to="/admin"
                title="Admin Dashboard"
                className="hidden md:inline-flex items-center justify-center w-10 h-10 rounded-xl text-brand-yellow bg-brand-yellow/15 hover:bg-brand-yellow/25 transition"
              >
                <ShieldCheck className="w-5 h-5" />
              </Link>
            )}

            <Link
              to="/cart"
              aria-label="Shopping Cart"
              className="relative inline-flex items-center justify-center w-10 h-10 rounded-xl text-slate-200 hover:bg-white/10 transition"
            >
              <ShoppingCart className="w-5 h-5 text-brand-yellow" />
              {totalCount > 0 && (
                <motion.span
                  key={totalCount}
                  initial={{ scale: 0.4 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 500, damping: 15 }}
                  className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-brand-terracotta text-white text-[11px] font-bold flex items-center justify-center shadow"
                >
                  {totalCount}
                </motion.span>
              )}
            </Link>

            <Link
              to="/shop"
              className="btn-shine hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-yellow hover:bg-brand-yellow-hover text-brand-navy font-extrabold text-xs uppercase tracking-wider shadow-yellow hover:-translate-y-0.5 transition-all"
            >
              Shop Now
              <ArrowRight className="w-4 h-4" />
            </Link>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="xl:hidden p-2 rounded-xl text-white hover:bg-white/10"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Animated Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="xl:hidden overflow-hidden bg-[#0A1733] border-t border-white/10 px-4 py-4 space-y-1.5 shadow-2xl"
          >
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className="block px-3 py-2.5 rounded-lg text-sm font-bold uppercase tracking-wide text-slate-200 hover:bg-white/10 hover:text-brand-yellow"
              >
                {item.label}
              </Link>
            ))}
            <Link
              to="/account"
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2.5 rounded-lg text-sm font-bold uppercase tracking-wide text-slate-200 hover:bg-white/10"
            >
              My Account
            </Link>
            {onReplaySplash && (
              <button
                onClick={() => {
                  setMobileOpen(false);
                  onReplaySplash();
                }}
                className="w-full text-left px-3 py-2.5 rounded-lg text-sm font-bold uppercase tracking-wide text-brand-yellow hover:bg-white/10 flex items-center gap-2"
              >
                <Sparkles className="w-4 h-4" />
                Replay Building Intro
              </button>
            )}
            <div className="pt-3 flex gap-2">
              <Link
                to="/products"
                onClick={() => setMobileOpen(false)}
                className="flex-1 text-center py-3 rounded-lg border border-brand-yellow text-brand-yellow font-bold text-xs uppercase"
              >
                Explore Products
              </Link>
              <Link
                to="/shop"
                onClick={() => setMobileOpen(false)}
                className="flex-1 text-center py-3 rounded-lg bg-brand-yellow text-brand-navy font-bold text-xs uppercase"
              >
                Shop Now
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
