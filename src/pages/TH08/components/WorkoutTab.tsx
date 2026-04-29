import { Button, DatePicker, Form, Input, InputNumber, Modal, Popconfirm, Select, Space, Table, Tag } from 'antd';
import moment from 'moment';
import React, { useMemo, useState } from 'react';
import type { WorkoutFormValues, WorkoutSession, WorkoutType } from '../types';

const { RangePicker } = DatePicker;

interface WorkoutTabProps {
	workouts: WorkoutSession[];
	onAddWorkout: (values: WorkoutFormValues) => void;
	onUpdateWorkout: (id: string, values: WorkoutFormValues) => void;
	onDeleteWorkout: (id: string) => void;
}

const workoutTypeOptions: WorkoutType[] = ['Cardio', 'Strength', 'Yoga', 'HIIT', 'Other'];

const WorkoutTab: React.FC<WorkoutTabProps> = ({ workouts, onAddWorkout, onUpdateWorkout, onDeleteWorkout }) => {
	const [searchText, setSearchText] = useState('');
	const [filterType, setFilterType] = useState<string>('all');
	const [dateRange, setDateRange] = useState<any[]>([]);
	const [visible, setVisible] = useState(false);
	const [editingWorkout, setEditingWorkout] = useState<WorkoutSession | null>(null);
	const [form] = Form.useForm();

	const filteredWorkouts = useMemo(() => {
		let list = [...workouts];

		if (searchText.trim() !== '') {
			list = list.filter((item) => item.type.toLowerCase().includes(searchText.trim().toLowerCase()));
		}

		if (filterType !== 'all') {
			list = list.filter((item) => item.type === filterType);
		}

		if (dateRange.length === 2) {
			list = list.filter((item) => {
				const currentDate = moment(item.date);
				return currentDate.isBetween(dateRange[0], dateRange[1], 'day', '[]');
			});
		}

		list.sort((a, b) => moment(b.date).valueOf() - moment(a.date).valueOf());
		return list;
	}, [workouts, searchText, filterType, dateRange]);

	const openAddModal = () => {
		setEditingWorkout(null);
		form.resetFields();
		setVisible(true);
	};

	const openEditModal = (record: WorkoutSession) => {
		setEditingWorkout(record);
		form.setFieldsValue({
			date: moment(record.date),
			type: record.type,
			duration: record.duration,
			calories: record.calories,
			note: record.note,
			status: record.status,
		});
		setVisible(true);
	};

	const handleSubmit = async () => {
		const values = await form.validateFields();

		if (editingWorkout) {
			onUpdateWorkout(editingWorkout.id, values);
		} else {
			onAddWorkout(values);
		}

		setVisible(false);
		form.resetFields();
		setEditingWorkout(null);
	};

	return (
		<div>
			<div className='th08-toolbar'>
				<Input placeholder='Tìm theo tên bài tập' value={searchText} onChange={(e) => setSearchText(e.target.value)} />
				<Select value={filterType} onChange={setFilterType}>
					<Select.Option value='all'>Tất cả loại bài tập</Select.Option>
					{workoutTypeOptions.map((item) => (
						<Select.Option key={item} value={item}>
							{item}
						</Select.Option>
					))}
				</Select>
				<RangePicker value={dateRange as any} onChange={(values) => setDateRange(values || [])} />
				<Button type='primary' onClick={openAddModal}>
					Thêm buổi tập mới
				</Button>
			</div>

			<Table rowKey='id' dataSource={filteredWorkouts} pagination={{ pageSize: 5 }}>
				<Table.Column title='Ngày' dataIndex='date' render={(value: string) => moment(value).format('DD/MM/YYYY')} />
				<Table.Column title='Loại bài tập' dataIndex='type' />
				<Table.Column title='Thời lượng (phút)' dataIndex='duration' />
				<Table.Column title='Calo đốt' dataIndex='calories' />
				<Table.Column title='Ghi chú' dataIndex='note' />
				<Table.Column
					title='Trạng thái'
					dataIndex='status'
					render={(value: string) => <Tag color={value === 'Hoàn thành' ? 'green' : 'red'}>{value}</Tag>}
				/>
				<Table.Column<WorkoutSession>
					title='Thao tác'
					render={(_, record) => (
						<Space>
							<Button type='link' onClick={() => openEditModal(record)}>
								Sửa
							</Button>
							<Popconfirm title='Bạn có chắc muốn xóa buổi tập này không?' onConfirm={() => onDeleteWorkout(record.id)}>
								<Button danger type='link'>
									Xóa
								</Button>
							</Popconfirm>
						</Space>
					)}
				/>
			</Table>

			<Modal
				visible={visible}
				title={editingWorkout ? 'Sửa buổi tập' : 'Thêm buổi tập mới'}
				onCancel={() => {
					setVisible(false);
					setEditingWorkout(null);
					form.resetFields();
				}}
				onOk={handleSubmit}
				destroyOnClose
			>
				<Form form={form} layout='vertical'>
					<Form.Item name='date' label='Ngày tập' rules={[{ required: true, message: 'Vui lòng chọn ngày tập' }]}>
						<DatePicker style={{ width: '100%' }} format='DD/MM/YYYY' />
					</Form.Item>
					<Form.Item
						name='type'
						label='Loại bài tập'
						rules={[{ required: true, message: 'Vui lòng chọn loại bài tập' }]}
					>
						<Select>
							{workoutTypeOptions.map((item) => (
								<Select.Option key={item} value={item}>
									{item}
								</Select.Option>
							))}
						</Select>
					</Form.Item>
					<Form.Item
						name='duration'
						label='Thời lượng'
						rules={[{ required: true, message: 'Vui lòng nhập thời lượng' }]}
					>
						<InputNumber min={1} style={{ width: '100%' }} />
					</Form.Item>
					<Form.Item name='calories' label='Calo' rules={[{ required: true, message: 'Vui lòng nhập calo' }]}>
						<InputNumber min={1} style={{ width: '100%' }} />
					</Form.Item>
					<Form.Item name='note' label='Ghi chú'>
						<Input.TextArea rows={3} />
					</Form.Item>
					<Form.Item name='status' label='Trạng thái' rules={[{ required: true, message: 'Vui lòng chọn trạng thái' }]}>
						<Select>
							<Select.Option value='Hoàn thành'>Hoàn thành</Select.Option>
							<Select.Option value='Bỏ lỡ'>Bỏ lỡ</Select.Option>
						</Select>
					</Form.Item>
				</Form>
			</Modal>
		</div>
	);
};

export default WorkoutTab;
