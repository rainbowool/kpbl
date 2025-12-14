import React from 'react';
import { Store, ShoppingBag, Plus, Heart } from 'lucide-react';
import { ViewMode } from '../types';

interface NavBarProps {
  currentMode: ViewMode;
  onChangeMode: (mode: ViewMode) => void;
  isBuyerMode: boolean;
}

export const NavBar: React.FC<NavBarProps> = ({ currentMode, onChangeMode, isBuyerMode }) => {
  if (isBuyerMode) return null; // 买家模式下通常没有底部管理导航

  const isActive = (mode: ViewMode) => currentMode === mode;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-lg border-t border-pink-100 pb-safe pt-2 px-8 flex justify-between items-center h-20 z-50 rounded-t-3xl shadow-[0_-4px_20px_-5px_rgba(255,182,193,0.3)]">
      <button
        onClick={() => onChangeMode(ViewMode.SELLER_HOME)}
        className={`flex flex-col items-center space-y-1 transition-colors ${isActive(ViewMode.SELLER_HOME) ? 'text-[#FF8FAB]' : 'text-gray-300'}`}
      >
        <Store size={26} strokeWidth={isActive(ViewMode.SELLER_HOME) ? 2.5 : 2} />
        <span className="text-[10px] font-medium">小店</span>
      </button>

      <button
        onClick={() => onChangeMode(ViewMode.SELLER_ADD_PRODUCT)}
        className="flex flex-col items-center justify-center -mt-10 group"
      >
        <div className="bg-gradient-to-tr from-[#FF8FAB] to-[#FFB2C3] text-white p-4 rounded-full shadow-lg shadow-pink-300 group-active:scale-95 transition-transform border-4 border-white">
          <Plus size={32} />
        </div>
        <span className="text-[10px] text-gray-400 mt-1">上新</span>
      </button>

      <button
        onClick={() => onChangeMode(ViewMode.SELLER_ORDERS)}
        className={`flex flex-col items-center space-y-1 transition-colors ${isActive(ViewMode.SELLER_ORDERS) ? 'text-[#FF8FAB]' : 'text-gray-300'}`}
      >
        <ShoppingBag size={26} strokeWidth={isActive(ViewMode.SELLER_ORDERS) ? 2.5 : 2} />
        <span className="text-[10px] font-medium">订单</span>
      </button>
    </div>
  );
};