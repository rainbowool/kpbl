import React, { useEffect, useState } from 'react';
import { Package, Truck, CheckCircle, Clock, Sparkles } from 'lucide-react';
import { Order } from '../types';
import { getOrders, updateOrderStatus } from '../services/mockDb';

export const OrderList: React.FC = () => {
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    // 每次进入页面刷新数据
    setOrders(getOrders());
  }, []);

  const handleShip = (orderId: string) => {
    updateOrderStatus(orderId, 'shipped');
    setOrders(getOrders());
  };

  return (
    <div className="pb-28 min-h-screen bg-[#FFF0F5]">
       <div className="bg-gradient-to-b from-[#FFC2D1] to-[#FFF0F5] px-6 pt-12 pb-6 sticky top-0 z-10">
           <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
               订单中心 <Package className="text-[#FF8FAB]" size={24} />
           </h1>
       </div>

       <div className="px-4 space-y-4">
         {orders.length === 0 ? (
            <div className="text-center py-20 text-gray-400 flex flex-col items-center">
                <div className="bg-white p-6 rounded-full mb-4 shadow-sm">
                    <Sparkles size={32} className="text-pink-200" />
                </div>
                <p>暂时还没有订单哦</p>
                <p className="text-xs mt-2 text-[#FF8FAB]">快去分享宝贝给集美们吧 ✨</p>
            </div>
         ) : (
            orders.map(order => (
                <div key={order.id} className="bg-white rounded-3xl p-5 shadow-[0_4px_15px_rgba(255,182,193,0.3)] border border-white">
                    <div className="flex justify-between items-start mb-4 pb-3 border-b border-gray-50">
                        <span className="text-xs text-gray-400 font-mono">#{order.id.slice(-6)}</span>
                        <StatusBadge status={order.status} />
                    </div>
                    
                    <div className="flex gap-4 mb-4">
                        <img src={order.productImage} className="w-16 h-16 rounded-2xl bg-gray-50 object-cover" />
                        <div className="flex-1">
                            <h3 className="text-sm font-bold text-gray-800">{order.productName}</h3>
                            {/* 显示选中的规格 */}
                            {order.selectedOptions && Object.keys(order.selectedOptions).length > 0 && (
                                <div className="flex flex-wrap gap-1 mt-2">
                                    {Object.entries(order.selectedOptions).map(([key, value]) => (
                                        <span key={key} className="text-[10px] bg-[#FFF0F5] text-[#FF8FAB] px-2 py-0.5 rounded-lg border border-pink-100">
                                            {key}: {value}
                                        </span>
                                    ))}
                                </div>
                            )}
                            <div className="mt-3 pt-3 border-t border-dashed border-gray-100">
                                <p className="text-xs text-gray-500">👤 {order.customerName}</p>
                                <p className="text-xs text-gray-500 mt-1">
                                    📍 {order.customerAddress ? order.customerAddress : '无需配送'}
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="flex justify-between items-center mt-2">
                        <span className="font-bold text-gray-800 text-sm">
                             {order.price !== undefined ? `合计: ¥${order.price}` : <span className="text-[#FF8FAB] text-xs bg-pink-50 px-2 py-1 rounded">价格待议</span>}
                        </span>
                        {order.status === 'pending' && (
                            <button 
                                onClick={() => handleShip(order.id)}
                                className="bg-[#FF8FAB] text-white text-xs px-5 py-2.5 rounded-xl font-bold shadow-md shadow-pink-200 active:scale-95 transition-transform"
                            >
                                发货
                            </button>
                        )}
                        {order.status === 'shipped' && (
                             <span className="text-xs text-gray-400 bg-gray-50 px-3 py-1 rounded-lg">等待买家收货</span>
                        )}
                    </div>
                </div>
            ))
         )}
       </div>
    </div>
  );
};

const StatusBadge = ({ status }: { status: Order['status'] }) => {
    switch(status) {
        case 'pending':
            return <span className="flex items-center gap-1 text-xs text-orange-400 font-bold bg-orange-50 px-2 py-1 rounded-lg"><Clock size={12}/> 待发货</span>;
        case 'shipped':
            return <span className="flex items-center gap-1 text-xs text-[#FF8FAB] font-bold bg-pink-50 px-2 py-1 rounded-lg"><Truck size={12}/> 已发货</span>;
        case 'completed':
            return <span className="flex items-center gap-1 text-xs text-green-500 font-bold bg-green-50 px-2 py-1 rounded-lg"><CheckCircle size={12}/> 已完成</span>;
        default:
            return null;
    }
};