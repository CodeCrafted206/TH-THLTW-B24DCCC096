import { Button, DatePicker, Form, InputNumber, Modal, Popconfirm, Space, Table, Tag } from 'antd';
import moment from 'moment';
import React, { useState } from 'react';
import type { HealthFormValues, HealthMetric } from '../types';
import { calculateBMI, getBmiInfo } from '../utils';

interface HealthTabProps {
	healthMetrics: HealthMetric[];
	onAddHealthMetric: (values: HealthFormValues) => void;
	onUpdateHealthMetric: (id: string, values: HealthFormValues) => void;
	onDeleteHealthMetric: (id: string) => void;
}

const HealthTab: React.FC<HealthTabProps> = ({
	healthMetrics,
	onAddHealthMetric,
	onUpdateHealthMetric,
	onDeleteHealthMetric,
}) => {
	const [visible, setVisible] = useState(false);
	const [editingMetric, setEditingMetric] = useState<HealthMetric | null>(null);
	const [form] = Form.useForm();

	const sortedMetrics = [...healthMetrics].sort((a, b) => moment(b.date).valueOf() - moment(a.date).valueOf());

	const openAddModal = () => {
		setEditingMetric(null);
		form.resetFields();
		setVisible(true);
	};

	const openEditModal = (record: HealthMetric) => {
		setEditingMetric(record);
		form.setFieldsValue({
			date: moment(record.date),
			weight: record.weight,
			height: record.height,
			restingHeartRate: record.restingHeartRate,
			sleepHours: record.sleepHours,
		});
		setVisible(true);
	};

	const handleSubmit = async () => {
		const values = await form.validateFields();

		if (editingMetric) {
			onUpdateHealthMetric(editingMetric.id, values);
		} else {
			onAddHealthMetric(values);
		}

		setVisible(false);
		setEditingMetric(null);
		form.resetFields();
	};

	return (
		<div>
			<div className='th08-toolbar'>
				<Button type='primary' onClick={openAddModal}>
					Thêm chỉ số sức khỏe
				</Button>
			</div>

			<Table rowKey='id' dataSource={sortedMetrics} pagination={{ pageSize: 5 }}>
				<Table.Column title='Ngày' dataIndex='date' render={(value: string) => moment(value).format('DD/MM/YYYY')} />
				<Table.Column title='Cân nặng (kg)' dataIndex='weight' />
				<Table.Column title='Chiều cao (cm)' dataIndex='height' />
				<Table.Column<HealthMetric>
					title='BMI'
					render={(_, record) => {
						const bmi = calculateBMI(record.weight, record.height);
						const bmiInfo = getBmiInfo(bmi);
						return (
							<Space>
								<span>{bmi.toFixed(1)}</span>
								<Tag color={bmiInfo.color}>{bmiInfo.label}</Tag>
							</Space>
						);
					}}
				/>
				<Table.Column title='Nhịp tim lúc nghỉ (bpm)' dataIndex='restingHeartRate' />
				<Table.Column title='Giờ ngủ' dataIndex='sleepHours' />
				<Table.Column<HealthMetric>
					title='Thao tác'
					render={(_, record) => (
						<Space>
							<Button type='link' onClick={() => openEditModal(record)}>
								Sửa
							</Button>
							<Popconfirm
								title='Bạn có chắc muốn xóa chỉ số này không?'
								onConfirm={() => onDeleteHealthMetric(record.id)}
							>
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
				title={editingMetric ? 'Sửa chỉ số sức khỏe' : 'Thêm chỉ số sức khỏe'}
				onCancel={() => {
					setVisible(false);
					setEditingMetric(null);
					form.resetFields();
				}}
				onOk={handleSubmit}
				destroyOnClose
			>
				<Form form={form} layout='vertical'>
					<Form.Item name='date' label='Ngày' rules={[{ required: true, message: 'Vui lòng chọn ngày' }]}>
						<DatePicker style={{ width: '100%' }} format='DD/MM/YYYY' />
					</Form.Item>
					<Form.Item
						name='weight'
						label='Cân nặng (kg)'
						rules={[{ required: true, message: 'Vui lòng nhập cân nặng' }]}
					>
						<InputNumber min={1} style={{ width: '100%' }} />
					</Form.Item>
					<Form.Item
						name='height'
						label='Chiều cao (cm)'
						rules={[{ required: true, message: 'Vui lòng nhập chiều cao' }]}
					>
						<InputNumber min={1} style={{ width: '100%' }} />
					</Form.Item>
					<Form.Item
						name='restingHeartRate'
						label='Nhịp tim lúc nghỉ (bpm)'
						rules={[{ required: true, message: 'Vui lòng nhập nhịp tim' }]}
					>
						<InputNumber min={1} style={{ width: '100%' }} />
					</Form.Item>
					<Form.Item name='sleepHours' label='Giờ ngủ' rules={[{ required: true, message: 'Vui lòng nhập giờ ngủ' }]}>
						<InputNumber min={0} step={0.1} style={{ width: '100%' }} />
					</Form.Item>
				</Form>
			</Modal>
		</div>
	);
};

export default HealthTab;
