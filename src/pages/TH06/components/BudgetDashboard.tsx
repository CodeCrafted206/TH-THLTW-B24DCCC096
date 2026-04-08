import React from 'react';
import { Alert, Card, Col, Progress, Row, Statistic, Typography } from 'antd';
import Chart from 'react-apexcharts';
import type { ApexOptions } from 'apexcharts';
import type { BudgetLimit, CategoryBudget } from '../types';

const { Title } = Typography;

interface BudgetDashboardProps {
	budgetLimit: BudgetLimit;
	categoryBudgets: CategoryBudget[];
}

const BudgetDashboard: React.FC<BudgetDashboardProps> = ({ budgetLimit, categoryBudgets }) => {
	const totalUsed = categoryBudgets.reduce((sum, item) => sum + item.value, 0);
	const remaining = budgetLimit.total - totalUsed;
	const percent = Math.round((totalUsed / budgetLimit.total) * 100);
	const isOverBudget = totalUsed > budgetLimit.total;

	const chartOptions: ApexOptions = {
		labels: categoryBudgets.map((item) => item.label),
		legend: {
			position: 'bottom',
		},
	};

	return (
		<div>
			<Title level={4}>Quản lý ngân sách</Title>

			{isOverBudget && (
				<Alert
					type='error'
					showIcon
					message='Bạn đang vượt ngân sách dự kiến.'
					description='Hãy bớt điểm đến hoặc chọn địa điểm có chi phí thấp hơn.'
					style={{ marginBottom: 16 }}
				/>
			)}

			<Row gutter={[16, 16]}>
				<Col xs={24} lg={10}>
					<Card title='Biểu đồ phân bổ ngân sách'>
						<Chart
							type='donut'
							height={320}
							series={categoryBudgets.map((item) => item.value)}
							options={chartOptions}
						/>
					</Card>
				</Col>
				<Col xs={24} lg={14}>
					<Row gutter={[16, 16]}>
						<Col xs={24} md={12}>
							<Card>
								<Statistic
									title='Ngân sách dự kiến'
									value={budgetLimit.total}
									formatter={(value) => `${Number(value).toLocaleString('vi-VN')} đ`}
								/>
							</Card>
						</Col>
						<Col xs={24} md={12}>
							<Card>
								<Statistic
									title='Đã sử dụng'
									value={totalUsed}
									formatter={(value) => `${Number(value).toLocaleString('vi-VN')} đ`}
								/>
							</Card>
						</Col>
						<Col xs={24} md={12}>
							<Card>
								<Statistic
									title='Còn lại'
									value={remaining}
									valueStyle={{ color: remaining < 0 ? '#cf1322' : '#3f8600' }}
									formatter={(value) => `${Number(value).toLocaleString('vi-VN')} đ`}
								/>
							</Card>
						</Col>
						<Col xs={24} md={12}>
							<Card>
								<Statistic title='Mức sử dụng' value={percent} suffix='%' />
							</Card>
						</Col>
						<Col span={24}>
							<Card title='Tiến độ ngân sách'>
								<Progress percent={percent > 100 ? 100 : percent} status={isOverBudget ? 'exception' : 'active'} />
							</Card>
						</Col>
					</Row>
				</Col>
			</Row>
		</div>
	);
};

export default BudgetDashboard;
