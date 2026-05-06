import { Card, Col, Row, Statistic } from 'antd';
import React from 'react';
import type { TaskItem } from '../types';
import { getTaskCounts } from '../utils';

type DashboardTabProps = {
	tasks: TaskItem[];
};

const DashboardTab: React.FC<DashboardTabProps> = ({ tasks }) => {
	const { totalTasks, completedTasks, overdueTasks } = getTaskCounts(tasks);

	return (
		<Row gutter={[16, 16]} className='th09-stats-row'>
			<Col xs={24} md={8}>
				<Card>
					<Statistic title='Tổng số task' value={totalTasks} />
				</Card>
			</Col>
			<Col xs={24} md={8}>
				<Card>
					<Statistic title='Task hoàn thành' value={completedTasks} valueStyle={{ color: '#389e0d' }} />
				</Card>
			</Col>
			<Col xs={24} md={8}>
				<Card>
					<Statistic title='Task quá hạn' value={overdueTasks} valueStyle={{ color: '#cf1322' }} />
				</Card>
			</Col>
		</Row>
	);
};

export default DashboardTab;
