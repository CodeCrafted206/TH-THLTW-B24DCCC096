import { PageContainer } from '@ant-design/pro-layout';
import { Button, message, Tabs } from 'antd';
import type { DropResult } from 'react-beautiful-dnd';
import React, { useEffect, useState } from 'react';
import DashboardTab from './components/DashboardTab';
import KanbanTab from './components/KanbanTab';
import TaskFormModal from './components/TaskFormModal';
import TaskListTab from './components/TaskListTab';
import { initialTasks } from './mockData';
import './style.less';
import type { TaskFormValues, TaskItem, TaskStatus } from './types';
import { readTasksFromStorage, saveTasksToStorage } from './utils';

const TH09Page: React.FC = () => {
	const [tasks, setTasks] = useState<TaskItem[]>(() => readTasksFromStorage(initialTasks));
	const [modalVisible, setModalVisible] = useState<boolean>(false);
	const [editingTask, setEditingTask] = useState<TaskItem | null>(null);

	useEffect(() => {
		saveTasksToStorage(tasks);
	}, [tasks]);

	const openCreateModal = () => {
		setEditingTask(null);
		setModalVisible(true);
	};

	const openEditModal = (task: TaskItem) => {
		setEditingTask(task);
		setModalVisible(true);
	};

	const closeModal = () => {
		setModalVisible(false);
		setEditingTask(null);
	};

	const handleSubmitTask = (values: TaskFormValues) => {
		const now = new Date().toISOString();
		const nextTaskData = {
			name: values.name.trim(),
			description: values.description?.trim() || '',
			deadline: values.deadline.format('YYYY-MM-DD'),
			priority: values.priority,
			status: values.status,
			tags: values.tags || [],
			updatedAt: now,
		};

		if (editingTask) {
			const nextTasks = tasks.map((item) =>
				item.id === editingTask.id
					? {
							...item,
							...nextTaskData,
					  }
					: item,
			);
			setTasks(nextTasks);
			message.success('Đã cập nhật task.');
		} else {
			const newTask: TaskItem = {
				id: `task-${Date.now()}`,
				createdAt: now,
				...nextTaskData,
			};
			setTasks([newTask, ...tasks]);
			message.success('Đã thêm task mới.');
		}

		closeModal();
	};

	const handleDeleteTask = (taskId: string) => {
		setTasks(tasks.filter((item) => item.id !== taskId));
		message.success('Đã xóa task.');
	};

	const handleDragEnd = (result: DropResult) => {
		if (!result.destination) {
			return;
		}

		const sourceStatus = result.source.droppableId as TaskStatus;
		const destinationStatus = result.destination.droppableId as TaskStatus;

		const todoTasks = tasks.filter((item) => item.status === 'todo');
		const inProgressTasks = tasks.filter((item) => item.status === 'in_progress');
		const doneTasks = tasks.filter((item) => item.status === 'done');

		const columns: Record<TaskStatus, TaskItem[]> = {
			todo: todoTasks,
			in_progress: inProgressTasks,
			done: doneTasks,
		};

		const sourceList = [...columns[sourceStatus]];
		const destinationList = sourceStatus === destinationStatus ? sourceList : [...columns[destinationStatus]];

		const [movedTask] = sourceList.splice(result.source.index, 1);
		if (!movedTask) {
			return;
		}

		const updatedTask: TaskItem = {
			...movedTask,
			status: destinationStatus,
			updatedAt: new Date().toISOString(),
		};

		destinationList.splice(result.destination.index, 0, updatedTask);

		if (sourceStatus === destinationStatus) {
			columns[sourceStatus] = destinationList;
		} else {
			columns[sourceStatus] = sourceList;
			columns[destinationStatus] = destinationList;
		}

		const nextTasks = [...columns.todo, ...columns.in_progress, ...columns.done];
		setTasks(nextTasks);

		if (sourceStatus !== destinationStatus) {
			message.success('Đã cập nhật trạng thái task.');
		}
	};

	return (
		<PageContainer
			className='th09-page'
			title='TH09 - Ứng dụng theo dõi công việc cá nhân'
			content='Ứng dụng quản lý task cá nhân theo dạng Kanban board, có thống kê, bảng danh sách và lưu localStorage.'
			extra={[
				<Button key='add-task' type='primary' onClick={openCreateModal}>
					Thêm task
				</Button>,
			]}
		>
			<Tabs defaultActiveKey='dashboard'>
				<Tabs.TabPane key='dashboard' tab='Dashboard'>
					<DashboardTab tasks={tasks} />
				</Tabs.TabPane>

				<Tabs.TabPane key='kanban' tab='Kanban Board'>
					<KanbanTab
						tasks={tasks}
						onEditTask={openEditModal}
						onDeleteTask={handleDeleteTask}
						onDragEnd={handleDragEnd}
					/>
				</Tabs.TabPane>

				<Tabs.TabPane key='list' tab='Danh sách task'>
					<TaskListTab tasks={tasks} onEditTask={openEditModal} onDeleteTask={handleDeleteTask} />
				</Tabs.TabPane>
			</Tabs>

			<TaskFormModal
				visible={modalVisible}
				editingTask={editingTask}
				onCancel={closeModal}
				onSubmit={handleSubmitTask}
			/>
		</PageContainer>
	);
};

export default TH09Page;
