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

const TEXT = {
	title: 'Th\u00eam s\u1ea3n ph\u1ea9m m\u1edbi',
	add: 'Th\u00eam',
	cancel: 'H\u1ee7y',
	productName: 'T\u00ean s\u1ea3n ph\u1ea9m',
	productNameRequired: 'Vui l\u00f2ng nh\u1eadp t\u00ean s\u1ea3n ph\u1ea9m!',
	productNamePlaceholder: 'Nh\u1eadp t\u00ean s\u1ea3n ph\u1ea9m',
	price: 'Gi\u00e1 (VN\u0110)',
	priceRequired: 'Vui l\u00f2ng nh\u1eadp gi\u00e1!',
	priceMin: 'Gi\u00e1 ph\u1ea3i l\u1edbn h\u01a1n 0!',
	quantity: 'S\u1ed1 l\u01b0\u1ee3ng',
	quantityRequired: 'Vui l\u00f2ng nh\u1eadp s\u1ed1 l\u01b0\u1ee3ng!',
	quantityMin: 'S\u1ed1 l\u01b0\u1ee3ng ph\u1ea3i l\u1edbn h\u01a1n 0!',
};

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
			title={TEXT.title}
			visible={visible}
			onOk={handleOk}
			onCancel={onClose}
			okText={TEXT.add}
			cancelText={TEXT.cancel}
			width={500}
		>
			<Form form={form} layout='vertical' initialValues={{ price: 0, quantity: 0 }} autoComplete='off'>
				<Form.Item
					name='name'
					label={TEXT.productName}
					rules={[
						{
							required: true,
							message: TEXT.productNameRequired,
						},
					]}
				>
					<Input placeholder={TEXT.productNamePlaceholder} />
				</Form.Item>

				<Form.Item
					name='price'
					label={TEXT.price}
					rules={[
						{
							required: true,
							message: TEXT.priceRequired,
						},
						{
							type: 'number',
							min: 1,
							message: TEXT.priceMin,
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
					label={TEXT.quantity}
					rules={[
						{
							required: true,
							message: TEXT.quantityRequired,
						},
						{
							type: 'integer',
							min: 1,
							message: TEXT.quantityMin,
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
