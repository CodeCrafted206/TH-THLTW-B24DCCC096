import React, { useState } from 'react';
import { Table, Input, Button, Popconfirm, message, Space, Typography } from 'antd';
import { useDispatch, useSelector } from 'umi';
import ProductModal from './components/ProductModal';
import type { Product } from './model';
import type { ColumnsType } from 'antd/es/table';

const { Title } = Typography;
const { Search } = Input;

const QuanLySanPham: React.FC = () => {
	const dispatch = useDispatch();
	const quanLySanPham = useSelector((state: any) => state.QuanLySanPham);

	const filteredProducts = quanLySanPham.searchText
		? quanLySanPham.products.filter((p: Product) =>
				p.name.toLowerCase().includes(quanLySanPham.searchText.toLowerCase()),
		  )
		: quanLySanPham.products;

	const [isModalOpen, setIsModalOpen] = useState(false);

	const addProduct = (values: { name: string; price: number; quantity: number }) => {
		dispatch({
			type: 'QuanLySanPham/addProduct',
			payload: values,
		});
	};

	const deleteProduct = (id: number) => {
		dispatch({
			type: 'QuanLySanPham/deleteProduct',
			payload: id,
		});
	};

	const setSearchText = (text: string) => {
		dispatch({
			type: 'QuanLySanPham/setSearchText',
			payload: text,
		});
	};

	// Format giá VND
	const formatVND = (price: number) => {
		return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
	};

	const columns: ColumnsType<Product> = [
		{
			title: 'STT',
			key: 'index',
			width: 80,
			render: (_: any, __: any, index: number) => index + 1,
		},
		{
			title: 'Tên sản phẩm',
			dataIndex: 'name',
			key: 'name',
		},
		{
			title: 'Giá',
			dataIndex: 'price',
			key: 'price',
			render: formatVND,
		},
		{
			title: 'Số lượng',
			dataIndex: 'quantity',
			key: 'quantity',
		},
		{
			title: 'Thao tác',
			key: 'action',
			width: 120,
			render: (_: any, record: Product) => (
				<Popconfirm
					title='Xóa sản phẩm này?'
					okText='Xóa'
					cancelText='Hủy'
					onConfirm={() => {
						deleteProduct(record.id);
						message.success('Xóa thành công!');
					}}
				>
					<Button danger size='small'>
						Xóa
					</Button>
				</Popconfirm>
			),
		},
	];

	return (
		<div style={{ padding: 24, maxWidth: 1200, margin: '0 auto' }}>
			<Title level={2}>Quản lý Sản phẩm</Title>

			<Space style={{ marginBottom: 16, width: '100%', justifyContent: 'space-between', flexWrap: 'wrap' }}>
				<Search
					placeholder='Tìm kiếm theo tên sản phẩm...'
					allowClear
					style={{ width: 300 }}
					onSearch={setSearchText}
					onChange={(e) => setSearchText(e.target.value)}
				/>
				<Button type='primary' onClick={() => setIsModalOpen(true)}>
					Thêm sản phẩm
				</Button>
			</Space>

			<Table
				columns={columns}
				dataSource={filteredProducts}
				rowKey='id'
				pagination={{ pageSize: 10 }}
				scroll={{ x: 800 }}
			/>

			<ProductModal visible={isModalOpen} onClose={() => setIsModalOpen(false)} onOk={addProduct} />
		</div>
	);
};

export default QuanLySanPham;
