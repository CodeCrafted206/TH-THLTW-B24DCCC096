import ColumnChart from '@/components/Chart/ColumnChart';
import LineChart from '@/components/Chart/LineChart';
import { Card, Col, Row, Statistic, Tag, Timeline, Typography } from 'antd';
import moment from 'moment';
import React from 'react';
import type { GoalItem, HealthMetric, WorkoutSession } from '../types';
import {
	getCompletedGoalPercent,
	getLatestWorkouts,
	getTotalCalories,
	getTotalWorkoutInMonth,
	getWeightChartData,
	getWorkoutStreak,
	getWorkoutWeeksData,
} from '../utils';

interface DashboardTabProps {
	workouts: WorkoutSession[];
	healthMetrics: HealthMetric[];
	goals: GoalItem[];
}

const DashboardTab: React.FC<DashboardTabProps> = ({ workouts, healthMetrics, goals }) => {
	const weekData = getWorkoutWeeksData(workouts);
	const weightData = getWeightChartData(healthMetrics);
	const latestWorkouts = getLatestWorkouts(workouts, 5);

	return (
		<div>
			<Row gutter={[16, 16]}>
				<Col xs={24} sm={12} lg={6}>
					<Card className='th08-stat-card'>
						<Statistic title='Tổng buổi tập trong tháng' value={getTotalWorkoutInMonth(workouts)} />
					</Card>
				</Col>
				<Col xs={24} sm={12} lg={6}>
					<Card className='th08-stat-card'>
						<Statistic title='Tổng calo đã đốt' value={getTotalCalories(workouts)} suffix='kcal' />
					</Card>
				</Col>
				<Col xs={24} sm={12} lg={6}>
					<Card className='th08-stat-card'>
						<Statistic title='Số ngày tập liên tiếp' value={getWorkoutStreak(workouts)} suffix='ngày' />
					</Card>
				</Col>
				<Col xs={24} sm={12} lg={6}>
					<Card className='th08-stat-card'>
						<Statistic title='Mục tiêu hoàn thành' value={getCompletedGoalPercent(goals)} suffix='%' />
					</Card>
				</Col>
			</Row>

			<Row gutter={[16, 16]} style={{ marginTop: 16 }}>
				<Col xs={24} lg={14}>
					<Card title='Số buổi tập theo từng tuần trong tháng'>
						<ColumnChart
							title='Số buổi tập'
							xAxis={['Tuần 1', 'Tuần 2', 'Tuần 3', 'Tuần 4', 'Tuần 5']}
							yAxis={[weekData]}
							yLabel={['Buổi tập']}
							height={320}
							formatY={(value: number) => `${value} buổi`}
						/>
					</Card>
				</Col>
				<Col xs={24} lg={10}>
					<Card title='5 buổi tập gần nhất'>
						<Timeline>
							{latestWorkouts.map((item) => (
								<Timeline.Item key={item.id}>
									<div>
										<Typography.Text strong>
											{moment(item.date).format('DD/MM/YYYY')} - {item.type}
										</Typography.Text>
									</div>
									<div>
										{item.duration} phút - {item.calories} kcal
									</div>
									<div>
										<Tag color={item.status === 'Hoàn thành' ? 'green' : 'red'}>{item.status}</Tag>
									</div>
								</Timeline.Item>
							))}
						</Timeline>
					</Card>
				</Col>
			</Row>

			<Row gutter={[16, 16]} style={{ marginTop: 16 }}>
				<Col span={24}>
					<Card title='Sự thay đổi cân nặng theo thời gian'>
						<LineChart
							title='Cân nặng'
							xAxis={weightData.labels}
							yAxis={[weightData.values]}
							yLabel={['Cân nặng']}
							height={320}
							formatY={(value: number) => `${value} kg`}
						/>
					</Card>
				</Col>
			</Row>
		</div>
	);
};

export default DashboardTab;
