import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShoppingCart, ArrowRight, Check, Package, Minus, Plus } from 'lucide-react';
import { Product } from '../types';
import { useStore } from '../context/StoreContext';
import { formatCurrency } from '../utils/format';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useStore();
  const defaultVariant = product.variants[0];
  const minQty = product.minOrderQty || 1;
  const [selectedVariantId, setSelectedVariantId] = useState<string | undefined>(
    defaultVariant?.id
  );
  const [qty, setQty] = useState<number>(minQty);
  const [added, setAdded] = useState(false);

  const activeVariant =
    product.variants.find((v) => v.id === selectedVariantId) || defaultVariant;
  const price = activeVariant ? activeVariant.price : product.basePrice;
  const unit = activeVariant ? activeVariant.measurementUnit : product.measurementUnit;
  const image = activeVariant?.imageUrl || product.images[0]?.imageUrl || '/images/solid-blocks.jpg';

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    addToCart(product.id, activeVariant?.id, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  };

  return (
    <motion.div
      whileHover={{ y: -5 }}
      transition={{ type: 'spring', stiffness: 320, damping: 24 }}
      className="group bg-white rounded-2xl border border-stone-200/90 shadow-card hover:shadow-card-hover hover:border-brand-blue/40 transition-all duration-300 flex flex-col overflow-hidden"
    >
      {/* Image */}
      <Link
        to={`/shop/${product.slug}`}
        className="relative aspect-[4/3] bg-stone-100 overflow-hidden block"
      >
        <img
          src={image}
          alt={product.name}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/35 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <div className="absolute top-3 left-3 flex items-center gap-2">
          <span
            className={`px-2.5 py-1 rounded-full text-[11px] font-bold backdrop-blur-sm ${
              product.isAvailable
                ? 'bg-emerald-50/95 text-emerald-700 border border-emerald-200'
                : 'bg-rose-50/95 text-rose-700 border border-rose-200'
            }`}
          >
            {product.isAvailable ? 'In Stock' : 'Out of Stock'}
          </span>
        </div>
        <div className="absolute bottom-3 right-3 px-2.5 py-1 rounded-lg bg-brand-navy/90 backdrop-blur text-brand-yellow text-[11px] font-bold uppercase tracking-wider">
          Per {unit}
        </div>
      </Link>

      {/* Body */}
      <div className="p-5 flex-1 flex flex-col">
        <Link to={`/shop/${product.slug}`}>
          <h3 className="font-serif font-bold text-lg text-brand-navy group-hover:text-brand-blue transition line-clamp-1">
            {product.name}
          </h3>
        </Link>
        <p className="text-xs sm:text-sm text-slate-600 mt-1.5 line-clamp-2 flex-1 leading-relaxed">
          {product.shortDescription}
        </p>

        {/* Variant selector if multiple */}
        {product.variants.length > 1 && (
          <div className="mt-3">
            <select
              value={selectedVariantId}
              onChange={(e) => setSelectedVariantId(e.target.value)}
              className="w-full text-xs font-semibold bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 text-brand-navy focus:outline-none focus:ring-2 focus:ring-brand-blue"
            >
              {product.variants.map((v) => (
                <option key={v.id} value={v.id}>
                  {v.name}
                </option>
              ))}
            </select>
          </div>
        )}

        {/* Price */}
        <div className="mt-4 pt-3 border-t border-stone-100 flex items-baseline justify-between">
          <div>
            {price > 0 ? (
              <div className="flex items-baseline gap-1">
                <span className="text-xl font-display font-extrabold text-brand-blue">
                  {formatCurrency(price)}
                </span>
                <span className="text-xs text-slate-500">/ {unit}</span>
              </div>
            ) : (
              <span className="text-sm font-semibold text-brand-blue flex items-center gap-1">
                <Package className="w-4 h-4 text-brand-yellow" />
                Rate Configurable / Quote
              </span>
            )}
          </div>
          <span className="text-[11px] font-semibold text-slate-500">Min: {minQty}</span>
        </div>

        {/* Actions with Interactive Stepper */}
        <div className="mt-4 flex items-center gap-2">
          <div className="flex items-center border border-stone-200 rounded-xl bg-stone-50 overflow-hidden">
            <button
              type="button"
              onClick={() => setQty((prev) => Math.max(minQty, prev - 1))}
              aria-label="Decrease quantity"
              className="p-2 text-brand-navy hover:bg-stone-200/70 transition"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <input
              type="number"
              min={minQty}
              value={qty}
              onChange={(e) => setQty(Math.max(minQty, Number(e.target.value)))}
              aria-label="Quantity"
              className="w-11 py-2 bg-transparent text-xs font-bold text-center text-brand-navy focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setQty((prev) => prev + 1)}
              aria-label="Increase quantity"
              className="p-2 text-brand-navy hover:bg-stone-200/70 transition"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>
          <button
            onClick={handleAdd}
            disabled={!product.isAvailable}
            className={`flex-1 py-2.5 px-3 rounded-xl font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 transition ${
              added
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'bg-brand-navy hover:bg-brand-blue text-white disabled:opacity-50'
            }`}
          >
            {added ? (
              <>
                <Check className="w-4 h-4" /> Added
              </>
            ) : (
              <>
                <ShoppingCart className="w-4 h-4 text-brand-yellow" /> Add
              </>
            )}
          </button>
          <Link
            to={`/shop/${product.slug}`}
            className="p-2.5 rounded-xl border border-stone-200 text-brand-navy hover:bg-brand-yellow hover:border-brand-yellow transition"
            title="View Details"
          >
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
};
