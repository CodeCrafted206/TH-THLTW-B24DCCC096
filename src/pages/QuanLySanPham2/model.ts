// @ts-nocheck
import { Product, Order, Stats, ProductStatus, OrderStatus } from './types';

const getProductStatus = (quantity: number): ProductStatus => {
  if (quantity > 10) return 'Còn hàng';
  if (quantity > 0) return 'Sắp hết';
  return 'Hết hàng';
};

const sampleProducts: Product[] = [
  { id: 1, name: 'Laptop Dell XPS 13', category: 'Laptop', price: 25000000, quantity: 15 },
  { id: 2, name: 'iPhone 15 Pro Max', category: 'Điện thoại', price: 30000000, quantity: 8 },
  { id: 3, name: 'Samsung Galaxy S24', category: 'Điện thoại', price: 22000000, quantity: 20 },
  { id: 4, name: 'iPad Air M2', category: 'Máy tính bảng', price: 18000000, quantity: 5 },
  { id: 5, name: 'MacBook Air M3', category: 'Laptop', price: 28000000, quantity: 12 },
  { id: 6, name: 'AirPods Pro 2', category: 'Phụ kiện', price: 6000000, quantity: 0 },
  { id: 7, name: 'Samsung Galaxy Tab S9', category: 'Máy tính bảng', price: 15000000, quantity: 7 },
  { id: 8, name: 'Logitech MX Master 3', category: 'Phụ kiện', price: 2500000, quantity: 25 },
];

const sampleOrders: Order[] = [
  { 
    id: 'DH001', 
    customerName: 'Nguyễn Văn A', 
    phone: '0912345678', 
    address: '123 Nguyễn Huệ, Q1, TP.HCM', 
    products: [{ productId: 1, productName: 'Laptop Dell XPS 13', quantity: 1, price: 25000000 }], 
    totalAmount: 25000000, 
    status: 'Chờ xử lý', 
    createdAt: '2024-01-15' 
  },
];

const STORAGE_PRODUCTS = 'quanlysp2_products';
const STORAGE_ORDERS = 'quanlysp2_orders';

