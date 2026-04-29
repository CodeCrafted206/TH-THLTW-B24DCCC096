import React, { useState } from 'react';
import { Table, Input, Button, Popconfirm, message, Space, Typography } from 'antd';
import { useDispatch, useSelector } from 'umi';
import ProductModal from './components/ProductModal';
import type { Product } from './model';
import type { ColumnsType } from 'antd/es/table';

const { Title } = Typography;
const { Search } = Input;

const TEXT = {
	productName: 'T\u00ean s\u1ea3n ph\u1ea9m',
	price: 'Gi\u00e1',
	quantity: 'S\u1ed1 l\u01b0\u1ee3ng',
	action: 'Thao t\u00e1c',
	deleteConfirm: 'X\u00f3a s\u1ea3n ph\u1ea9m n\u00e0y?',
	delete: 'X\u00f3a',
	cancel: 'H\u1ee7y',
	deleteSuccess: 'X\u00f3a th\u00e0nh c\u00f4ng!',
	title: 'Qu\u1ea3n l\u00fd s\u1ea3n ph\u1ea9m',
	searchPlaceholder: 'T\u00ecm ki\u1ebfm theo t\u00ean s\u1ea3n ph\u1ea9m...',
	addProduct: 'Th\u00eam s\u1ea3n ph\u1ea9m',
};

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
			title: TEXT.productName,
			dataIndex: 'name',
			key: 'name',
		},
		{
			title: TEXT.price,
			dataIndex: 'price',
			key: 'price',
			render: formatVND,
		},
		{
			title: TEXT.quantity,
			dataIndex: 'quantity',
			key: 'quantity',
		},
		{
			title: TEXT.action,
			key: 'action',
			width: 120,
			render: (_: any, record: Product) => (
				<Popconfirm
					title={TEXT.deleteConfirm}
					okText={TEXT.delete}
					cancelText={TEXT.cancel}
					onConfirm={() => {
						deleteProduct(record.id);
						message.success(TEXT.deleteSuccess);
					}}
				>
					<Button danger size='small'>
						{TEXT.delete}
					</Button>
				</Popconfirm>
			),
		},
	];

	return (
		<div style={{ padding: 24, maxWidth: 1200, margin: '0 auto' }}>
			<Title level={2}>{TEXT.title}</Title>

			<Space style={{ marginBottom: 16, width: '100%', justifyContent: 'space-between', flexWrap: 'wrap' }}>
				<Search
					placeholder={TEXT.searchPlaceholder}
					allowClear
					style={{ width: 300 }}
					onSearch={setSearchText}
					onChange={(e) => setSearchText(e.target.value)}
				/>
				<Button type='primary' onClick={() => setIsModalOpen(true)}>
					{TEXT.addProduct}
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
