import React from 'react';
import { Modal, Form, Input, InputNumber } from 'antd';

interface ProductFormData {
	name: string;
	price: number;
	quantity: number;
}

interface ProductModalProps {
	visible: boolean;
	onClose: () => void;
	onOk: (values: ProductFormData) => void;
}

const ProductModal: React.FC<ProductModalProps> = ({ visible, onClose, onOk }) => {
	const [form] = Form.useForm<ProductFormData>();

	const handleOk = () => {
		form
			.validateFields()
			.then((values) => {
				form.resetFields();
				onOk(values);
				onClose();
			})
			.catch((info) => {
				console.log('Validate Failed:', info);
			});
	};

	return (
		<Modal
			title='Thêm Sản Phẩm Mới'
			visible={visible}
			onOk={handleOk}
			onCancel={onClose}
			okText='Thêm'
			cancelText='Hủy'
			width={500}
		>
			<Form form={form} layout='vertical' initialValues={{ price: 0, quantity: 0 }} autoComplete='off'>
				<Form.Item
					name='name'
					label='Tên sản phẩm'
					rules={[
						{
							required: true,
							message: 'Vui lòng nhập tên sản phẩm!',
						},
					]}
				>
					<Input placeholder='Nhập tên sản phẩm' />
				</Form.Item>

				<Form.Item
					name='price'
					label='Giá (VNĐ)'
					rules={[
						{
							required: true,
							message: 'Vui lòng nhập giá!',
						},
						{
							type: 'number',
							min: 1,
							message: 'Giá phải lớn hơn 0!',
						},
					]}
				>
					<InputNumber
						style={{ width: '100%' }}
						placeholder='0'
						min={1}
						step={10000}
						formatter={(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
					/>
				</Form.Item>

				<Form.Item
					name='quantity'
					label='Số lượng'
					rules={[
						{
							required: true,
							message: 'Vui lòng nhập số lượng!',
						},
						{
							type: 'integer',
							min: 1,
							message: 'Số lượng phải lớn hơn 0!',
						},
					]}
				>
					<InputNumber style={{ width: '100%' }} placeholder='0' min={1} precision={0} />
				</Form.Item>
			</Form>
		</Modal>
	);
};

export default ProductModal;
