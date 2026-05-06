import React, { useEffect, useMemo, useState } from 'react';
import { PageContainer } from '@ant-design/pro-layout';
import {
	Button,
	Card,
	DatePicker,
	Form,
	Input,
	InputNumber,
	Modal,
	Popconfirm,
	Select,
	Space,
	Statistic,
	Table,
	Tabs,
	Tag,
	Typography,
	message,
} from 'antd';
import type { ColumnsType } from 'antd/es/table';
import moment from 'moment';

type SubjectItem = {
	id: string;
	name: string;
};

type StudySessionItem = {
	id: string;
	subjectId: string;
	studyAt: string;
	durationHours: number;
	content: string;
	note: string;
};

type MonthlyGoalItem = {
	id: string;
	month: string;
	subjectId: string;
	targetHours: number;
};

type SubjectFormValues = {
	name: string;
};

type StudySessionFormValues = {
	subjectId: string;
	studyAt: moment.Moment;
	durationHours: number;
	content: string;
	note?: string;
};

type MonthlyGoalFormValues = {
	month: moment.Moment;
	subjectId: string;
	targetHours: number;
};

const SUBJECTS_KEY = 'th01_b2_subjects';
const SESSIONS_KEY = 'th01_b2_sessions';
const GOALS_KEY = 'th01_b2_goals';

const defaultSubjects: SubjectItem[] = [
	{ id: 'subject-math', name: 'Toán' },
	{ id: 'subject-literature', name: 'Văn' },
	{ id: 'subject-english', name: 'Anh' },
	{ id: 'subject-science', name: 'Khoa học' },
	{ id: 'subject-technology', name: 'Công nghệ' },
];

const readStorage = <T,>(key: string, fallback: T): T => {
	if (typeof window === 'undefined') {
		return fallback;
	}

	const rawValue = localStorage.getItem(key);
	if (!rawValue) {
		return fallback;
	}

	try {
		return JSON.parse(rawValue) as T;
	} catch (error) {
		return fallback;
	}
};

