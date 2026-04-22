// @ts-nocheck
export interface Product {
	id: number;
	name: string;
	price: number;
	quantity: number;
}

export default {
	namespace: 'QuanLySanPhamBackup',

	state: {
		products: [
			{ id: 1, name: 'Laptop Dell XPS 13', price: 25000000, quantity: 10 },
			{ id: 2, name: 'iPhone 15 Pro Max', price: 30000000, quantity: 15 },
			{ id: 3, name: 'Samsung Galaxy S24', price: 22000000, quantity: 20 },
			{ id: 4, name: 'iPad Air M2', price: 18000000, quantity: 12 },
			{ id: 5, name: 'MacBook Air M3', price: 28000000, quantity: 8 },
		],
		searchText: '',
	},

	reducers: {
		save(state, { payload }) {
			return { ...state, ...payload };
		},
	},

	effects: {
		*addProduct({ payload }, { put, select }) {
			const products = yield select(({ QuanLySanPhamBackup }) => QuanLySanPhamBackup.products);
			const newProduct = {
				id: Date.now(),
				...payload,
			};
			yield put({
				type: 'save',
				payload: {
					products: [...products, newProduct],
				},
			});
		},

		*deleteProduct({ payload }, { put, select }) {
			const products = yield select(({ QuanLySanPhamBackup }) => QuanLySanPhamBackup.products);
			yield put({
				type: 'save',
				payload: {
					products: products.filter((p) => p.id !== payload),
				},
			});
		},

		*setSearchText({ payload }, { put }) {
			yield put({
				type: 'save',
				payload: { searchText: payload },
			});
		},
	},
};
