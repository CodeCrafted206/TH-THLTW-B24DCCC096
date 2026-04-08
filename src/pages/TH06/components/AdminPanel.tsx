import React, { useState } from 'react';
import {
	Button,
	Card,
	Col,
	Form,
	Image,
	Input,
	InputNumber,
	Modal,
	Popconfirm,
	Rate,
	Row,
	Select,
	Space,
	Statistic,
	Table,
	Tabs,
	Tag,
	Typography,
	Upload,
} from 'antd';
import type { UploadFile } from 'antd/es/upload/interface';
import Chart from 'react-apexcharts';
import type { ApexOptions } from 'apexcharts';
import type { DestinationItem, DestinationType, MonthlyPlanStat } from '../types';

const { Title } = Typography;

interface AdminPanelProps {
	destinations: DestinationItem[];
	monthlyStats: MonthlyPlanStat[];
	createdPlanCount: number;
	onAddDestination: (values: Omit<DestinationItem, 'id'>) => void;
	onUpdateDestination: (id: string, values: Omit<DestinationItem, 'id'>) => void;
	onDeleteDestination: (id: string) => void;
}

const AdminPanel: React.FC<AdminPanelProps> = ({
	destinations,
	monthlyStats,
	createdPlanCount,
	onAddDestination,
	onUpdateDestination,
	onDeleteDestination,
}) => {
	const [open, setOpen] = useState(false);
	const [editingItem, setEditingItem] = useState<DestinationItem | null>(null);
	const [imageUrl, setImageUrl] = useState('');
	const [form] = Form.useForm();

	const totalRevenue = monthlyStats.reduce((sum, item) => sum + item.revenue, 0);
	const totalFood = destinations.reduce((sum, item) => sum + item.foodCost, 0);
	const totalStay = destinations.reduce((sum, item) => sum + item.stayCost, 0);
	const totalTransport = destinations.reduce((sum, item) => sum + item.transportCost, 0);

	let topDestination: DestinationItem | null = null;
	if (destinations.length > 0) {
		topDestination = destinations[0];
		for (let i = 1; i < destinations.length; i += 1) {
			if (destinations[i].popularity > topDestination.popularity) {
				topDestination = destinations[i];
			}
		}
	}

	const chartOptions: ApexOptions = {
		chart: {
			toolbar: {
				show: false,
			},
		},
		xaxis: {
			categories: monthlyStats.map((item) => item.month),
		},
	};

	const openAddModal = () => {
		setEditingItem(null);
		setImageUrl('');
		form.resetFields();
		setOpen(true);
	};

	const openEditModal = (record: DestinationItem) => {
		setEditingItem(record);
		setImageUrl(record.image);
		form.setFieldsValue(record);
		setOpen(true);
	};

	const handleFinish = (values: Omit<DestinationItem, 'id'>) => {
		const finalValues = {
			...values,
			image: imageUrl || values.image,
		};

		if (editingItem) {
			onUpdateDestination(editingItem.id, finalValues);
		} else {
			onAddDestination(finalValues);
		}

		setOpen(false);
		form.resetFields();
		setImageUrl('');
	};

	const handleUpload = (file: UploadFile) => {
		const originFile = file.originFileObj;
		if (!originFile) {
			return false;
		}

		const reader = new FileReader();
		reader.onload = () => {
			setImageUrl(String(reader.result || ''));
		};
		reader.readAsDataURL(originFile);

		return false;
	};

	return (
		<div>
			<Title level={4}>Trang quản trị</Title>

			<Tabs defaultActiveKey='manager'>
				<Tabs.TabPane tab='Quản lý điểm đến' key='manager'>
					<Card
						title='Danh sách điểm đến'
						extra={
							<Button type='primary' onClick={openAddModal}>
								Thêm điểm đến
							</Button>
						}
					>
						<Table
							rowKey='id'
							pagination={{ pageSize: 5 }}
							dataSource={destinations}
							columns={[
								{
									title: 'Ảnh',
									dataIndex: 'image',
									render: (value) => <Image width={72} height={48} src={value} />,
								},
								{
									title: 'Tên điểm đến',
									dataIndex: 'name',
								},
								{
									title: 'Loại hình',
									dataIndex: 'type',
									render: (value) => <Tag color='blue'>{value}</Tag>,
								},
								{
									title: 'Rating',
									dataIndex: 'rating',
									render: (value) => <Rate disabled allowHalf defaultValue={value} />,
								},
								{
									title: 'Giá',
									dataIndex: 'price',
									render: (value) => `${value.toLocaleString('vi-VN')} đ`,
								},
								{
									title: 'Thao tác',
									render: (_, record) => (
										<Space>
											<Button size='small' onClick={() => openEditModal(record)}>
												Sửa
											</Button>
											<Popconfirm
												title='Bạn có chắc muốn xóa điểm đến này không?'
												onConfirm={() => onDeleteDestination(record.id)}
											>
												<Button danger size='small'>
													Xóa
												</Button>
											</Popconfirm>
										</Space>
									),
								},
							]}
						/>
					</Card>
				</Tabs.TabPane>

				<Tabs.TabPane tab='Thống kê' key='statistics'>
					<Row gutter={[16, 16]}>
						<Col xs={24} md={12} xl={6}>
							<Card>
								<Statistic title='Số lịch trình đã tạo' value={createdPlanCount} />
							</Card>
						</Col>
						<Col xs={24} md={12} xl={6}>
							<Card>
								<Statistic
									title='Tổng tiền thu về'
									value={totalRevenue}
									formatter={(value) => `${Number(value).toLocaleString('vi-VN')} đ`}
								/>
							</Card>
						</Col>
						<Col xs={24} md={12} xl={6}>
							<Card>
								<Statistic title='Địa điểm phổ biến' value={topDestination?.name || 'Chưa có'} />
							</Card>
						</Col>
						<Col xs={24} md={12} xl={6}>
							<Card>
								<Statistic title='Lượt yêu thích' value={topDestination?.popularity || 0} />
							</Card>
						</Col>
					</Row>

					<Row gutter={[16, 16]} style={{ marginTop: 16 }}>
						<Col xs={24} lg={16}>
							<Card title='Số lượt lịch trình theo tháng'>
								<Chart
									type='bar'
									height={320}
									options={chartOptions}
									series={[{ name: 'Lịch trình', data: monthlyStats.map((item) => item.count) }]}
								/>
							</Card>
						</Col>
						<Col xs={24} lg={8}>
							<Card title='Chi phí theo hạng mục'>
								<Space direction='vertical' style={{ width: '100%' }} size={16}>
									<Statistic
										title='Ăn uống'
										value={totalFood}
										formatter={(value) => `${Number(value).toLocaleString('vi-VN')} đ`}
									/>
									<Statistic
										title='Lưu trú'
										value={totalStay}
										formatter={(value) => `${Number(value).toLocaleString('vi-VN')} đ`}
									/>
									<Statistic
										title='Di chuyển'
										value={totalTransport}
										formatter={(value) => `${Number(value).toLocaleString('vi-VN')} đ`}
									/>
								</Space>
							</Card>
						</Col>
					</Row>
				</Tabs.TabPane>
			</Tabs>

			<Modal
				destroyOnClose
				title={editingItem ? 'Sửa điểm đến' : 'Thêm điểm đến'}
				visible={open}
				onCancel={() => setOpen(false)}
				onOk={() => form.submit()}
				width={760}
			>
				<Form layout='vertical' form={form} onFinish={handleFinish}>
					<Row gutter={16}>
						<Col span={12}>
							<Form.Item
								name='name'
								label='Tên điểm đến'
								rules={[{ required: true, message: 'Vui lòng nhập tên điểm đến' }]}
							>
								<Input />
							</Form.Item>
						</Col>
						<Col span={12}>
							<Form.Item
								name='location'
								label='Địa điểm'
								rules={[{ required: true, message: 'Vui lòng nhập địa điểm' }]}
							>
								<Input />
							</Form.Item>
						</Col>
						<Col span={12}>
							<Form.Item
								name='type'
								label='Loại hình'
								rules={[{ required: true, message: 'Vui lòng chọn loại hình' }]}
							>
								<Select>
									<Select.Option value={'Biển' as DestinationType}>Biển</Select.Option>
									<Select.Option value={'Núi' as DestinationType}>Núi</Select.Option>
									<Select.Option value={'Thành phố' as DestinationType}>Thành phố</Select.Option>
								</Select>
							</Form.Item>
						</Col>
						<Col span={12}>
							<Form.Item
								name='rating'
								label='Rating'
								rules={[{ required: true, message: 'Vui lòng nhập rating' }]}
							>
								<InputNumber min={1} max={5} step={0.5} style={{ width: '100%' }} />
							</Form.Item>
						</Col>
						<Col span={12}>
							<Form.Item
								name='price'
								label='Tổng giá'
								rules={[{ required: true, message: 'Vui lòng nhập tổng giá' }]}
							>
								<InputNumber min={0} style={{ width: '100%' }} />
							</Form.Item>
						</Col>
						<Col span={12}>
							<Form.Item
								name='visitDuration'
								label='Thời gian tham quan (giờ)'
								rules={[{ required: true, message: 'Vui lòng nhập thời gian tham quan' }]}
							>
								<InputNumber min={1} style={{ width: '100%' }} />
							</Form.Item>
						</Col>
						<Col span={8}>
							<Form.Item
								name='foodCost'
								label='Chi ăn uống'
								rules={[{ required: true, message: 'Vui lòng nhập chi ăn uống' }]}
							>
								<InputNumber min={0} style={{ width: '100%' }} />
							</Form.Item>
						</Col>
						<Col span={8}>
							<Form.Item
								name='stayCost'
								label='Chi lưu trú'
								rules={[{ required: true, message: 'Vui lòng nhập chi lưu trú' }]}
							>
								<InputNumber min={0} style={{ width: '100%' }} />
							</Form.Item>
						</Col>
						<Col span={8}>
							<Form.Item
								name='transportCost'
								label='Chi di chuyển'
								rules={[{ required: true, message: 'Vui lòng nhập chi di chuyển' }]}
							>
								<InputNumber min={0} style={{ width: '100%' }} />
							</Form.Item>
						</Col>
						<Col span={12}>
							<Form.Item
								name='travelTime'
								label='Thời gian di chuyển (giờ)'
								rules={[{ required: true, message: 'Vui lòng nhập thời gian di chuyển' }]}
							>
								<InputNumber min={1} style={{ width: '100%' }} />
							</Form.Item>
						</Col>
						<Col span={12}>
							<Form.Item
								name='popularity'
								label='Độ phổ biến'
								rules={[{ required: true, message: 'Vui lòng nhập độ phổ biến' }]}
							>
								<InputNumber min={0} style={{ width: '100%' }} />
							</Form.Item>
						</Col>
						<Col span={24}>
							<Form.Item
								name='description'
								label='Mô tả'
								rules={[{ required: true, message: 'Vui lòng nhập mô tả' }]}
							>
								<Input.TextArea rows={3} />
							</Form.Item>
						</Col>
						<Col span={24}>
							<Form.Item
								name='image'
								label='Link ảnh'
								rules={[{ required: !imageUrl, message: 'Vui lòng nhập link ảnh hoặc upload ảnh' }]}
							>
								<Input />
							</Form.Item>
						</Col>
						<Col span={24}>
							<Upload beforeUpload={() => false} showUploadList={false} onChange={({ file }) => handleUpload(file)}>
								<Button>Upload ảnh từ máy</Button>
							</Upload>
							{imageUrl ? (
								<div style={{ marginTop: 12 }}>
									<Image width={180} src={imageUrl} />
								</div>
							) : null}
						</Col>
					</Row>
				</Form>
			</Modal>
		</div>
	);
};

export default AdminPanel;