const TH01B2Page: React.FC = () => {
	const [subjects, setSubjects] = useState<SubjectItem[]>(() => readStorage(SUBJECTS_KEY, defaultSubjects));
	const [sessions, setSessions] = useState<StudySessionItem[]>(() => readStorage(SESSIONS_KEY, []));
	const [goals, setGoals] = useState<MonthlyGoalItem[]>(() => readStorage(GOALS_KEY, []));

	const [subjectModalOpen, setSubjectModalOpen] = useState<boolean>(false);
	const [sessionModalOpen, setSessionModalOpen] = useState<boolean>(false);
	const [goalModalOpen, setGoalModalOpen] = useState<boolean>(false);

	const [editingSubject, setEditingSubject] = useState<SubjectItem | null>(null);
	const [editingSession, setEditingSession] = useState<StudySessionItem | null>(null);
	const [editingGoal, setEditingGoal] = useState<MonthlyGoalItem | null>(null);

	const [subjectForm] = Form.useForm<SubjectFormValues>();
	const [sessionForm] = Form.useForm<StudySessionFormValues>();
	const [goalForm] = Form.useForm<MonthlyGoalFormValues>();

	useEffect(() => {
		localStorage.setItem(SUBJECTS_KEY, JSON.stringify(subjects));
	}, [subjects]);

	useEffect(() => {
		localStorage.setItem(SESSIONS_KEY, JSON.stringify(sessions));
	}, [sessions]);

	useEffect(() => {
		localStorage.setItem(GOALS_KEY, JSON.stringify(goals));
	}, [goals]);

	const subjectOptions = useMemo(() => {
		return subjects.map((item) => ({
			label: item.name,
			value: item.id,
		}));
	}, [subjects]);

	const totalStudyHours = useMemo(() => {
		return sessions.reduce((total, item) => total + item.durationHours, 0);
	}, [sessions]);

	const currentMonth = moment().format('YYYY-MM');

	const totalCurrentMonthHours = useMemo(() => {
		return sessions
			.filter((item) => moment(item.studyAt).format('YYYY-MM') === currentMonth)
			.reduce((total, item) => total + item.durationHours, 0);
	}, [currentMonth, sessions]);

	const subjectMap = useMemo(() => {
		return subjects.reduce<Record<string, string>>((result, item) => {
			result[item.id] = item.name;
			return result;
		}, {});
	}, [subjects]);

	const openCreateSubjectModal = () => {
		setEditingSubject(null);
		subjectForm.resetFields();
		setSubjectModalOpen(true);
	};

	const openEditSubjectModal = (record: SubjectItem) => {
		setEditingSubject(record);
		subjectForm.setFieldsValue({
			name: record.name,
		});
		setSubjectModalOpen(true);
	};

	const handleSubmitSubject = async () => {
		const values = await subjectForm.validateFields();
		const normalizedName = values.name.trim();

		const duplicated = subjects.some(
			(item) => item.name.trim().toLowerCase() === normalizedName.toLowerCase() && item.id !== editingSubject?.id,
		);
		if (duplicated) {
			message.error('Tên môn học đã tồn tại.');
			return;
		}

		if (editingSubject) {
			setSubjects(
				subjects.map((item) =>
					item.id === editingSubject.id
						? {
								...item,
								name: normalizedName,
						  }
						: item,
				),
			);
			message.success('Đã cập nhật môn học.');
		} else {
			setSubjects([
				...subjects,
				{
					id: `subject-${Date.now()}`,
					name: normalizedName,
				},
			]);
			message.success('Đã thêm môn học mới.');
		}

		setSubjectModalOpen(false);
		subjectForm.resetFields();
	};

	const handleDeleteSubject = (id: string) => {
		const usedBySession = sessions.some((item) => item.subjectId === id);
		const usedByGoal = goals.some((item) => item.subjectId === id);

		if (usedBySession || usedByGoal) {
			message.error('Không thể xóa môn học đang được dùng trong lịch học hoặc mục tiêu.');
			return;
		}

		setSubjects(subjects.filter((item) => item.id !== id));
		message.success('Đã xóa môn học.');
	};

	const openCreateSessionModal = () => {
		setEditingSession(null);
		sessionForm.resetFields();
		if (subjectOptions.length > 0) {
			sessionForm.setFieldsValue({
				subjectId: subjectOptions[0].value,
				studyAt: moment(),
				durationHours: 1,
			});
		}
		setSessionModalOpen(true);
	};

	const openEditSessionModal = (record: StudySessionItem) => {
		setEditingSession(record);
		sessionForm.setFieldsValue({
			subjectId: record.subjectId,
			studyAt: moment(record.studyAt),
			durationHours: record.durationHours,
			content: record.content,
			note: record.note,
		});
		setSessionModalOpen(true);
	};

	const handleSubmitSession = async () => {
		if (subjects.length === 0) {
			message.error('Hãy thêm ít nhất một môn học trước khi tạo lịch học.');
			return;
		}

		const values = await sessionForm.validateFields();
		const nextItem: Omit<StudySessionItem, 'id'> = {
			subjectId: values.subjectId,
			studyAt: values.studyAt.toISOString(),
			durationHours: values.durationHours,
			content: values.content.trim(),
			note: values.note?.trim() || '',
		};

		if (editingSession) {
			setSessions(
				sessions.map((item) =>
					item.id === editingSession.id
						? {
								...item,
								...nextItem,
						  }
						: item,
				),
			);
			message.success('Đã cập nhật lịch học.');
		} else {
			setSessions([
				...sessions,
				{
					id: `session-${Date.now()}`,
					...nextItem,
				},
			]);
			message.success('Đã thêm lịch học.');
		}

		setSessionModalOpen(false);
		sessionForm.resetFields();
	};

	const handleDeleteSession = (id: string) => {
		setSessions(sessions.filter((item) => item.id !== id));
		message.success('Đã xóa lịch học.');
	};

	const openCreateGoalModal = () => {
		setEditingGoal(null);
		goalForm.resetFields();
		goalForm.setFieldsValue({
			month: moment(),
			subjectId: 'all',
			targetHours: 10,
		});
		setGoalModalOpen(true);
	};

	const openEditGoalModal = (record: MonthlyGoalItem) => {
		setEditingGoal(record);
		goalForm.setFieldsValue({
			month: moment(record.month, 'YYYY-MM'),
			subjectId: record.subjectId,
			targetHours: record.targetHours,
		});
		setGoalModalOpen(true);
	};

	const handleSubmitGoal = async () => {
		const values = await goalForm.validateFields();
		const nextMonth = values.month.format('YYYY-MM');
		const nextGoal: Omit<MonthlyGoalItem, 'id'> = {
			month: nextMonth,
			subjectId: values.subjectId,
			targetHours: values.targetHours,
		};

		const duplicated = goals.some(
			(item) => item.month === nextMonth && item.subjectId === values.subjectId && item.id !== editingGoal?.id,
		);
		if (duplicated) {
			message.error('Mục tiêu của tháng này đã tồn tại.');
			return;
		}

		if (editingGoal) {
			setGoals(
				goals.map((item) =>
					item.id === editingGoal.id
						? {
								...item,
								...nextGoal,
						  }
						: item,
				),
			);
			message.success('Đã cập nhật mục tiêu học tập.');
		} else {
			setGoals([
				...goals,
				{
					id: `goal-${Date.now()}`,
					...nextGoal,
				},
			]);
			message.success('Đã thêm mục tiêu học tập.');
		}

		setGoalModalOpen(false);
		goalForm.resetFields();
	};

	const handleDeleteGoal = (id: string) => {
		setGoals(goals.filter((item) => item.id !== id));
		message.success('Đã xóa mục tiêu học tập.');
	};

	const subjectColumns: ColumnsType<SubjectItem> = [
		{
			title: 'Tên môn học',
			dataIndex: 'name',
			key: 'name',
		},
		{
			title: 'Thao tác',
			key: 'actions',
			render: (_, record) => (
				<Space>
					<Button type='link' onClick={() => openEditSubjectModal(record)}>
						Sửa
					</Button>
					<Popconfirm title='Xóa môn học này?' onConfirm={() => handleDeleteSubject(record.id)}>
						<Button type='link' danger>
							Xóa
						</Button>
					</Popconfirm>
				</Space>
			),
		},
	];

	const sessionColumns: ColumnsType<StudySessionItem> = [
		{
			title: 'Tên môn',
			dataIndex: 'subjectId',
			key: 'subjectId',
			render: (value: string) => subjectMap[value] || 'Không xác định',
		},
		{
			title: 'Ngày giờ học',
			dataIndex: 'studyAt',
			key: 'studyAt',
			render: (value: string) => moment(value).format('DD/MM/YYYY HH:mm'),
		},
		{
			title: 'Thời lượng',
			dataIndex: 'durationHours',
			key: 'durationHours',
			render: (value: number) => `${value} giờ`,
		},
		{
			title: 'Nội dung đã học',
			dataIndex: 'content',
			key: 'content',
		},
		{
			title: 'Ghi chú',
			dataIndex: 'note',
			key: 'note',
			render: (value: string) => value || '-',
		},
		{
			title: 'Thao tác',
			key: 'actions',
			render: (_, record) => (
				<Space>
					<Button type='link' onClick={() => openEditSessionModal(record)}>
						Sửa
					</Button>
					<Popconfirm title='Xóa lịch học này?' onConfirm={() => handleDeleteSession(record.id)}>
						<Button type='link' danger>
							Xóa
						</Button>
					</Popconfirm>
				</Space>
			),
		},
	];

	const goalColumns: ColumnsType<MonthlyGoalItem> = [
		{
			title: 'Tháng',
			dataIndex: 'month',
			key: 'month',
			render: (value: string) => moment(value, 'YYYY-MM').format('MM/YYYY'),
		},
		{
			title: 'Mục tiêu cho',
			dataIndex: 'subjectId',
			key: 'subjectId',
			render: (value: string) => (value === 'all' ? 'Tổng thời lượng học' : subjectMap[value] || 'Không xác định'),
		},
		{
			title: 'Mục tiêu',
			dataIndex: 'targetHours',
			key: 'targetHours',
			render: (value: number) => `${value} giờ`,
		},
		{
			title: 'Đã học',
			key: 'completedHours',
			render: (_, record) => {
				const completedHours = sessions
					.filter((item) => moment(item.studyAt).format('YYYY-MM') === record.month)
					.filter((item) => record.subjectId === 'all' || item.subjectId === record.subjectId)
					.reduce((total, item) => total + item.durationHours, 0);
				return `${completedHours} giờ`;
			},
		},
		{
			title: 'Trạng thái',
			key: 'status',
			render: (_, record) => {
				const completedHours = sessions
					.filter((item) => moment(item.studyAt).format('YYYY-MM') === record.month)
					.filter((item) => record.subjectId === 'all' || item.subjectId === record.subjectId)
					.reduce((total, item) => total + item.durationHours, 0);

				return completedHours >= record.targetHours ? (
					<Tag color='success'>Hoàn thành</Tag>
				) : (
					<Tag color='warning'>Chưa đạt</Tag>
				);
			},
		},
		{
			title: 'Thao tác',
			key: 'actions',
			render: (_, record) => (
				<Space>
					<Button type='link' onClick={() => openEditGoalModal(record)}>
						Sửa
					</Button>
					<Popconfirm title='Xóa mục tiêu này?' onConfirm={() => handleDeleteGoal(record.id)}>
						<Button type='link' danger>
							Xóa
						</Button>
					</Popconfirm>
				</Space>
			),
		},
	];

	return (
		<PageContainer
			title='TH01 - Bài 2: Quản lý tiến độ học tập'
			content='Ứng dụng quản lý môn học, lịch học và mục tiêu học tập hàng tháng bằng localStorage.'
		>
			<Space direction='vertical' size='large' style={{ width: '100%' }}>
				<Space size='large' wrap>
					<Statistic title='Số môn học' value={subjects.length} />
					<Statistic title='Tổng số lịch học' value={sessions.length} />
					<Statistic title='Tổng giờ học tháng này' value={totalCurrentMonthHours} suffix='giờ' />
					<Statistic title='Tổng giờ học đã lưu' value={totalStudyHours} suffix='giờ' />
				</Space>

				<Tabs defaultActiveKey='subjects'>
					<Tabs.TabPane key='subjects' tab='Danh mục môn học'>
						<Card
							title='Quản lý danh mục môn học'
							extra={
								<Button type='primary' onClick={openCreateSubjectModal}>
									Thêm môn học
								</Button>
							}
						>
							<Table rowKey='id' columns={subjectColumns} dataSource={subjects} pagination={false} />
						</Card>
					</Tabs.TabPane>

					<Tabs.TabPane key='sessions' tab='Tiến độ học tập'>
						<Card
							title='Quản lý lịch học'
							extra={
								<Button type='primary' onClick={openCreateSessionModal} disabled={subjects.length === 0}>
									Thêm lịch học
								</Button>
							}
						>
							{subjects.length === 0 ? (
								<Typography.Text type='warning'>Bạn cần tạo môn học trước khi thêm lịch học.</Typography.Text>
							) : (
								<Table
									rowKey='id'
									columns={sessionColumns}
									dataSource={[...sessions].sort((a, b) => moment(b.studyAt).valueOf() - moment(a.studyAt).valueOf())}
								/>
							)}
						</Card>
					</Tabs.TabPane>

					<Tabs.TabPane key='goals' tab='Mục tiêu hàng tháng'>
						<Card
							title='Thiết lập mục tiêu học tập hàng tháng'
							extra={
								<Button type='primary' onClick={openCreateGoalModal}>
									Thêm mục tiêu
								</Button>
							}
						>
							<Table
								rowKey='id'
								columns={goalColumns}
								dataSource={[...goals].sort((a, b) => b.month.localeCompare(a.month))}
							/>
						</Card>
					</Tabs.TabPane>
				</Tabs>
			</Space>

			<Modal
				title={editingSubject ? 'Sửa môn học' : 'Thêm môn học'}
				visible={subjectModalOpen}
				onCancel={() => setSubjectModalOpen(false)}
				onOk={handleSubmitSubject}
				destroyOnClose
			>
				<Form form={subjectForm} layout='vertical'>
					<Form.Item
						name='name'
						label='Tên môn học'
						rules={[{ required: true, message: 'Vui lòng nhập tên môn học.' }]}
					>
						<Input placeholder='Ví dụ: Toán, Văn, Anh...' />
					</Form.Item>
				</Form>
			</Modal>

			<Modal
				title={editingSession ? 'Sửa lịch học' : 'Thêm lịch học'}
				visible={sessionModalOpen}
				onCancel={() => setSessionModalOpen(false)}
				onOk={handleSubmitSession}
				destroyOnClose
			>
				<Form form={sessionForm} layout='vertical'>
					<Form.Item name='subjectId' label='Tên môn' rules={[{ required: true, message: 'Vui lòng chọn môn học.' }]}>
						<Select options={subjectOptions} placeholder='Chọn môn học' />
					</Form.Item>
					<Form.Item
						name='studyAt'
						label='Ngày giờ học'
						rules={[{ required: true, message: 'Vui lòng chọn ngày giờ học.' }]}
					>
						<DatePicker showTime format='DD/MM/YYYY HH:mm' style={{ width: '100%' }} />
					</Form.Item>
					<Form.Item
						name='durationHours'
						label='Thời lượng học'
						rules={[{ required: true, message: 'Vui lòng nhập thời lượng học.' }]}
					>
						<InputNumber min={0.5} step={0.5} style={{ width: '100%' }} addonAfter='giờ' />
					</Form.Item>
					<Form.Item
						name='content'
						label='Nội dung đã học'
						rules={[{ required: true, message: 'Vui lòng nhập nội dung đã học.' }]}
					>
						<Input.TextArea rows={3} placeholder='Ví dụ: Học chương 1, luyện đề, ôn từ vựng...' />
					</Form.Item>
					<Form.Item name='note' label='Ghi chú'>
						<Input.TextArea rows={2} placeholder='Ghi chú thêm nếu có' />
					</Form.Item>
				</Form>
			</Modal>

			<Modal
				title={editingGoal ? 'Sửa mục tiêu học tập' : 'Thêm mục tiêu học tập'}
				visible={goalModalOpen}
				onCancel={() => setGoalModalOpen(false)}
				onOk={handleSubmitGoal}
				destroyOnClose
			>
				<Form form={goalForm} layout='vertical'>
					<Form.Item name='month' label='Tháng' rules={[{ required: true, message: 'Vui lòng chọn tháng.' }]}>
						<DatePicker picker='month' format='MM/YYYY' style={{ width: '100%' }} />
					</Form.Item>
					<Form.Item
						name='subjectId'
						label='Đối tượng mục tiêu'
						rules={[{ required: true, message: 'Vui lòng chọn đối tượng mục tiêu.' }]}
					>
						<Select options={[{ label: 'Tổng thời lượng học trong tháng', value: 'all' }, ...subjectOptions]} />
					</Form.Item>
					<Form.Item
						name='targetHours'
						label='Mục tiêu thời lượng'
						rules={[{ required: true, message: 'Vui lòng nhập số giờ mục tiêu.' }]}
					>
						<InputNumber min={1} style={{ width: '100%' }} addonAfter='giờ' />
					</Form.Item>
				</Form>
			</Modal>
		</PageContainer>
	);
};

export default TH01B2Page;
