import React, { useEffect } from 'react';
import { Form, Input, InputNumber, Modal, Select } from 'antd';
import type { PersonInCharge, RoomFormValues, RoomItem, RoomType } from '../types';

const { Option } = Select;

interface RoomFormModalProps {
	visible: boolean;
	room?: RoomItem | null;
	rooms: RoomItem[];
	managers: PersonInCharge[];
	roomTypes: RoomType[];
	onCancel: () => void;
	onSubmit: (values: RoomFormValues) => void;
}

const RoomFormModal: React.FC<RoomFormModalProps> = ({
	visible,
	room,
	rooms,
	managers,
	roomTypes,
	onCancel,
	onSubmit,
}) => {
	const [form] = Form.useForm();

	useEffect(() => {
		if (visible) {
			if (room) {
				form.setFieldsValue({
					code: room.code,
					name: room.name,
					capacity: room.capacity,
					type: room.type,
					managerId: room.managerId,
				});
			} else {
				form.resetFields();
			}
		}
	}, [form, room, visible]);

	const checkDuplicateCode = (_: unknown, value: string) => {
		if (!value) {
			return Promise.resolve();
		}

		const normalizedValue = value.trim().toLowerCase();
		const foundRoom = rooms.find((item) => {
			if (room && item.id === room.id) {
				return false;
			}
			return item.code.trim().toLowerCase() === normalizedValue;
		});

		if (foundRoom) {
			return Promise.reject(new Error('Mã phòng đã tồn tại'));
		}

		return Promise.resolve();
	};

	const checkDuplicateName = (_: unknown, value: string) => {
		if (!value) {
			return Promise.resolve();
		}

		const normalizedValue = value.trim().toLowerCase();
		const foundRoom = rooms.find((item) => {
			if (room && item.id === room.id) {
				return false;
			}
			return item.name.trim().toLowerCase() === normalizedValue;
		});

		if (foundRoom) {
			return Promise.reject(new Error('Tên phòng đã tồn tại'));
		}

		return Promise.resolve();
	};

	const handleOk = async () => {
		try {
			const values = await form.validateFields();
			onSubmit({
				code: values.code.trim(),
				name: values.name.trim(),
				capacity: values.capacity,
				type: values.type,
				managerId: values.managerId,
			});
			form.resetFields();
		} catch (error) {
			// Form của Ant Design sẽ tự hiển thị lỗi.
		}
	};

	return (
		<Modal
			destroyOnClose
			visible={visible}
			title={room ? 'Chỉnh sửa phòng học' : 'Thêm phòng học'}
			okText={room ? 'Cập nhật' : 'Thêm mới'}
			cancelText='Hủy'
			onCancel={onCancel}
			onOk={handleOk}
		>
			<Form form={form} layout='vertical'>
				<Form.Item
					label='Mã phòng'
					name='code'
					rules={[
						{ required: true, message: 'Vui lòng nhập mã phòng' },
						{ max: 10, message: 'Mã phòng tối đa 10 ký tự' },
						{ validator: checkDuplicateCode },
					]}
				>
					<Input placeholder='Ví dụ: A101' />
				</Form.Item>

				<Form.Item
					label='Tên phòng'
					name='name'
					rules={[
						{ required: true, message: 'Vui lòng nhập tên phòng' },
						{ max: 50, message: 'Tên phòng tối đa 50 ký tự' },
						{ validator: checkDuplicateName },
					]}
				>
					<Input placeholder='Ví dụ: Phòng A101' />
				</Form.Item>

				<Form.Item
					label='Người phụ trách'
					name='managerId'
					rules={[{ required: true, message: 'Vui lòng chọn người phụ trách' }]}
				>
					<Select placeholder='Chọn người phụ trách'>
						{managers.map((item) => (
							<Option key={item.id} value={item.id}>
								{item.name}
							</Option>
						))}
					</Select>
				</Form.Item>

				<Form.Item
					label='Số chỗ ngồi'
					name='capacity'
					rules={[
						{ required: true, message: 'Vui lòng nhập số chỗ ngồi' },
						{
							validator: (_: unknown, value: number) => {
								if (value === undefined || value === null) {
									return Promise.resolve();
								}

								if (value < 10 || value > 200) {
									return Promise.reject(new Error('Số chỗ ngồi phải từ 10 đến 200'));
								}

								return Promise.resolve();
							},
						},
					]}
				>
					<InputNumber placeholder='Nhập số chỗ ngồi' style={{ width: '100%' }} />
				</Form.Item>

				<Form.Item label='Loại phòng' name='type' rules={[{ required: true, message: 'Vui lòng chọn loại phòng' }]}>
					<Select placeholder='Chọn loại phòng'>
						{roomTypes.map((item) => (
							<Option key={item} value={item}>
								{item}
							</Option>
						))}
					</Select>
				</Form.Item>
			</Form>
		</Modal>
	);
};

export default RoomFormModal;
