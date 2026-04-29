export type WorkoutType = 'Cardio' | 'Strength' | 'Yoga' | 'HIIT' | 'Other';
export type WorkoutStatus = 'Hoàn thành' | 'Bỏ lỡ';

export interface WorkoutSession {
	id: string;
	date: string;
	type: WorkoutType;
	duration: number;
	calories: number;
	note: string;
	status: WorkoutStatus;
}

export interface HealthMetric {
	id: string;
	date: string;
	weight: number;
	height: number;
	restingHeartRate: number;
	sleepHours: number;
}

export type GoalType = 'Giảm cân' | 'Tăng cơ' | 'Cải thiện sức bền' | 'Khác';
export type GoalStatus = 'Đang thực hiện' | 'Đã đạt' | 'Đã hủy';

export interface GoalItem {
	id: string;
	name: string;
	type: GoalType;
	targetValue: number;
	currentValue: number;
	deadline: string;
	status: GoalStatus;
	unit: string;
}

export type ExerciseDifficulty = 'Dễ' | 'Trung bình' | 'Khó';
export type MuscleGroup = 'Chest' | 'Back' | 'Legs' | 'Shoulders' | 'Arms' | 'Core' | 'Full Body';

export interface ExerciseItem {
	id: string;
	name: string;
	muscleGroup: MuscleGroup;
	difficulty: ExerciseDifficulty;
	shortDescription: string;
	instructions: string;
	averageCaloriesPerHour: number;
}

export interface WorkoutFormValues {
	date: any;
	type: WorkoutType;
	duration: number;
	calories: number;
	note: string;
	status: WorkoutStatus;
}

export interface HealthFormValues {
	date: any;
	weight: number;
	height: number;
	restingHeartRate: number;
	sleepHours: number;
}

export interface GoalFormValues {
	name: string;
	type: GoalType;
	targetValue: number;
	currentValue: number;
	deadline: any;
	status: GoalStatus;
	unit: string;
}

export interface ExerciseFormValues {
	name: string;
	muscleGroup: MuscleGroup;
	difficulty: ExerciseDifficulty;
	shortDescription: string;
	instructions: string;
	averageCaloriesPerHour: number;
}
