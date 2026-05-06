import { Button, Empty, Popconfirm, Space, Tag, Typography } from 'antd';
import { DragDropContext, Draggable, Droppable } from 'react-beautiful-dnd';
import type { DropResult } from 'react-beautiful-dnd';
import moment from 'moment';
import React from 'react';
import type { TaskItem, TaskStatus } from '../types';
import { getPriorityColor, getPriorityLabel, getTaskStatusLabel, groupTasksByStatus, isTaskOverdue } from '../utils';

type KanbanTabProps = {
	tasks: TaskItem[];
	onEditTask: (task: TaskItem) => void;
	onDeleteTask: (taskId: string) => void;
	onDragEnd: (result: DropResult) => void;
};

const columns: TaskStatus[] = ['todo', 'in_progress', 'done'];

const KanbanTab: React.FC<KanbanTabProps> = ({ tasks, onEditTask, onDeleteTask, onDragEnd }) => {
	const groupedTasks = groupTasksByStatus(tasks);

	return (
		<DragDropContext onDragEnd={onDragEnd}>
			<div className='th09-kanban-board'>
				{columns.map((status) => {
					const columnTasks = groupedTasks[status];

					return (
						<div key={status} className='th09-kanban-column'>
							<div className='th09-column-header'>
								<Typography.Title level={4} style={{ marginBottom: 0 }}>
									{getTaskStatusLabel(status)}
								</Typography.Title>
								<Tag color='blue'>{columnTasks.length}</Tag>
							</div>

							<Droppable droppableId={status}>
								{(provided) => (
									<div ref={provided.innerRef} {...provided.droppableProps} className='th09-task-list'>
										{columnTasks.length === 0 && (
											<Empty description='Chưa có task' image={Empty.PRESENTED_IMAGE_SIMPLE} />
										)}

										{columnTasks.map((task, index) => (
											<Draggable key={task.id} draggableId={task.id} index={index}>
												{(dragProvided) => (
													<div
														ref={dragProvided.innerRef}
														{...dragProvided.draggableProps}
														{...dragProvided.dragHandleProps}
														className='th09-task-card'
													>
														<div className='th09-task-title'>{task.name}</div>
														<div className='th09-task-description'>{task.description || 'Không có mô tả'}</div>
														<div className='th09-task-meta'>
															<Space wrap>
																<Tag color={getPriorityColor(task.priority)}>
																	Ưu tiên: {getPriorityLabel(task.priority)}
																</Tag>
																<Tag color={isTaskOverdue(task) ? 'red' : 'default'}>
																	Deadline: {moment(task.deadline, 'YYYY-MM-DD').format('DD/MM/YYYY')}
																</Tag>
															</Space>
														</div>
														<div className='th09-task-tags'>
															<Space wrap>
																{task.tags.length > 0 ? (
																	task.tags.map((tag) => <Tag key={tag}>{tag}</Tag>)
																) : (
																	<Tag>Không có tag</Tag>
																)}
															</Space>
														</div>
														<div className='th09-task-actions'>
															<Space>
																<Button type='link' onClick={() => onEditTask(task)}>
																	Sửa
																</Button>
																<Popconfirm
																	title='Bạn có chắc muốn xóa task này?'
																	onConfirm={() => onDeleteTask(task.id)}
																>
																	<Button type='link' danger>
																		Xóa
																	</Button>
																</Popconfirm>
															</Space>
														</div>
													</div>
												)}
											</Draggable>
										))}
										{provided.placeholder}
									</div>
								)}
							</Droppable>
						</div>
					);
				})}
			</div>
		</DragDropContext>
	);
};

export default KanbanTab;
