import {
	Button,
	Card,
	DatePicker,
	Drawer,
	Form,
	Input,
	InputNumber,
	Popconfirm,
	Progress,
	Segmented,
	Space,
	Tag,
} from 'antd';
import moment from 'moment';
import React, { useMemo, useState } from 'react';
import type { GoalFormValues, GoalItem, GoalStatus, GoalType } from '../types';
import { getGoalProgress, getStatusColor } from '../utils';

interface GoalsTabProps {
	goals: GoalItem[];
	onAddGoal: (values: GoalFormValues) => void;
	onDeleteGoal: (id: string) => void;
	onUpdateGoalCurrentValue: (id: string, value: number) => void;
}

const goalTypes: GoalType[] = ['Giảm cân', 'Tăng cơ', 'Cải thiện sức bền', 'Khác'];
const goalStatuses: GoalStatus[] = ['Đang thực hiện', 'Đã đạt', 'Đã hủy'];

const GoalsTab: React.FC<GoalsTabProps> = ({ goals, onAddGoal, onDeleteGoal, onUpdateGoalCurrentValue }) => {
	const [statusFilter, setStatusFilter] = useState<string>('Tất cả');
	const [visible, setVisible] = useState(false);
	const [form] = Form.useForm();

	const filteredGoals = useMemo(() => {
		if (statusFilter === 'Tất cả') {
			return goals;
		}
		return goals.filter((item) => item.status === statusFilter);
	}, [goals, statusFilter]);

	const handleSubmit = async () => {
		const values = await form.validateFields();
		onAddGoal(values);
		setVisible(false);
		form.resetFields();
	};

	return (
		<div>
			<div className='th08-card-row'>
				<Segmented
					value={statusFilter}
					onChange={(value) => setStatusFilter(String(value))}
					options={['Tất cả', 'Đang thực hiện', 'Đã đạt', 'Đã hủy']}
				/>
				<Button type='primary' onClick={() => setVisible(true)}>
					Thêm mục tiêu mới
				</Button>
			</div>

			<div className='th08-goal-grid'>
				{filteredGoals.map((item) => (
					<Card key={item.id} title={item.name} extra={<Tag color={getStatusColor(item.status)}>{item.status}</Tag>}>
						<Space direction='vertical' style={{ width: '100%' }} size={12}>
							<div>Loại: {item.type}</div>
							<div>
								Giá trị mục tiêu: {item.targetValue} {item.unit}
							</div>
							<div>
								Giá trị hiện tại:{' '}
								<InputNumber
									className='th08-inline-input'
									value={item.currentValue}
									min={0}
									onChange={(value) => onUpdateGoalCurrentValue(item.id, Number(value || 0))}
								/>{' '}
								{item.unit}
							</div>
							<div>
								<Progress percent={getGoalProgress(item)} />
							</div>
							<div>Deadline: {moment(item.deadline).format('DD/MM/YYYY')}</div>
							<Popconfirm title='Bạn có chắc muốn xóa mục tiêu này không?' onConfirm={() => onDeleteGoal(item.id)}>
								<Button danger>Xóa mục tiêu</Button>
							</Popconfirm>
						</Space>
					</Card>
				))}
			</div>

			<Drawer
				title='Thêm mục tiêu mới'
				visible={visible}
				onClose={() => {
					setVisible(false);
					form.resetFields();
				}}
				width={420}
			>
				<Form form={form} layout='vertical'>
					<Form.Item
						name='name'
						label='Tên mục tiêu'
						rules={[{ required: true, message: 'Vui lòng nhập tên mục tiêu' }]}
					>
						<Input />
					</Form.Item>
					<Form.Item name='type' label='Loại' rules={[{ required: true, message: 'Vui lòng chọn loại mục tiêu' }]}>
						<Segmented block options={goalTypes} />
					</Form.Item>
					<Form.Item
						name='targetValue'
						label='Giá trị mục tiêu'
						rules={[{ required: true, message: 'Vui lòng nhập giá trị mục tiêu' }]}
					>
						<InputNumber min={1} style={{ width: '100%' }} />
					</Form.Item>
					<Form.Item
						name='currentValue'
						label='Giá trị hiện tại'
						rules={[{ required: true, message: 'Vui lòng nhập giá trị hiện tại' }]}
					>
						<InputNumber min={0} style={{ width: '100%' }} />
					</Form.Item>
					<Form.Item name='unit' label='Đơn vị' rules={[{ required: true, message: 'Vui lòng nhập đơn vị' }]}>
						<Input placeholder='Ví dụ: kg, buổi, cm' />
					</Form.Item>
					<Form.Item name='deadline' label='Deadline' rules={[{ required: true, message: 'Vui lòng chọn deadline' }]}>
						<DatePicker style={{ width: '100%' }} format='DD/MM/YYYY' />
					</Form.Item>
					<Form.Item name='status' label='Trạng thái' rules={[{ required: true, message: 'Vui lòng chọn trạng thái' }]}>
						<Segmented block options={goalStatuses} />
					</Form.Item>
					<Button type='primary' onClick={handleSubmit}>
						Lưu mục tiêu
					</Button>
				</Form>
			</Drawer>
		</div>
	);
};

export default GoalsTab;
