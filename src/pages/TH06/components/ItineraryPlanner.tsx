import React from 'react';
import { Button, Card, Col, Empty, Row, Select, Space, Table, Tag, Typography } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import type { DestinationItem, ItineraryPlace } from '../types';

const { Title, Text } = Typography;

interface ItineraryPlannerProps {
	destinations: DestinationItem[];
	itinerary: ItineraryPlace[];
	onAddByDay: (destinationId: string, day: number) => void;
	onRemove: (id: string) => void;
	onMoveUp: (id: string) => void;
	onMoveDown: (id: string) => void;
}

interface ItineraryRow {
	key: string;
	id: string;
	day: number;
	order: number;
	name: string;
	location: string;
	travelTime: number;
	totalCost: number;
}

const ItineraryPlanner: React.FC<ItineraryPlannerProps> = ({
	destinations,
	itinerary,
	onAddByDay,
	onRemove,
	onMoveUp,
	onMoveDown,
}) => {
	const [selectedDestination, setSelectedDestination] = React.useState<string>();
	const [selectedDay, setSelectedDay] = React.useState<number>(1);

	const rows: ItineraryRow[] = itinerary
		.map((item) => {
			const destination = destinations.find((des) => des.id === item.destinationId);
			if (!destination) {
				return null;
			}

			return {
				key: item.id,
				id: item.id,
				day: item.day,
				order: item.order,
				name: destination.name,
				location: destination.location,
				travelTime: destination.travelTime,
				totalCost:
					destination.foodCost + destination.stayCost + destination.transportCost,
			};
		})
		.filter(Boolean) as ItineraryRow[];

	const totalBudget = rows.reduce((sum, item) => sum + item.totalCost, 0);
	const totalTravelTime = rows.reduce((sum, item) => sum + item.travelTime, 0);

	const columns: ColumnsType<ItineraryRow> = [
		{
			title: 'Ngày',
			dataIndex: 'day',
			render: (value) => <Tag color='green'>Ngày {value}</Tag>,
		},
		{
			title: 'Thứ tự',
			dataIndex: 'order',
		},
		{
			title: 'Điểm đến',
			dataIndex: 'name',
		},
		{
			title: 'Địa điểm',
			dataIndex: 'location',
		},
		{
			title: 'Di chuyển',
			dataIndex: 'travelTime',
			render: (value) => `${value} giờ`,
		},
		{
			title: 'Chi phí',
			dataIndex: 'totalCost',
			render: (value) => `${value.toLocaleString('vi-VN')} đ`,
		},
		{
			title: 'Thao tác',
			render: (_, record) => (
				<Space wrap>
					<Button size='small' onClick={() => onMoveUp(record.id)}>
						Lên
					</Button>
					<Button size='small' onClick={() => onMoveDown(record.id)}>
						Xuống
					</Button>
					<Button danger size='small' onClick={() => onRemove(record.id)}>
						Xóa
					</Button>
				</Space>
			),
		},
	];

	return (
		<div>
			<Title level={4}>Tạo lịch trình du lịch</Title>
			<Row gutter={[16, 16]}>
				<Col xs={24} lg={8}>
					<Card title='Thêm điểm đến'>
						<Space direction='vertical' style={{ width: '100%' }}>
							<Select
								placeholder='Chọn điểm đến'
								value={selectedDestination}
								onChange={setSelectedDestination}
								style={{ width: '100%' }}
							>
								{destinations.map((item) => (
									<Select.Option key={item.id} value={item.id}>
										{item.name}
									</Select.Option>
								))}
							</Select>
							<Select
								value={selectedDay}
								onChange={setSelectedDay}
								style={{ width: '100%' }}
							>
								<Select.Option value={1}>Ngày 1</Select.Option>
								<Select.Option value={2}>Ngày 2</Select.Option>
								<Select.Option value={3}>Ngày 3</Select.Option>
								<Select.Option value={4}>Ngày 4</Select.Option>
								<Select.Option value={5}>Ngày 5</Select.Option>
							</Select>
							<Button
								type='primary'
								onClick={() => selectedDestination && onAddByDay(selectedDestination, selectedDay)}
								disabled={!selectedDestination}
							>
								Thêm vào lịch trình
							</Button>
						</Space>
					</Card>
				</Col>

				<Col xs={24} lg={16}>
					<Row gutter={[16, 16]}>
						<Col xs={24} md={12}>
							<Card>
								<Text>Tổng ngân sách tạm tính</Text>
								<Title level={3}>{totalBudget.toLocaleString('vi-VN')} đ</Title>
							</Card>
						</Col>
						<Col xs={24} md={12}>
							<Card>
								<Text>Tổng thời gian di chuyển</Text>
								<Title level={3}>{totalTravelTime} giờ</Title>
							</Card>
						</Col>
					</Row>
				</Col>
			</Row>

			<Card style={{ marginTop: 16 }} title='Danh sách lịch trình'>
				{rows.length === 0 ? (
					<Empty description='Chưa có điểm đến nào trong lịch trình' />
				) : (
					<Table columns={columns} dataSource={rows} pagination={false} />
				)}
			</Card>
		</div>
	);
};

export default ItineraryPlanner;
