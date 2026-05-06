import moment from 'moment';
import type { TaskItem, TaskPriority, TaskStatus } from './types';

export const STORAGE_KEY = 'th09_kanban_tasks';

export const readTasksFromStorage = (defaultTasks: TaskItem[]): TaskItem[] => {
	if (typeof window === 'undefined') {
		return defaultTasks;
	}

	const rawValue = localStorage.getItem(STORAGE_KEY);
	if (!rawValue) {
		return defaultTasks;
	}

	try {
		const parsedValue = JSON.parse(rawValue) as TaskItem[];
		if (Array.isArray(parsedValue)) {
			return parsedValue;
		}
		return defaultTasks;
	} catch (error) {
		return defaultTasks;
	}
};

export const saveTasksToStorage = (tasks: TaskItem[]) => {
	if (typeof window === 'undefined') {
		return;
	}

	localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
};

export const isTaskOverdue = (task: TaskItem) => {
	return task.status !== 'done' && moment(task.deadline, 'YYYY-MM-DD').endOf('day').isBefore(moment());
};

export const getTaskStatusLabel = (status: TaskStatus) => {
	if (status === 'todo') {
		return 'Cần làm';
	}

	if (status === 'in_progress') {
		return 'Đang làm';
	}

	return 'Hoàn thành';
};

export const getPriorityLabel = (priority: TaskPriority) => {
	if (priority === 'high') {
		return 'Cao';
	}

	if (priority === 'medium') {
		return 'Trung bình';
	}

	return 'Thấp';
};

export const getPriorityColor = (priority: TaskPriority) => {
	if (priority === 'high') {
		return 'red';
	}

	if (priority === 'medium') {
		return 'gold';
	}

	return 'green';
};

export const getTaskCounts = (tasks: TaskItem[]) => {
	const totalTasks = tasks.length;
	const completedTasks = tasks.filter((item) => item.status === 'done').length;
	const overdueTasks = tasks.filter((item) => isTaskOverdue(item)).length;

	return {
		totalTasks,
		completedTasks,
		overdueTasks,
	};
};

export const sortTasksByDeadline = (tasks: TaskItem[]) => {
	return [...tasks].sort(
		(a, b) => moment(a.deadline, 'YYYY-MM-DD').valueOf() - moment(b.deadline, 'YYYY-MM-DD').valueOf(),
	);
};

export const groupTasksByStatus = (tasks: TaskItem[]) => {
	return {
		todo: tasks.filter((item) => item.status === 'todo'),
		in_progress: tasks.filter((item) => item.status === 'in_progress'),
		done: tasks.filter((item) => item.status === 'done'),
	};
};
