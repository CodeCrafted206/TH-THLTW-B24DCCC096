import moment from 'moment';
import type { GoalItem, GoalStatus, HealthMetric, WorkoutSession } from './types';

const getCurrentMonthWorkoutList = (workouts: WorkoutSession[]) => {
	return workouts.filter((item) => {
		const currentDate = moment(item.date);
		return currentDate.month() === moment().month() && currentDate.year() === moment().year();
	});
};

export const calculateBMI = (weight: number, height: number) => {
	const heightInMeter = height / 100;
	if (heightInMeter === 0) {
		return 0;
	}
	return weight / (heightInMeter * heightInMeter);
};

export const getBmiInfo = (bmi: number) => {
	if (bmi < 18.5) {
		return {
			label: 'Thiếu cân',
			color: 'blue',
		};
	}

	if (bmi < 25) {
		return {
			label: 'Bình thường',
			color: 'green',
		};
	}

	if (bmi < 30) {
		return {
			label: 'Thừa cân',
			color: 'gold',
		};
	}

	return {
		label: 'Béo phì',
		color: 'red',
	};
};

export const getGoalProgress = (goal: GoalItem) => {
	if (goal.targetValue === 0) {
		return 0;
	}

	let progress = (goal.currentValue / goal.targetValue) * 100;

	if (progress < 0) {
		progress = 0;
	}

	if (progress > 100) {
		progress = 100;
	}

	return Math.round(progress);
};

export const getCompletedGoalPercent = (goals: GoalItem[]) => {
	if (goals.length === 0) {
		return 0;
	}

	const completedGoals = goals.filter((item) => item.status === 'Đã đạt').length;
	return Math.round((completedGoals / goals.length) * 100);
};

export const getStatusColor = (status: GoalStatus) => {
	if (status === 'Đã đạt') {
		return 'green';
	}
	if (status === 'Đã hủy') {
		return 'red';
	}
	return 'blue';
};

export const getWorkoutWeeksData = (workouts: WorkoutSession[]) => {
	const currentMonthWorkouts = getCurrentMonthWorkoutList(workouts);
	const weeks = [0, 0, 0, 0, 0];

	for (let i = 0; i < currentMonthWorkouts.length; i += 1) {
		const item = currentMonthWorkouts[i];
		if (item.status !== 'Hoàn thành') {
			continue;
		}

		const day = moment(item.date).date();
		const weekIndex = Math.floor((day - 1) / 7);
		if (weeks[weekIndex] !== undefined) {
			weeks[weekIndex] += 1;
		}
	}

	return weeks;
};

export const getWeightChartData = (healthMetrics: HealthMetric[]) => {
	const sortedList = [...healthMetrics];
	sortedList.sort((a, b) => moment(a.date).valueOf() - moment(b.date).valueOf());

	return {
		labels: sortedList.map((item) => moment(item.date).format('DD/MM')),
		values: sortedList.map((item) => item.weight),
	};
};

export const getLatestWorkouts = (workouts: WorkoutSession[], count: number) => {
	const sortedList = [...workouts];
	sortedList.sort((a, b) => moment(b.date).valueOf() - moment(a.date).valueOf());
	return sortedList.slice(0, count);
};

export const getTotalWorkoutInMonth = (workouts: WorkoutSession[]) => {
	return getCurrentMonthWorkoutList(workouts).filter((item) => item.status === 'Hoàn thành').length;
};

export const getTotalCalories = (workouts: WorkoutSession[]) => {
	let total = 0;
	for (let i = 0; i < workouts.length; i += 1) {
		if (workouts[i].status === 'Hoàn thành') {
			total += workouts[i].calories;
		}
	}
	return total;
};

export const getWorkoutStreak = (workouts: WorkoutSession[]) => {
	const completedDates = workouts.filter((item) => item.status === 'Hoàn thành').map((item) => item.date);

	const uniqueDates = Array.from(new Set(completedDates));
	uniqueDates.sort((a, b) => moment(b).valueOf() - moment(a).valueOf());

	if (uniqueDates.length === 0) {
		return 0;
	}

	let streak = 1;

	for (let i = 0; i < uniqueDates.length - 1; i += 1) {
		const currentDate = moment(uniqueDates[i]);
		const nextDate = moment(uniqueDates[i + 1]);
		const diff = currentDate.diff(nextDate, 'days');

		if (diff === 1) {
			streak += 1;
		} else {
			break;
		}
	}

	return streak;
};
