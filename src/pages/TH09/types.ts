export type TaskStatus = 'todo' | 'in_progress' | 'done';

export type TaskPriority = 'high' | 'medium' | 'low';

export interface TaskItem {
	id: string;
	name: string;
	description: string;
	deadline: string;
	priority: TaskPriority;
	status: TaskStatus;
	tags: string[];
	createdAt: string;
	updatedAt: string;
}

export interface TaskFormValues {
	name: string;
	description?: string;
	deadline: any;
	priority: TaskPriority;
	status: TaskStatus;
	tags?: string[];
}
