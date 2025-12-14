import React, { useState, useEffect } from 'react';
import { ShoppingBag, MapPin, Search, CheckCircle2, Heart, Sparkles } from 'lucide-react';
import { Product, Order } from '../types';
import { getProducts, createOrder, getShopName } from '../services/mockDb';

interface BuyerPageProps {
  onExit: () => void;
}

export const BuyerPage: React.FC<BuyerPageProps> = ({ onExit }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [customerName, setCustomerName] = useState('');
  const [address, setAddress] = useState('');
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [shopName, setShopName] = useState(''); // 新增
  
  // 订阅消息模拟相关状态
  const [showSubscribeModal, setShowSubscribeModal] = useState(false);
  
  // 选中的规格
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>({});

  useEffect(() => {
    setProducts(getProducts());
    setShopName(getShopName()); // 读取店名
  }, []);

  useEffect(() => {
    if (selectedProduct && selectedProduct.options) {
        const initialOptions: Record<string, string> = {};
        selectedProduct.options.forEach(opt => {
            if (opt.values.length > 0) {
                initialOptions[opt.name] = opt.values[0];
            }
        });
        setSelectedOptions(initialOptions);
    } else {
        setSelectedOptions({});
    }
  }, [selectedProduct]);

  const handlePreOrder = () => {
    if (!selectedProduct) return;
    if (!customerName) return alert('请留下您的称呼哦~');
    setShowSubscribeModal(true);
  };

  const handleConfirmOrder = () => {
    if (!selectedProduct) return;

    const newOrder: Order = {
      id: Date.now().toString(),
      productId: selectedProduct.id,
      productName: selectedProduct.name,
      productImage: selectedProduct.image,
      price: selectedProduct.price,
      customerName,
      customerAddress: address || undefined, 
      selectedOptions: selectedOptions, 
      status: 'pending',
      createdAt: Date.now()
    };

    createOrder(newOrder);
    setShowSubscribeModal(false);
    setOrderSuccess(true);
    
    setTimeout(() => {
        setOrderSuccess(false);
        setSelectedProduct(null);
        setCustomerName('');
        setAddress('');
        setSelectedOptions({});
    }, 3000);
  };

  const toggleOption = (optionName: string, value: string) => {
      setSelectedOptions(prev => ({
          ...prev,
          [optionName]: value
      }));
  };

  const renderSubscribeModal = () => {
    if (!showSubscribeModal) return null;
    return (
        <div className="fixed inset-0 z-50 flex items-end justify-center">
            <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setShowSubscribeModal(false)}></div>
            <div className="relative w-full max-w-md bg-white rounded-t-3xl p-6 animate-in slide-in-from-bottom duration-300">
                 <div className="flex items-center gap-2 mb-6">
                    <div className="w-8 h-8 bg-pink-100 rounded-full flex items-center justify-center">
                        <ShoppingBag size={16} className="text-[#FF8FAB]"/>
                    </div>
                    <span className="font-bold text-gray-800">允许接收通知</span>
                 </div>

                 <h3 className="text-lg font-bold text-gray-900 mb-2">接收发货提醒 📦</h3>
                 <p className="text-sm text-gray-500 mb-6">为了让您第一时间知道宝贝动向，请允许我们发送通知。</p>

                 <div className="space-y-4 mb-8">
                    <div className="flex justify-between items-center p-3 bg-pink-50 rounded-xl border border-pink-100">
                        <div className="flex flex-col">
                            <span className="text-gray-800 font-medium text-sm">发货小贴士</span>
                            <span className="text-xs text-gray-400 mt-0.5">宝贝发出后立即通知您</span>
                        </div>
                        <CheckCircle2 className="text-[#FF8FAB]" size={20} />
                    </div>
                 </div>

                 <div className="flex gap-4">
                     <button 
                        onClick={() => setShowSubscribeModal(false)}
                        className="flex-1 py-3.5 bg-gray-100 text-gray-600 rounded-2xl font-bold text-sm"
                     >
                         残忍拒绝
                     </button>
                     <button 
                        onClick={handleConfirmOrder}
                        className="flex-1 py-3.5 bg-gradient-to-r from-[#FF8FAB] to-[#FFB2C3] text-white rounded-2xl font-bold text-sm shadow-lg shadow-pink-200"
                     >
                         允许 (推荐)
                     </button>
                 </div>
            </div>
        </div>
    );
  };

  if (orderSuccess) {
    return (
      <div className="fixed inset-0 bg-white/95 backdrop-blur z-50 flex flex-col items-center justify-center p-8 text-center animate-in fade-in duration-300">
        <div className="w-24 h-24 bg-pink-100 rounded-full flex items-center justify-center mb-6 shadow-xl shadow-pink-100 animate-bounce">
          <Heart className="text-[#FF8FAB]" size={48} fill="#FF8FAB" />
        </div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">下单成功啦！🎉</h2>
        <p className="text-gray-500 mb-8 max-w-[200px]">店主小姐姐已经收到您的订单，会尽快为您准备哦~</p>
        <button onClick={() => setOrderSuccess(false)} className="px-8 py-3 bg-gray-100 text-gray-600 rounded-full font-medium hover:bg-gray-200 transition-colors">
            继续逛逛
        </button>
      </div>
    );
  }

  if (selectedProduct) {
    return (
      <>
        <div className="fixed inset-0 bg-white z-40 flex flex-col animate-in slide-in-from-bottom duration-300">
            <div className="relative h-64 shrink-0 bg-[#FFF0F5]">
            <img src={selectedProduct.image} alt={selectedProduct.name} className="w-full h-full object-cover rounded-b-[40px]" />
            <button 
                onClick={() => setSelectedProduct(null)}
                className="absolute top-4 left-4 bg-white/50 backdrop-blur-md text-gray-800 p-2 rounded-full shadow-sm hover:bg-white"
            >
                <CheckCircle2 className="rotate-45" size={24} />
            </button>
            </div>
            
            <div className="flex-1 px-6 pt-8 overflow-y-auto pb-safe -mt-6 bg-white rounded-t-[30px] shadow-[-4px_0_20px_rgba(0,0,0,0.05)]">
            <div className="flex justify-between items-start mb-3">
                <h2 className="text-2xl font-bold text-gray-800">{selectedProduct.name}</h2>
                <span className="text-2xl font-bold text-[#FF4D6D]">
                    {selectedProduct.price !== undefined ? `¥${selectedProduct.price}` : <span className="text-lg">私聊</span>}
                </span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed mb-8 bg-[#FFF0F5] p-4 rounded-2xl">{selectedProduct.description}</p>
            
            {/* 规格选择区域 */}
            {selectedProduct.options && selectedProduct.options.length > 0 && (
                <div className="mb-8 space-y-5">
                    {selectedProduct.options.map(opt => (
                        <div key={opt.id}>
                            <h3 className="text-sm font-bold text-gray-800 mb-3 ml-1">{opt.name}</h3>
                            <div className="flex flex-wrap gap-2.5">
                                {opt.values.map(val => {
                                    const isSelected = selectedOptions[opt.name] === val;
                                    return (
                                        <button
                                            key={val}
                                            onClick={() => toggleOption(opt.name, val)}
                                            className={`text-sm px-5 py-2 rounded-xl border transition-all duration-200 ${
                                                isSelected 
                                                ? 'bg-[#FF8FAB] border-[#FF8FAB] text-white shadow-md shadow-pink-200 font-bold transform scale-105' 
                                                : 'bg-white border-gray-100 text-gray-600 hover:bg-pink-50'
                                            }`}
                                        >
                                            {val}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    ))}
                </div>
            )}

            <div className="border-t border-gray-100 pt-6">
                <h3 className="text-sm font-bold text-gray-800 mb-4 flex items-center gap-2 ml-1">
                  <MapPin size={16} className="text-[#FF8FAB]" /> 
                  收货小纸条
                </h3>
                <div className="space-y-3">
                <input 
                    type="text" 
                    placeholder="怎么称呼您呀？(必填)"
                    value={customerName}
                    onChange={e => setCustomerName(e.target.value)}
                    className="w-full bg-[#FFF9FB] p-4 rounded-2xl text-sm border-none focus:ring-2 focus:ring-[#FFC2D1] placeholder-gray-300"
                />
                <input 
                    type="text" 
                    placeholder="送去哪里呢？(选填)"
                    value={address}
                    onChange={e => setAddress(e.target.value)}
                    className="w-full bg-[#FFF9FB] p-4 rounded-2xl text-sm border-none focus:ring-2 focus:ring-[#FFC2D1] placeholder-gray-300"
                />
                </div>
            </div>
            </div>
            
            <div className="p-4 border-t border-pink-50 pb-safe bg-white shadow-[0_-4px_20px_rgba(255,230,230,0.5)]">
                <div className="flex items-center justify-between mb-3 px-2">
                <span className="text-xs text-[#FF8FAB] font-medium">
                    {Object.values(selectedOptions).length > 0 
                        ? `✨ 已选: ${Object.values(selectedOptions).join(' / ')}` 
                        : ''}
                </span>
                </div>
                <button 
                    onClick={handlePreOrder}
                    className="w-full bg-gradient-to-r from-[#FF8FAB] to-[#FFB2C3] text-white py-4 rounded-2xl font-bold shadow-lg shadow-pink-200 active:scale-95 transition-transform text-lg flex items-center justify-center gap-2"
                >
                    <Heart size={20} fill="white" />
                    立即拥有
                </button>
            </div>
        </div>
        {renderSubscribeModal()}
      </>
    );
  }

  return (
    <div className="min-h-screen bg-[#FFF0F5]">
      {/* 顶部店铺信息 */}
      <div className="bg-white/80 backdrop-blur-md p-4 sticky top-0 z-10 shadow-sm rounded-b-3xl">
        <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-tr from-[#FF8FAB] to-[#FFC2D1] rounded-2xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-pink-100 transform -rotate-3">
                <Sparkles size={24} />
            </div>
            <div className="flex-1">
                <h1 className="font-bold text-gray-800 text-lg">{shopName || '桃桃の杂货铺'}</h1>
                <p className="text-xs text-[#FF8FAB] bg-pink-50 inline-block px-2 py-0.5 rounded-full mt-1">✨ 贩卖可爱与美好</p>
            </div>
            <button onClick={onExit} className="text-xs bg-[#FFF0F5] border border-pink-100 text-[#FF8FAB] px-3 py-1.5 rounded-full font-medium">
                店主入口
            </button>
        </div>
        
        {/* 搜索模拟 */}
        <div className="mt-4 relative group">
            <Search className="absolute left-4 top-3 text-[#FFB2C3]" size={18} />
            <input type="text" placeholder="搜索心动好物..." className="w-full bg-[#FFF9FB] pl-11 py-2.5 rounded-2xl text-sm text-gray-600 focus:outline-none border border-transparent focus:border-pink-100 transition-colors" readOnly />
        </div>
      </div>

      {/* 商品列表 */}
      <div className="p-4 grid grid-cols-2 gap-4">
        {products.map(product => (
          <div 
            key={product.id} 
            onClick={() => setSelectedProduct(product)}
            className="bg-white rounded-3xl overflow-hidden shadow-[0_4px_15px_rgba(255,200,200,0.3)] active:scale-95 transition-transform border border-white"
          >
            <div className="aspect-square bg-gray-100 relative">
              <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
              {product.options && product.options.length > 0 && (
                  <div className="absolute bottom-2 right-2 bg-white/80 backdrop-blur text-[#FF8FAB] text-[10px] px-2 py-1 rounded-lg font-bold shadow-sm">
                      可选规格
                  </div>
              )}
            </div>
            <div className="p-3">
              <h3 className="font-bold text-gray-800 text-sm truncate">{product.name}</h3>
              <div className="flex justify-between items-center mt-2">
                <span className="text-[#FF4D6D] font-bold text-sm">
                    {product.price !== undefined ? `¥${product.price}` : <span className="text-xs bg-pink-50 px-1.5 rounded text-[#FF8FAB]">私信</span>}
                </span>
                <div className="w-7 h-7 rounded-full bg-[#FF8FAB] flex items-center justify-center text-white shadow-md shadow-pink-200">
                    <ShoppingBag size={14} />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="text-center py-8 text-[#FFC2D1] text-xs flex items-center justify-center gap-2">
        <Sparkles size={12} /> 到底啦，也是有底线的哦 <Sparkles size={12} />
      </div>
      {renderSubscribeModal()}
    </div>
  );
};