export default {
  namespace: 'QuanLySanPham2',

  state: {
    products: [],
    orders: [],
    productFilters: { search: '', category: '', priceMin: 0, priceMax: 0, status: '' },
    orderFilters: { search: '', status: '', dateRange: null },
    stats: { totalProducts: 0, totalInventoryValue: 0, totalOrders: 0, revenue: 0, statusCounts: {} as Record<OrderStatus, number> },
  },

  reducers: {
    save(state, { payload }) {
      return { ...state, ...payload };
    },
  },

  effects: {
    *init(_, { put, select }) {
      // Load localStorage or samples
      let products: Product[] = JSON.parse(localStorage.getItem(STORAGE_PRODUCTS) || 'null') || sampleProducts;
      let orders: Order[] = JSON.parse(localStorage.getItem(STORAGE_ORDERS) || 'null') || sampleOrders;
      
      // Sync inventory if orders completed
      // (Logic skip for init, handled in updateOrderStatus)
      
      yield put({
        type: 'save',
        payload: { products, orders },
      });
      yield put({ type: 'computeStats' });
    },

    *saveChanges(_, { put, select }) {
      const { products, orders } = yield select((state: any) => state.QuanLySanPham2);
      localStorage.setItem(STORAGE_PRODUCTS, JSON.stringify(products));
      localStorage.setItem(STORAGE_ORDERS, JSON.stringify(orders));
    },

    *addProduct({ payload }, { put, select }) {
      const products = yield select((state: any) => state.QuanLySanPham2.products);
      const newProduct: Product = {
        id: Date.now(),
        ...payload,
      };
      const updated = [...products, newProduct];
      yield put({ type: 'save', payload: { products: updated } });
      yield put({ type: 'computeStats' });
      yield put({ type: 'saveChanges' });
    },

    *editProduct({ payload: { id, updates } }, { put, select }) {
      const products = yield select((state: any) => state.QuanLySanPham2.products);
      const updated = products.map((p: Product) => p.id === id ? { ...p, ...updates } : p);
      yield put({ type: 'save', payload: { products: updated } });
      yield put({ type: 'computeStats' });
      yield put({ type: 'saveChanges' });
    },

    *deleteProduct({ payload: id }, { put, select }) {
      const products = yield select((state: any) => state.QuanLySanPham2.products);
      const updated = products.filter((p: Product) => p.id !== id);
      yield put({ type: 'save', payload: { products: updated } });
      yield put({ type: 'computeStats' });
      yield put({ type: 'saveChanges' });
    },

    *createOrder({ payload }, { put, select }) {
      const products = yield select((state: any) => state.QuanLySanPham2.products);
      const { customerName, phone, address, orderItems } = payload;
      
      // Validate
      for (let item of orderItems) {
        const prod = products.find((p: Product) => p.id === item.productId);
        if (!prod || item.quantity > prod.quantity) {
          // Error message via put or return
          return;
        }
      }
      
      // Calc total
      const totalAmount = orderItems.reduce((sum, item) => sum + item.quantity * item.price, 0);
      const newOrder: Order = {
        id: `DH${String(Date.now()).slice(-4)}`,
        customerName, phone, address,
        products: orderItems.map(item => ({ ...item, productName: /* lookup */ products.find(p => p.id === item.productId)?.name || '' })),
        totalAmount,
        status: 'Chờ xử lý',
        createdAt: new Date().toISOString().split('T')[0],
      };
      
      const orders = yield select((state: any) => state.QuanLySanPham2.orders);
      yield put({ type: 'save', payload: { orders: [...orders, newOrder] } });
      yield put({ type: 'computeStats' });
      yield put({ type: 'saveChanges' });
    },

    *updateOrderStatus({ payload: { id, status } }, { put, select }) {
      const { orders, products } = yield select((state: any) => state.QuanLySanPham2);
      const order = orders.find((o: Order) => o.id === id);
      if (!order) return;
      
      const oldStatus = order.status;
      const updatedOrders = orders.map((o: Order) => o.id === id ? { ...o, status } : o);
      
      // Inventory sync
      if (status === 'Hoàn thành' && oldStatus !== 'Hoàn thành') {
        // Subtract stock
        const updatedProducts = products.map((p: Product) => {
          const item = order.products.find(ip => ip.productId === p.id);
          if (item) return { ...p, quantity: p.quantity - item.quantity };
          return p;
        });
        yield put({ type: 'save', payload: { products: updatedProducts, orders: updatedOrders } });
      } else if (status === 'Đã hủy' && oldStatus !== 'Đã hủy') {
        // Restore stock
        const updatedProducts = products.map((p: Product) => {
          const item = order.products.find(ip => ip.productId === p.id);
          if (item) return { ...p, quantity: p.quantity + item.quantity };
          return p;
        });
        yield put({ type: 'save', payload: { products: updatedProducts, orders: updatedOrders } });
      } else {
        yield put({ type: 'save', payload: { orders: updatedOrders } });
      }
      
      yield put({ type: 'computeStats' });
      yield put({ type: 'saveChanges' });
    },

    *deleteOrder({ payload: id }, { put, select }) {
      const orders = yield select((state: any) => state.QuanLySanPham2.orders);
      const updated = orders.filter((o: Order) => o.id !== id);
      yield put({ type: 'save', payload: { orders: updated } });
      yield put({ type: 'computeStats' });
      yield put({ type: 'saveChanges' });
    },

    *setProductFilters({ payload }, { put }) {
      yield put({ type: 'save', payload: { productFilters: payload } });
    },

    *setOrderFilters({ payload }, { put }) {
      yield put({ type: 'save', payload: { orderFilters: payload } });
    },

    *computeStats(_, { put, select }) {
      const { products, orders } = yield select((state: any) => state.QuanLySanPham2);
      const totalProducts = products.length;
      const totalInventoryValue = products.reduce((sum, p) => sum + p.price * p.quantity, 0);
      const totalOrders = orders.length;
      const revenue = orders.reduce((sum, o) => o.status === 'Hoàn thành' ? sum + o.totalAmount : sum, 0);
      const statusCounts = orders.reduce((acc, o) => ({ ...acc, [o.status]: (acc[o.status] || 0) + 1 }), {} as Record<OrderStatus, number>);
      
      yield put({
        type: 'save',
        payload: {
          stats: { totalProducts, totalInventoryValue, totalOrders, revenue, statusCounts },
        },
      });
    },
  },
};
