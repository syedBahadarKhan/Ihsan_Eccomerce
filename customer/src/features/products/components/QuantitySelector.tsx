import React from 'react';
import { Minus, Plus } from 'lucide-react';

interface QuantitySelectorProps {
  quantity: number;
  maxQuantity?: number;
  onChange: (newQuantity: number) => void;
  disabled?: boolean;
}

export function QuantitySelector({
  quantity,
  maxQuantity = 99,
  onChange,
  disabled = false,
}: QuantitySelectorProps) {
  const handleDecrement = () => {
    if (quantity > 1 && !disabled) {
      onChange(quantity - 1);
    }
  };

  const handleIncrement = () => {
    if (quantity < maxQuantity && !disabled) {
      onChange(quantity + 1);
    }
  };

  return (
    <div className="flex items-center border border-brand-gray-300 rounded-xl bg-white overflow-hidden shadow-sm h-12 w-32">
      <button
        type="button"
        onClick={handleDecrement}
        disabled={disabled || quantity <= 1}
        aria-label="Decrease quantity"
        className="w-10 h-full flex items-center justify-center text-brand-gray-700 hover:text-brand-red hover:bg-brand-gray-50 active:bg-brand-gray-100 disabled:opacity-30 disabled:pointer-events-none transition-colors"
      >
        <Minus className="w-4 h-4" />
      </button>

      <span className="flex-1 text-center font-bold text-brand-black select-none text-base">
        {quantity}
      </span>

      <button
        type="button"
        onClick={handleIncrement}
        disabled={disabled || quantity >= maxQuantity}
        aria-label="Increase quantity"
        className="w-10 h-full flex items-center justify-center text-brand-gray-700 hover:text-brand-red hover:bg-brand-gray-50 active:bg-brand-gray-100 disabled:opacity-30 disabled:pointer-events-none transition-colors"
      >
        <Plus className="w-4 h-4" />
      </button>
    </div>
  );
}
