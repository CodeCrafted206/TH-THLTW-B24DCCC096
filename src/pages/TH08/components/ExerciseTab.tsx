import {
	Button,
	Card,
	Col,
	Form,
	Input,
	InputNumber,
	Modal,
	Popconfirm,
	Row,
	Select,
	Space,
	Tag,
	Typography,
} from 'antd';
import React, { useMemo, useState } from 'react';
import type { ExerciseFormValues, ExerciseItem, ExerciseDifficulty, MuscleGroup } from '../types';

interface ExerciseTabProps {
	exercises: ExerciseItem[];
	onAddExercise: (values: ExerciseFormValues) => void;
	onUpdateExercise: (id: string, values: ExerciseFormValues) => void;
	onDeleteExercise: (id: string) => void;
}

const muscleGroups: MuscleGroup[] = ['Chest', 'Back', 'Legs', 'Shoulders', 'Arms', 'Core', 'Full Body'];
const difficultyLevels: ExerciseDifficulty[] = ['Dễ', 'Trung bình', 'Khó'];

const getDifficultyColor = (difficulty: ExerciseDifficulty) => {
	if (difficulty === 'Dễ') {
		return 'green';
	}
	if (difficulty === 'Trung bình') {
		return 'gold';
	}
	return 'red';
};

const ExerciseTab: React.FC<ExerciseTabProps> = ({ exercises, onAddExercise, onUpdateExercise, onDeleteExercise }) => {
	const [searchText, setSearchText] = useState('');
	const [muscleFilter, setMuscleFilter] = useState<string>('all');
	const [difficultyFilter, setDifficultyFilter] = useState<string>('all');
	const [visible, setVisible] = useState(false);
	const [detailVisible, setDetailVisible] = useState(false);
	const [editingExercise, setEditingExercise] = useState<ExerciseItem | null>(null);
	const [selectedExercise, setSelectedExercise] = useState<ExerciseItem | null>(null);
	const [form] = Form.useForm();

	const filteredExercises = useMemo(() => {
		let list = [...exercises];

		if (searchText.trim() !== '') {
			list = list.filter((item) => item.name.toLowerCase().includes(searchText.trim().toLowerCase()));
		}

		if (muscleFilter !== 'all') {
			list = list.filter((item) => item.muscleGroup === muscleFilter);
		}

		if (difficultyFilter !== 'all') {
			list = list.filter((item) => item.difficulty === difficultyFilter);
		}

		return list;
	}, [exercises, searchText, muscleFilter, difficultyFilter]);

	const openAddModal = () => {
		setEditingExercise(null);
		form.resetFields();
		setVisible(true);
	};

	const openEditModal = (record: ExerciseItem) => {
		setEditingExercise(record);
		form.setFieldsValue(record);
		setVisible(true);
	};

	const handleSubmit = async () => {
		const values = await form.validateFields();

		if (editingExercise) {
			onUpdateExercise(editingExercise.id, values);
		} else {
			onAddExercise(values);
		}

		setVisible(false);
		setEditingExercise(null);
		form.resetFields();
	};

	return (
		<div>
			<div className='th08-toolbar'>
				<Input
					placeholder='Tìm kiếm theo tên bài tập'
					value={searchText}
					onChange={(e) => setSearchText(e.target.value)}
				/>
				<Select value={muscleFilter} onChange={setMuscleFilter}>
					<Select.Option value='all'>Tất cả nhóm cơ</Select.Option>
					{muscleGroups.map((item) => (
						<Select.Option key={item} value={item}>
							{item}
						</Select.Option>
					))}
				</Select>
				<Select value={difficultyFilter} onChange={setDifficultyFilter}>
					<Select.Option value='all'>Tất cả mức độ</Select.Option>
					{difficultyLevels.map((item) => (
						<Select.Option key={item} value={item}>
							{item}
						</Select.Option>
					))}
				</Select>
				<Button type='primary' onClick={openAddModal}>
					Thêm bài tập
				</Button>
			</div>

			<Row gutter={[16, 16]}>
				{filteredExercises.map((item) => (
					<Col xs={24} md={12} xl={8} key={item.id}>
						<Card
							title={item.name}
							hoverable
							onClick={() => {
								setSelectedExercise(item);
								setDetailVisible(true);
							}}
						>
							<div className='th08-exercise-meta'>
								<Tag color='blue'>{item.muscleGroup}</Tag>
								<Tag color={getDifficultyColor(item.difficulty)}>{item.difficulty}</Tag>
							</div>
							<Typography.Paragraph ellipsis={{ rows: 2 }}>{item.shortDescription}</Typography.Paragraph>
							<div>{item.averageCaloriesPerHour} kcal/giờ</div>
							<div className='th08-card-actions' style={{ marginTop: 12 }}>
								<Button
									type='link'
									onClick={(e) => {
										e.stopPropagation();
										openEditModal(item);
									}}
								>
									Sửa
								</Button>
								<Popconfirm
									title='Bạn có chắc muốn xóa bài tập này không?'
									onConfirm={(e) => {
										if (e) {
											e?.stopPropagation();
										}
										onDeleteExercise(item.id);
									}}
									onCancel={(e) => e?.stopPropagation()}
								>
									<Button
										danger
										type='link'
										onClick={(e) => {
											e.stopPropagation();
										}}
									>
										Xóa
									</Button>
								</Popconfirm>
							</div>
						</Card>
					</Col>
				))}
			</Row>

			<Modal
				visible={visible}
				title={editingExercise ? 'Sửa bài tập' : 'Thêm bài tập'}
				onCancel={() => {
					setVisible(false);
					setEditingExercise(null);
					form.resetFields();
				}}
				onOk={handleSubmit}
				destroyOnClose
			>
				<Form form={form} layout='vertical'>
					<Form.Item name='name' label='Tên bài tập' rules={[{ required: true, message: 'Vui lòng nhập tên bài tập' }]}>
						<Input />
					</Form.Item>
					<Form.Item
						name='muscleGroup'
						label='Nhóm cơ tác động'
						rules={[{ required: true, message: 'Vui lòng chọn nhóm cơ' }]}
					>
						<Select>
							{muscleGroups.map((item) => (
								<Select.Option key={item} value={item}>
									{item}
								</Select.Option>
							))}
						</Select>
					</Form.Item>
					<Form.Item
						name='difficulty'
						label='Mức độ khó'
						rules={[{ required: true, message: 'Vui lòng chọn mức độ khó' }]}
					>
						<Select>
							{difficultyLevels.map((item) => (
								<Select.Option key={item} value={item}>
									{item}
								</Select.Option>
							))}
						</Select>
					</Form.Item>
					<Form.Item
						name='shortDescription'
						label='Mô tả ngắn'
						rules={[{ required: true, message: 'Vui lòng nhập mô tả ngắn' }]}
					>
						<Input.TextArea rows={2} />
					</Form.Item>
					<Form.Item
						name='instructions'
						label='Hướng dẫn thực hiện'
						rules={[{ required: true, message: 'Vui lòng nhập hướng dẫn' }]}
					>
						<Input.TextArea rows={4} />
					</Form.Item>
					<Form.Item
						name='averageCaloriesPerHour'
						label='Calo đốt trung bình/giờ'
						rules={[{ required: true, message: 'Vui lòng nhập calo trung bình/giờ' }]}
					>
						<InputNumber min={1} style={{ width: '100%' }} />
					</Form.Item>
				</Form>
			</Modal>

			<Modal
				visible={detailVisible}
				title={selectedExercise?.name}
				footer={null}
				onCancel={() => {
					setDetailVisible(false);
					setSelectedExercise(null);
				}}
			>
				{selectedExercise && (
					<Space direction='vertical' style={{ width: '100%' }}>
						<div className='th08-exercise-meta'>
							<Tag color='blue'>{selectedExercise.muscleGroup}</Tag>
							<Tag color={getDifficultyColor(selectedExercise.difficulty)}>{selectedExercise.difficulty}</Tag>
						</div>
						<div>
							<Typography.Text strong>Mô tả ngắn: </Typography.Text>
							{selectedExercise.shortDescription}
						</div>
						<div>
							<Typography.Text strong>Calo đốt trung bình/giờ: </Typography.Text>
							{selectedExercise.averageCaloriesPerHour} kcal
						</div>
						<div>
							<Typography.Text strong>Hướng dẫn thực hiện: </Typography.Text>
							{selectedExercise.instructions}
						</div>
					</Space>
				)}
			</Modal>
		</div>
	);
};

export default ExerciseTab;
