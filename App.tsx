import React, { useState } from 'react';
import { ViewMode } from './types';
import { NavBar } from './components/NavBar';
import { SellerDashboard } from './components/SellerDashboard';
import { AddProduct } from './components/AddProduct';
import { OrderList } from './components/OrderList';
import { BuyerPage } from './components/BuyerPage';

export default function App() {
  const [currentMode, setCurrentMode] = useState<ViewMode>(ViewMode.SELLER_HOME);

  // 渲染当前视图
  const renderView = () => {
    switch (currentMode) {
      case ViewMode.SELLER_HOME:
        return <SellerDashboard onSwitchToBuyer={() => setCurrentMode(ViewMode.BUYER_STORE)} />;
      case ViewMode.SELLER_ADD_PRODUCT:
        return (
          <AddProduct 
            onBack={() => setCurrentMode(ViewMode.SELLER_HOME)}
            onSuccess={() => setCurrentMode(ViewMode.SELLER_HOME)} 
          />
        );
      case ViewMode.SELLER_ORDERS:
        return <OrderList />;
      case ViewMode.BUYER_STORE:
        return <BuyerPage onExit={() => setCurrentMode(ViewMode.SELLER_HOME)} />;
      default:
        return <SellerDashboard onSwitchToBuyer={() => setCurrentMode(ViewMode.BUYER_STORE)} />;
    }
  };

  const isBuyer = currentMode === ViewMode.BUYER_STORE || currentMode === ViewMode.BUYER_ORDER_SUCCESS;

  return (
    <div className="max-w-md mx-auto bg-[#FFF0F5] min-h-screen shadow-2xl shadow-pink-100 overflow-hidden relative font-sans">
      {/* 状态栏模拟 (仅为视觉效果) */}
      <div className={`h-6 w-full ${isBuyer ? 'bg-white/80 backdrop-blur-md' : 'bg-[#FFC2D1]'}`} />
      
      {renderView()}

      <NavBar 
        currentMode={currentMode} 
        onChangeMode={setCurrentMode} 
        isBuyerMode={isBuyer} 
      />
    </div>
  );
}