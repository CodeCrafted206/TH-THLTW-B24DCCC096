import { Button, Input, Popconfirm, Select, Space, Table, Tag } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import moment from 'moment';
import React, { useMemo, useState } from 'react';
import type { TaskItem } from '../types';
import { getPriorityColor, getPriorityLabel, getTaskStatusLabel, isTaskOverdue, sortTasksByDeadline } from '../utils';

type TaskListTabProps = {
	tasks: TaskItem[];
	onEditTask: (task: TaskItem) => void;
	onDeleteTask: (taskId: string) => void;
};

const TaskListTab: React.FC<TaskListTabProps> = ({ tasks, onEditTask, onDeleteTask }) => {
	const [searchText, setSearchText] = useState<string>('');
	const [statusFilter, setStatusFilter] = useState<string | undefined>(undefined);

	const filteredTasks = useMemo(() => {
		const sortedTasks = sortTasksByDeadline(tasks);

		return sortedTasks.filter((task) => {
			const matchName = task.name.toLowerCase().includes(searchText.trim().toLowerCase());
			const matchStatus = !statusFilter || task.status === statusFilter;

			return matchName && matchStatus;
		});
	}, [searchText, statusFilter, tasks]);

	const columns: ColumnsType<TaskItem> = [
		{
			title: 'Tên task',
			dataIndex: 'name',
			key: 'name',
		},
		{
			title: 'Mô tả',
			dataIndex: 'description',
			key: 'description',
			render: (value: string) => value || 'Không có mô tả',
		},
		{
			title: 'Deadline',
			dataIndex: 'deadline',
			key: 'deadline',
			sorter: (a, b) => moment(a.deadline, 'YYYY-MM-DD').valueOf() - moment(b.deadline, 'YYYY-MM-DD').valueOf(),
			render: (value: string, record: TaskItem) => (
				<Tag color={isTaskOverdue(record) ? 'red' : 'default'}>{moment(value, 'YYYY-MM-DD').format('DD/MM/YYYY')}</Tag>
			),
		},
		{
			title: 'Ưu tiên',
			dataIndex: 'priority',
			key: 'priority',
			render: (value: TaskItem['priority']) => <Tag color={getPriorityColor(value)}>{getPriorityLabel(value)}</Tag>,
		},
		{
			title: 'Trạng thái',
			dataIndex: 'status',
			key: 'status',
			render: (value: TaskItem['status']) => <Tag color='blue'>{getTaskStatusLabel(value)}</Tag>,
		},
		{
			title: 'Tag',
			dataIndex: 'tags',
			key: 'tags',
			render: (value: string[]) => (
				<Space wrap>
					{value.length > 0 ? value.map((item) => <Tag key={item}>{item}</Tag>) : <Tag>Không có tag</Tag>}
				</Space>
			),
		},
		{
			title: 'Thao tác',
			key: 'actions',
			render: (_, record) => (
				<Space>
					<Button type='link' onClick={() => onEditTask(record)}>
						Sửa
					</Button>
					<Popconfirm title='Bạn có chắc muốn xóa task này?' onConfirm={() => onDeleteTask(record.id)}>
						<Button type='link' danger>
							Xóa
						</Button>
					</Popconfirm>
				</Space>
			),
		},
	];

	return (
		<>
			<div className='th09-toolbar'>
				<Input
					placeholder='Tìm kiếm theo tên task'
					value={searchText}
					onChange={(event) => setSearchText(event.target.value)}
					style={{ width: 260 }}
				/>
				<Select
					allowClear
					placeholder='Lọc theo trạng thái'
					value={statusFilter}
					onChange={(value) => setStatusFilter(value)}
					style={{ width: 220 }}
				>
					<Select.Option value='todo'>Cần làm</Select.Option>
					<Select.Option value='in_progress'>Đang làm</Select.Option>
					<Select.Option value='done'>Hoàn thành</Select.Option>
				</Select>
			</div>

			<Table rowKey='id' columns={columns} dataSource={filteredTasks} pagination={{ pageSize: 5 }} />
		</>
	);
};

export default TaskListTab;
