import { DatePicker, Form, Input, Modal, Select } from 'antd';
import moment from 'moment';
import React, { useEffect } from 'react';
import type { TaskFormValues, TaskItem } from '../types';

type TaskFormModalProps = {
	visible: boolean;
	editingTask: TaskItem | null;
	onCancel: () => void;
	onSubmit: (values: TaskFormValues) => void;
};

const TaskFormModal: React.FC<TaskFormModalProps> = ({ visible, editingTask, onCancel, onSubmit }) => {
	const [form] = Form.useForm<TaskFormValues>();

	useEffect(() => {
		if (editingTask) {
			form.setFieldsValue({
				name: editingTask.name,
				description: editingTask.description,
				deadline: moment(editingTask.deadline, 'YYYY-MM-DD'),
				priority: editingTask.priority,
				status: editingTask.status,
				tags: editingTask.tags,
			});
		} else {
			form.resetFields();
			form.setFieldsValue({
				priority: 'medium',
				status: 'todo',
				tags: [],
			});
		}
	}, [editingTask, form, visible]);

	const handleOk = async () => {
		const values = await form.validateFields();
		onSubmit(values);
		form.resetFields();
	};

	return (
		<Modal
			title={editingTask ? 'Chỉnh sửa task' : 'Thêm task mới'}
			visible={visible}
			onCancel={onCancel}
			onOk={handleOk}
			destroyOnClose
		>
			<Form form={form} layout='vertical'>
				<Form.Item name='name' label='Tên task' rules={[{ required: true, message: 'Vui lòng nhập tên task.' }]}>
					<Input placeholder='Nhập tên task' />
				</Form.Item>

				<Form.Item name='description' label='Mô tả'>
					<Input.TextArea rows={4} placeholder='Nhập mô tả task' />
				</Form.Item>

				<Form.Item name='deadline' label='Deadline' rules={[{ required: true, message: 'Vui lòng chọn deadline.' }]}>
					<DatePicker format='DD/MM/YYYY' style={{ width: '100%' }} />
				</Form.Item>

				<Form.Item
					name='priority'
					label='Mức độ ưu tiên'
					rules={[{ required: true, message: 'Vui lòng chọn mức độ ưu tiên.' }]}
				>
					<Select>
						<Select.Option value='high'>Cao</Select.Option>
						<Select.Option value='medium'>Trung bình</Select.Option>
						<Select.Option value='low'>Thấp</Select.Option>
					</Select>
				</Form.Item>

				<Form.Item name='status' label='Trạng thái' rules={[{ required: true, message: 'Vui lòng chọn trạng thái.' }]}>
					<Select>
						<Select.Option value='todo'>Cần làm</Select.Option>
						<Select.Option value='in_progress'>Đang làm</Select.Option>
						<Select.Option value='done'>Hoàn thành</Select.Option>
					</Select>
				</Form.Item>

				<Form.Item name='tags' label='Tag'>
					<Select mode='tags' placeholder='Nhập tag và nhấn Enter' tokenSeparators={[',']} />
				</Form.Item>
			</Form>
		</Modal>
	);
};

export default TaskFormModal;
