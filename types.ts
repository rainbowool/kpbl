export interface ProductOption {
  id: string;
  name: string; // 例如 "甜度"
  values: string[]; // 例如 ["全糖", "半糖", "无糖"]
}

export interface Product {
  id: string;
  name: string;
  price?: number; // 修改：价格可选 (undefined 表示面议)
  description: string;
  image: string;
  options?: ProductOption[];
  createdAt: number;
}

export interface Order {
  id: string;
  productId: string;
  productName: string;
  productImage: string;
  price?: number; // 修改：价格可选
  customerName: string;
  customerAddress?: string; // 修改：地址可选
  selectedOptions?: Record<string, string>;
  status: 'pending' | 'shipped' | 'completed';
  createdAt: number;
}

export enum ViewMode {
  SELLER_HOME = 'SELLER_HOME',
  SELLER_ADD_PRODUCT = 'SELLER_ADD_PRODUCT',
  SELLER_ORDERS = 'SELLER_ORDERS',
  BUYER_STORE = 'BUYER_STORE', // 模拟分享出去后的页面
  BUYER_ORDER_SUCCESS = 'BUYER_ORDER_SUCCESS'
}