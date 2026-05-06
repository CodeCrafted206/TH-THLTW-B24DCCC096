import type { TaskItem } from './types';

export const initialTasks: TaskItem[] = [
	{
		id: 'task-1',
		name: 'Hoàn thành bài tập React',
		description: 'Làm giao diện và xử lý dữ liệu cho bài thực hành tuần này.',
		deadline: '2026-05-08',
		priority: 'high',
		status: 'todo',
		tags: ['react', 'bai-tap'],
		createdAt: '2026-05-01T08:00:00.000Z',
		updatedAt: '2026-05-01T08:00:00.000Z',
	},
	{
		id: 'task-2',
		name: 'Đọc tài liệu UmiJS',
		description: 'Xem cách tổ chức route và pages trong project.',
		deadline: '2026-05-10',
		priority: 'medium',
		status: 'in_progress',
		tags: ['umijs', 'tai-lieu'],
		createdAt: '2026-05-02T08:00:00.000Z',
		updatedAt: '2026-05-02T08:00:00.000Z',
	},
	{
		id: 'task-3',
		name: 'Nộp báo cáo môn học',
		description: 'Kiểm tra lại nội dung và nộp trước hạn.',
		deadline: '2026-05-04',
		priority: 'high',
		status: 'done',
		tags: ['bao-cao', 'mon-hoc'],
		createdAt: '2026-05-03T08:00:00.000Z',
		updatedAt: '2026-05-03T08:00:00.000Z',
	},
];
