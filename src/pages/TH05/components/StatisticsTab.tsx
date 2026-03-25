import React, { useMemo } from 'react';
import { Card, Col, Row, Statistic } from 'antd';
import ColumnChart from '@/components/Chart/ColumnChart';
import type { StatisticsTabProps } from '../types';

const StatisticsTab: React.FC<StatisticsTabProps> = ({ clubs, applications }) => {
	const pendingCount = applications.filter((item) => item.status === 'Pending').length;
	const approvedCount = applications.filter((item) => item.status === 'Approved').length;
	const rejectedCount = applications.filter((item) => item.status === 'Rejected').length;

	const chartData = useMemo(() => {
		const xAxis = clubs.map((club) => club.name);
		const pendingData = clubs.map(
			(club) => applications.filter((item) => item.clubId === club.id && item.status === 'Pending').length,
		);
		const approvedData = clubs.map(
			(club) => applications.filter((item) => item.clubId === club.id && item.status === 'Approved').length,
		);
		const rejectedData = clubs.map(
			(club) => applications.filter((item) => item.clubId === club.id && item.status === 'Rejected').length,
		);

		return {
			xAxis,
			yAxis: [pendingData, approvedData, rejectedData],
		};
	}, [applications, clubs]);

	return (
		<>
			<Row gutter={[16, 16]} style={{ marginBottom: 20 }}>
				<Col xs={24} sm={12} md={6}>
					<Card>
						<Statistic title='Số CLB' value={clubs.length} />
					</Card>
				</Col>
				<Col xs={24} sm={12} md={6}>
					<Card>
						<Statistic title='Đơn Pending' value={pendingCount} />
					</Card>
				</Col>
				<Col xs={24} sm={12} md={6}>
					<Card>
						<Statistic title='Đơn Approved' value={approvedCount} />
					</Card>
				</Col>
				<Col xs={24} sm={12} md={6}>
					<Card>
						<Statistic title='Đơn Rejected' value={rejectedCount} />
					</Card>
				</Col>
			</Row>

			<Card title='Số đơn đăng ký theo từng câu lạc bộ'>
				<ColumnChart
					title='Biểu đồ số đơn theo CLB'
					xAxis={chartData.xAxis}
					yAxis={chartData.yAxis}
					yLabel={['Pending', 'Approved', 'Rejected']}
					colors={['#faad14', '#52c41a', '#ff4d4f']}
					formatY={(value) => `${value}`}
				/>
			</Card>
		</>
	);
};

export default StatisticsTab;
