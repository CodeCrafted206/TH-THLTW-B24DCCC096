import { PageContainer } from '@ant-design/pro-layout';
import { message, Tabs } from 'antd';
import React, { useState } from 'react';
import DashboardTab from './components/DashboardTab';
import ExerciseTab from './components/ExerciseTab';
import GoalsTab from './components/GoalsTab';
import HealthTab from './components/HealthTab';
import WorkoutTab from './components/WorkoutTab';
import { initialExercises, initialGoals, initialHealthMetrics, initialWorkouts } from './mockData';
import './style.less';
import type {
	ExerciseFormValues,
	ExerciseItem,
	GoalFormValues,
	GoalItem,
	HealthFormValues,
	HealthMetric,
	WorkoutFormValues,
	WorkoutSession,
} from './types';

const TH08Page: React.FC = () => {
	const [workouts, setWorkouts] = useState<WorkoutSession[]>(initialWorkouts);
	const [healthMetrics, setHealthMetrics] = useState<HealthMetric[]>(initialHealthMetrics);
	const [goals, setGoals] = useState<GoalItem[]>(initialGoals);
	const [exercises, setExercises] = useState<ExerciseItem[]>(initialExercises);

	const addWorkout = (values: WorkoutFormValues) => {
		const newWorkout: WorkoutSession = {
			id: `workout-${Date.now()}`,
			date: values.date.format('YYYY-MM-DD'),
			type: values.type,
			duration: values.duration,
			calories: values.calories,
			note: values.note || '',
			status: values.status,
		};

		setWorkouts([newWorkout, ...workouts]);
		message.success('Thêm buổi tập thành công');
	};

	const updateWorkout = (id: string, values: WorkoutFormValues) => {
		const nextList = workouts.map((item) => {
			if (item.id === id) {
				return {
					...item,
					date: values.date.format('YYYY-MM-DD'),
					type: values.type,
					duration: values.duration,
					calories: values.calories,
					note: values.note || '',
					status: values.status,
				};
			}
			return item;
		});

		setWorkouts(nextList);
		message.success('Cập nhật buổi tập thành công');
	};

	const deleteWorkout = (id: string) => {
		setWorkouts(workouts.filter((item) => item.id !== id));
		message.success('Xóa buổi tập thành công');
	};

	const addHealthMetric = (values: HealthFormValues) => {
		const newMetric: HealthMetric = {
			id: `health-${Date.now()}`,
			date: values.date.format('YYYY-MM-DD'),
			weight: values.weight,
			height: values.height,
			restingHeartRate: values.restingHeartRate,
			sleepHours: values.sleepHours,
		};

		setHealthMetrics([newMetric, ...healthMetrics]);
		message.success('Thêm chỉ số sức khỏe thành công');
	};

	const updateHealthMetric = (id: string, values: HealthFormValues) => {
		const nextList = healthMetrics.map((item) => {
			if (item.id === id) {
				return {
					...item,
					date: values.date.format('YYYY-MM-DD'),
					weight: values.weight,
					height: values.height,
					restingHeartRate: values.restingHeartRate,
					sleepHours: values.sleepHours,
				};
			}
			return item;
		});

		setHealthMetrics(nextList);
		message.success('Cập nhật chỉ số sức khỏe thành công');
	};

	const deleteHealthMetric = (id: string) => {
		setHealthMetrics(healthMetrics.filter((item) => item.id !== id));
		message.success('Xóa chỉ số sức khỏe thành công');
	};

	const addGoal = (values: GoalFormValues) => {
		const newGoal: GoalItem = {
			id: `goal-${Date.now()}`,
			name: values.name,
			type: values.type,
			targetValue: values.targetValue,
			currentValue: values.currentValue,
			deadline: values.deadline.format('YYYY-MM-DD'),
			status: values.status,
			unit: values.unit,
		};

		setGoals([newGoal, ...goals]);
		message.success('Thêm mục tiêu thành công');
	};

	const deleteGoal = (id: string) => {
		setGoals(goals.filter((item) => item.id !== id));
		message.success('Xóa mục tiêu thành công');
	};

	const updateGoalCurrentValue = (id: string, value: number) => {
		const nextList = goals.map((item) => {
			if (item.id === id) {
				let nextStatus = item.status;
				if (value >= item.targetValue) {
					nextStatus = 'Đã đạt';
				} else if (item.status === 'Đã đạt') {
					nextStatus = 'Đang thực hiện';
				}

				return {
					...item,
					currentValue: value,
					status: nextStatus,
				};
			}
			return item;
		});

		setGoals(nextList);
	};

	const addExercise = (values: ExerciseFormValues) => {
		const newExercise: ExerciseItem = {
			id: `exercise-${Date.now()}`,
			...values,
		};

		setExercises([newExercise, ...exercises]);
		message.success('Thêm bài tập thành công');
	};

	const updateExercise = (id: string, values: ExerciseFormValues) => {
		const nextList = exercises.map((item) => {
			if (item.id === id) {
				return {
					...item,
					...values,
				};
			}
			return item;
		});

		setExercises(nextList);
		message.success('Cập nhật bài tập thành công');
	};

	const deleteExercise = (id: string) => {
		setExercises(exercises.filter((item) => item.id !== id));
		message.success('Xóa bài tập thành công');
	};

	return (
		<PageContainer
			className='th08-page'
			title='TH08 - Ứng dụng thể dục, theo dõi sức khỏe'
			content='Ứng dụng thể dục, theo dõi sức khỏe'
		>
			<Tabs defaultActiveKey='dashboard'>
				<Tabs.TabPane key='dashboard' tab='Dashboard'>
					<DashboardTab workouts={workouts} healthMetrics={healthMetrics} goals={goals} />
				</Tabs.TabPane>
				<Tabs.TabPane key='workouts' tab='Nhật ký tập luyện'>
					<WorkoutTab
						workouts={workouts}
						onAddWorkout={addWorkout}
						onUpdateWorkout={updateWorkout}
						onDeleteWorkout={deleteWorkout}
					/>
				</Tabs.TabPane>
				<Tabs.TabPane key='health' tab='Nhật ký chỉ số sức khỏe'>
					<HealthTab
						healthMetrics={healthMetrics}
						onAddHealthMetric={addHealthMetric}
						onUpdateHealthMetric={updateHealthMetric}
						onDeleteHealthMetric={deleteHealthMetric}
					/>
				</Tabs.TabPane>
				<Tabs.TabPane key='goals' tab='Quản lý mục tiêu'>
					<GoalsTab
						goals={goals}
						onAddGoal={addGoal}
						onDeleteGoal={deleteGoal}
						onUpdateGoalCurrentValue={updateGoalCurrentValue}
					/>
				</Tabs.TabPane>
				<Tabs.TabPane key='exercises' tab='Thư viện bài tập'>
					<ExerciseTab
						exercises={exercises}
						onAddExercise={addExercise}
						onUpdateExercise={updateExercise}
						onDeleteExercise={deleteExercise}
					/>
				</Tabs.TabPane>
			</Tabs>
		</PageContainer>
	);
};

export default TH08Page;
