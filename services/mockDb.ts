import { Product, Order } from '../types';

const PRODUCTS_KEY = 'weidiantong_products';
const ORDERS_KEY = 'weidiantong_orders';
const SHOP_NAME_KEY = 'weidiantong_shop_name'; // 新增：店铺名称 key

// 初始化一些演示数据
const DEMO_PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: '招牌珍珠奶茶',
    price: 18.00,
    description: 'Q弹珍珠搭配香浓丝滑奶茶，经典必点！🧋',
    image: 'https://images.unsplash.com/photo-1541696222880-928ecf7743d8?auto=format&fit=crop&w=300&q=80',
    options: [
      {
        id: 'opt1',
        name: '温度',
        values: ['标准冰', '少冰', '去冰', '热饮']
      },
      {
        id: 'opt2',
        name: '甜度',
        values: ['标准糖', '半糖', '微糖', '无糖']
      },
      {
        id: 'opt3',
        name: '加料',
        values: ['无', '珍珠', '椰果', '布丁']
      }
    ],
    createdAt: Date.now()
  },
  {
    id: 'p2',
    name: '云南高山咖啡豆',
    price: 88.00,
    description: '来自海拔2000米的高山，风味独特，回甘悠长。☕️⛰️',
    image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&w=300&q=80',
    options: [], // 无规格商品
    createdAt: Date.now() - 10000
  }
];

export const getProducts = (): Product[] => {
  const stored = localStorage.getItem(PRODUCTS_KEY);
  if (!stored) {
    localStorage.setItem(PRODUCTS_KEY, JSON.stringify(DEMO_PRODUCTS));
    return DEMO_PRODUCTS;
  }
  return JSON.parse(stored);
};

export const saveProduct = (product: Product) => {
  const products = getProducts();
  const newProducts = [product, ...products];
  localStorage.setItem(PRODUCTS_KEY, JSON.stringify(newProducts));
};

export const getOrders = (): Order[] => {
  const stored = localStorage.getItem(ORDERS_KEY);
  return stored ? JSON.parse(stored) : [];
};

export const createOrder = (order: Order) => {
  const orders = getOrders();
  const newOrders = [order, ...orders];
  localStorage.setItem(ORDERS_KEY, JSON.stringify(newOrders));
};

export const updateOrderStatus = (orderId: string, status: Order['status']) => {
  const orders = getOrders();
  const newOrders = orders.map(o => o.id === orderId ? { ...o, status } : o);
  localStorage.setItem(ORDERS_KEY, JSON.stringify(newOrders));
};

// 新增：获取店铺名称
export const getShopName = (): string => {
  return localStorage.getItem(SHOP_NAME_KEY) || '桃桃の杂货铺';
};

// 新增：保存店铺名称
export const saveShopName = (name: string) => {
  localStorage.setItem(SHOP_NAME_KEY, name);
};