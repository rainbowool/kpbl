import React, { useEffect, useState } from 'react';
import { Share2, Trash2, Sparkles, Edit2, Check } from 'lucide-react';
import { Product, ViewMode } from '../types';
import { getProducts, getShopName, saveShopName } from '../services/mockDb';

interface SellerDashboardProps {
  onSwitchToBuyer: () => void;
}

export const SellerDashboard: React.FC<SellerDashboardProps> = ({ onSwitchToBuyer }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [showToast, setShowToast] = useState(false);
  
  // 店铺名称相关状态
  const [shopName, setShopName] = useState('');
  const [isEditingName, setIsEditingName] = useState(false);
  const [tempName, setTempName] = useState('');

  useEffect(() => {
    setProducts(getProducts());
    setShopName(getShopName());
  }, []);

  const handleEditClick = () => {
      setTempName(shopName);
      setIsEditingName(true);
  };

  const handleSaveName = () => {
      if (!tempName.trim()) return;
      saveShopName(tempName);
      setShopName(tempName);
      setIsEditingName(false);
  };

  const handleShare = () => {
    // 模拟复制链接
    setShowToast(true);
    setTimeout(() => {
        setShowToast(false);
    }, 2000);
  };

  return (
    <div className="pb-28 min-h-screen bg-[#FFF0F5]">
      {/* 顶部 Header - 渐变背景 */}
      <div className="bg-gradient-to-b from-[#FFC2D1] to-[#FFF0F5] px-6 pt-12 pb-6 flex justify-between items-center sticky top-0 z-10">
        <div className="flex-1">
           <div className="flex items-center gap-2 text-gray-800 h-9">
             {isEditingName ? (
                 <div className="flex items-center gap-2 animate-in fade-in">
                    <input 
                        value={tempName}
                        onChange={(e) => setTempName(e.target.value)}
                        className="text-lg font-bold bg-white/60 border-b-2 border-[#FF8FAB] focus:outline-none w-40 px-2 py-0.5 rounded-t text-gray-800"
                        autoFocus
                        placeholder="输入店名"
                    />
                    <button onClick={handleSaveName} className="bg-[#FF8FAB] p-1.5 rounded-full text-white shadow-sm hover:bg-[#ff7aa0]">
                        <Check size={14} strokeWidth={3} />
                    </button>
                 </div>
             ) : (
                 <>
                    <h1 className="text-2xl font-bold truncate max-w-[180px]" onClick={handleEditClick}>{shopName}</h1>
                    <button onClick={handleEditClick} className="text-gray-400 hover:text-[#FF8FAB] p-1">
                        <Edit2 size={16} />
                    </button>
                    <Sparkles className="text-[#FF8FAB] ml-1" size={20} fill="#FF8FAB" />
                 </>
             )}
           </div>
           <p className="text-sm text-gray-600 mt-1 opacity-80">今日营业中，共 {products.length} 件好物 🌸</p>
        </div>
        <button 
          onClick={onSwitchToBuyer}
          className="shrink-0 text-xs bg-white/80 backdrop-blur-sm border border-white px-4 py-2 rounded-2xl text-[#FF8FAB] shadow-sm font-medium hover:bg-white"
        >
          预览模式
        </button>
      </div>

      <div className="px-4 py-2 space-y-4">
        {products.length === 0 ? (
          <div className="text-center py-20 text-gray-400">
            <div className="w-32 h-32 bg-white rounded-full mx-auto mb-4 flex items-center justify-center shadow-inner">
                <Sparkles className="text-pink-200" size={48} />
            </div>
            <p>还没有商品哦，点击下方“+”上架吧</p>
          </div>
        ) : (
          products.map(product => (
            <div key={product.id} className="bg-white p-3 rounded-3xl flex gap-3 shadow-[0_4px_20px_-10px_rgba(255,182,193,0.5)] border border-white">
              <img src={product.image} alt={product.name} className="w-24 h-24 rounded-2xl object-cover bg-gray-50" />
              <div className="flex-1 flex flex-col justify-between py-1 pr-1">
                <div>
                  <h3 className="font-bold text-gray-800 text-lg">{product.name}</h3>
                  <p className="text-xs text-gray-400 mt-1 line-clamp-1">{product.description}</p>
                </div>
                <div className="flex justify-between items-end">
                  <span className="font-bold text-[#FF4D6D] text-lg">
                    {product.price !== undefined ? `¥${product.price}` : <span className="text-[#FF8FAB] text-sm bg-pink-50 px-2 py-0.5 rounded-lg">私信询价</span>}
                  </span>
                  <button 
                    onClick={handleShare}
                    className="flex items-center gap-1 text-xs bg-[#FFF0F5] text-[#FF8FAB] px-3 py-1.5 rounded-full font-medium active:scale-95 transition-transform"
                  >
                    <Share2 size={12} />
                    分享
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* 模拟 Toast */}
      {showToast && (
        <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-black/70 backdrop-blur text-white px-6 py-3 rounded-2xl text-sm z-50 animate-in fade-in zoom-in duration-200 shadow-xl">
          ✨ 店铺链接已复制，去分享给集美们吧！
        </div>
      )}
    </div>
  );
};