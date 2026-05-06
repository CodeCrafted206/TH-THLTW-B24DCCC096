import React, { useMemo, useState } from 'react';
import { PageContainer } from '@ant-design/pro-layout';
import {
	Button,
	Card,
	Descriptions,
	Form,
	Input,
	InputNumber,
	Modal,
	Popconfirm,
	Select,
	Space,
	Table,
	Tabs,
	Tag,
	Typography,
	message,
} from 'antd';
import type { ColumnsType } from 'antd/es/table';

type DifficultyLevel = 'Dễ' | 'Trung bình' | 'Khó' | 'Rất khó';

type KnowledgeBlockItem = {
	id: string;
	name: string;
};

type SubjectItem = {
	id: string;
	code: string;
	name: string;
	credits: number;
};

type QuestionItem = {
	id: string;
	code: string;
	subjectId: string;
	content: string;
	difficulty: DifficultyLevel;
	blockId: string;
};

type StructureRequirementItem = {
	id: string;
	blockId: string;
	difficulty: DifficultyLevel;
	quantity: number;
};

type ExamStructureItem = {
	id: string;
	name: string;
	subjectId: string;
	requirements: StructureRequirementItem[];
};

type GeneratedExamItem = {
	id: string;
	name: string;
	subjectId: string;
	structureId: string;
	questionIds: string[];
};

type BlockFormValues = {
	name: string;
};

type SubjectFormValues = {
	code: string;
	name: string;
	credits: number;
};

type QuestionFormValues = {
	code: string;
	subjectId: string;
	content: string;
	difficulty: DifficultyLevel;
	blockId: string;
};

type StructureFormValues = {
	name: string;
	subjectId: string;
};

type RequirementFormValues = {
	blockId: string;
	difficulty: DifficultyLevel;
	quantity: number;
};

const difficulties: DifficultyLevel[] = ['Dễ', 'Trung bình', 'Khó', 'Rất khó'];

const initialBlocks: KnowledgeBlockItem[] = [
	{ id: 'block-1', name: 'Tổng quan' },
	{ id: 'block-2', name: 'Chuyên sâu' },
];

const initialSubjects: SubjectItem[] = [
	{ id: 'subject-1', code: 'INT101', name: 'Nhập môn CNTT', credits: 3 },
	{ id: 'subject-2', code: 'WEB201', name: 'Lập trình Web', credits: 4 },
];

const initialQuestions: QuestionItem[] = [
	{
		id: 'question-1',
		code: 'Q001',
		subjectId: 'subject-1',
		content: 'Trình bày khái niệm hệ thống thông tin.',
		difficulty: 'Dễ',
		blockId: 'block-1',
	},
	{
		id: 'question-2',
		code: 'Q002',
		subjectId: 'subject-1',
		content: 'Phân tích vai trò của phần mềm hệ thống.',
		difficulty: 'Trung bình',
		blockId: 'block-1',
	},
	{
		id: 'question-3',
		code: 'Q003',
		subjectId: 'subject-1',
		content: 'So sánh các mô hình xử lý dữ liệu hiện đại.',
		difficulty: 'Khó',
		blockId: 'block-2',
	},
	{
		id: 'question-4',
		code: 'Q004',
		subjectId: 'subject-2',
		content: 'Trình bày quy trình xây dựng giao diện web.',
		difficulty: 'Dễ',
		blockId: 'block-1',
	},
	{
		id: 'question-5',
		code: 'Q005',
		subjectId: 'subject-2',
		content: 'Phân tích cơ chế quản lý trạng thái trong ứng dụng React.',
		difficulty: 'Khó',
		blockId: 'block-2',
	},
	{
		id: 'question-6',
		code: 'Q006',
		subjectId: 'subject-2',
		content: 'Đề xuất giải pháp tối ưu hiệu năng cho ứng dụng web lớn.',
		difficulty: 'Rất khó',
		blockId: 'block-2',
	},
];

const TH02B2Page: React.FC = () => {
	const [blocks, setBlocks] = useState<KnowledgeBlockItem[]>(initialBlocks);
	const [subjects, setSubjects] = useState<SubjectItem[]>(initialSubjects);
	const [questions, setQuestions] = useState<QuestionItem[]>(initialQuestions);
	const [structures, setStructures] = useState<ExamStructureItem[]>([]);
	const [generatedExams, setGeneratedExams] = useState<GeneratedExamItem[]>([]);

	const [blockModalOpen, setBlockModalOpen] = useState<boolean>(false);
	const [subjectModalOpen, setSubjectModalOpen] = useState<boolean>(false);
	const [questionModalOpen, setQuestionModalOpen] = useState<boolean>(false);
	const [structureModalOpen, setStructureModalOpen] = useState<boolean>(false);
	const [editingBlock, setEditingBlock] = useState<KnowledgeBlockItem | null>(null);
	const [editingSubject, setEditingSubject] = useState<SubjectItem | null>(null);
	const [editingQuestion, setEditingQuestion] = useState<QuestionItem | null>(null);

	const [blockForm] = Form.useForm<BlockFormValues>();
	const [subjectForm] = Form.useForm<SubjectFormValues>();
	const [questionForm] = Form.useForm<QuestionFormValues>();
	const [structureForm] = Form.useForm<StructureFormValues>();
	const [requirementForm] = Form.useForm<RequirementFormValues>();

	const [questionKeyword, setQuestionKeyword] = useState<string>('');
	const [questionSubjectFilter, setQuestionSubjectFilter] = useState<string | undefined>();
	const [questionDifficultyFilter, setQuestionDifficultyFilter] = useState<DifficultyLevel | undefined>();
	const [questionBlockFilter, setQuestionBlockFilter] = useState<string | undefined>();

	const [selectedStructureSubjectId, setSelectedStructureSubjectId] = useState<string | undefined>();
	const [currentRequirements, setCurrentRequirements] = useState<StructureRequirementItem[]>([]);
	const [selectedStructureForGenerate, setSelectedStructureForGenerate] = useState<string | undefined>();

	const blockMap = useMemo(() => {
		return blocks.reduce<Record<string, string>>((result, item) => {
			result[item.id] = item.name;
			return result;
		}, {});
	}, [blocks]);

	const subjectMap = useMemo(() => {
		return subjects.reduce<Record<string, string>>((result, item) => {
			result[item.id] = `${item.code} - ${item.name}`;
			return result;
		}, {});
	}, [subjects]);

	const filteredQuestions = useMemo(() => {
		return questions.filter((item) => {
			const matchKeyword =
				questionKeyword.trim() === '' ||
				item.code.toLowerCase().includes(questionKeyword.trim().toLowerCase()) ||
				item.content.toLowerCase().includes(questionKeyword.trim().toLowerCase());
			const matchSubject = !questionSubjectFilter || item.subjectId === questionSubjectFilter;
			const matchDifficulty = !questionDifficultyFilter || item.difficulty === questionDifficultyFilter;
			const matchBlock = !questionBlockFilter || item.blockId === questionBlockFilter;
			return matchKeyword && matchSubject && matchDifficulty && matchBlock;
		});
	}, [questionBlockFilter, questionDifficultyFilter, questionKeyword, questionSubjectFilter, questions]);

	const selectedStructure = useMemo(() => {
		return structures.find((item) => item.id === selectedStructureForGenerate);
	}, [selectedStructureForGenerate, structures]);

	const getQuestionsByIds = (ids: string[]) => {
		return ids
			.map((id) => questions.find((item) => item.id === id))
			.filter((item): item is QuestionItem => Boolean(item));
	};

	const openCreateBlockModal = () => {
		setEditingBlock(null);
		blockForm.resetFields();
		setBlockModalOpen(true);
	};

	const openEditBlockModal = (record: KnowledgeBlockItem) => {
		setEditingBlock(record);
		blockForm.setFieldsValue({ name: record.name });
		setBlockModalOpen(true);
	};

	const handleSubmitBlock = async () => {
		const values = await blockForm.validateFields();
		if (editingBlock) {
			setBlocks(blocks.map((item) => (item.id === editingBlock.id ? { ...item, name: values.name.trim() } : item)));
			message.success('Đã cập nhật khối kiến thức.');
		} else {
			setBlocks([...blocks, { id: `block-${Date.now()}`, name: values.name.trim() }]);
			message.success('Đã thêm khối kiến thức.');
		}
		setBlockModalOpen(false);
		blockForm.resetFields();
	};

	const handleDeleteBlock = (id: string) => {
		const used =
			questions.some((item) => item.blockId === id) || currentRequirements.some((item) => item.blockId === id);
		if (used) {
			message.error('Không thể xóa vì khối kiến thức đang được sử dụng.');
			return;
		}
		setBlocks(blocks.filter((item) => item.id !== id));
		message.success('Đã xóa khối kiến thức.');
	};

	const openCreateSubjectModal = () => {
		setEditingSubject(null);
		subjectForm.resetFields();
		setSubjectModalOpen(true);
	};

	const openEditSubjectModal = (record: SubjectItem) => {
		setEditingSubject(record);
		subjectForm.setFieldsValue(record);
		setSubjectModalOpen(true);
	};

	const handleSubmitSubject = async () => {
		const values = await subjectForm.validateFields();
		if (editingSubject) {
			setSubjects(subjects.map((item) => (item.id === editingSubject.id ? { ...item, ...values } : item)));
			message.success('Đã cập nhật môn học.');
		} else {
			setSubjects([...subjects, { id: `subject-${Date.now()}`, ...values }]);
			message.success('Đã thêm môn học.');
		}
		setSubjectModalOpen(false);
		subjectForm.resetFields();
	};

	const handleDeleteSubject = (id: string) => {
		const used = questions.some((item) => item.subjectId === id) || structures.some((item) => item.subjectId === id);
		if (used) {
			message.error('Không thể xóa vì môn học đang được sử dụng.');
			return;
		}
		setSubjects(subjects.filter((item) => item.id !== id));
		message.success('Đã xóa môn học.');
	};

	const openCreateQuestionModal = () => {
		setEditingQuestion(null);
		questionForm.resetFields();
		if (subjects[0] && blocks[0]) {
			questionForm.setFieldsValue({
				subjectId: subjects[0].id,
				blockId: blocks[0].id,
				difficulty: 'Dễ',
			});
		}
		setQuestionModalOpen(true);
	};

	const openEditQuestionModal = (record: QuestionItem) => {
		setEditingQuestion(record);
		questionForm.setFieldsValue(record);
		setQuestionModalOpen(true);
	};

	const handleSubmitQuestion = async () => {
		if (subjects.length === 0 || blocks.length === 0) {
			message.error('Cần có ít nhất một môn học và một khối kiến thức trước khi thêm câu hỏi.');
			return;
		}
		const values = await questionForm.validateFields();
		const nextQuestion = {
			...values,
			code: values.code.trim(),
			content: values.content.trim(),
		};
		if (editingQuestion) {
			setQuestions(questions.map((item) => (item.id === editingQuestion.id ? { ...item, ...nextQuestion } : item)));
			message.success('Đã cập nhật câu hỏi.');
		} else {
			setQuestions([...questions, { id: `question-${Date.now()}`, ...nextQuestion }]);
			message.success('Đã thêm câu hỏi.');
		}
		setQuestionModalOpen(false);
		questionForm.resetFields();
	};

	const handleDeleteQuestion = (id: string) => {
		const used = generatedExams.some((exam) => exam.questionIds.includes(id));
		if (used) {
			message.error('Không thể xóa vì câu hỏi đã nằm trong đề thi đã tạo.');
			return;
		}
		setQuestions(questions.filter((item) => item.id !== id));
		message.success('Đã xóa câu hỏi.');
	};

	const openStructureModal = () => {
		if (subjects.length === 0) {
			message.error('Hãy tạo môn học trước khi lưu cấu trúc đề.');
			return;
		}
		setSelectedStructureSubjectId(subjects[0].id);
		setCurrentRequirements([]);
		structureForm.resetFields();
		structureForm.setFieldsValue({ subjectId: subjects[0].id });
		setStructureModalOpen(true);
	};

	const handleAddRequirement = async () => {
		if (blocks.length === 0) {
			message.error('Hãy tạo khối kiến thức trước khi thêm yêu cầu.');
			return;
		}
		const values = await requirementForm.validateFields();
		setCurrentRequirements([
			...currentRequirements,
			{
				id: `req-${Date.now()}`,
				blockId: values.blockId,
				difficulty: values.difficulty,
				quantity: values.quantity,
			},
		]);
		requirementForm.resetFields();
	};

	const handleRemoveRequirement = (id: string) => {
		setCurrentRequirements(currentRequirements.filter((item) => item.id !== id));
	};

	const handleSaveStructure = async () => {
		const values = await structureForm.validateFields();
		if (currentRequirements.length === 0) {
			message.error('Cấu trúc đề phải có ít nhất một yêu cầu.');
			return;
		}
		setStructures([
			...structures,
			{
				id: `structure-${Date.now()}`,
				name: values.name.trim(),
				subjectId: values.subjectId,
				requirements: currentRequirements,
			},
		]);
		setStructureModalOpen(false);
		setCurrentRequirements([]);
		structureForm.resetFields();
		requirementForm.resetFields();
		message.success('Đã lưu cấu trúc đề thi.');
	};

	const handleDeleteStructure = (id: string) => {
		const used = generatedExams.some((item) => item.structureId === id);
		if (used) {
			message.error('Không thể xóa vì cấu trúc này đã dùng để tạo đề thi.');
			return;
		}
		setStructures(structures.filter((item) => item.id !== id));
		if (selectedStructureForGenerate === id) {
			setSelectedStructureForGenerate(undefined);
		}
		message.success('Đã xóa cấu trúc đề thi.');
	};

	const handleGenerateExam = () => {
		if (!selectedStructure) {
			message.error('Vui lòng chọn cấu trúc đề thi.');
			return;
		}

		const selectedQuestionIds: string[] = [];

		for (let i = 0; i < selectedStructure.requirements.length; i += 1) {
			const requirement = selectedStructure.requirements[i];
			const matchedQuestions = questions.filter(
				(item) =>
					item.subjectId === selectedStructure.subjectId &&
					item.blockId === requirement.blockId &&
					item.difficulty === requirement.difficulty &&
					!selectedQuestionIds.includes(item.id),
			);

			if (matchedQuestions.length < requirement.quantity) {
				message.error(`Không đủ câu hỏi cho khối "${blockMap[requirement.blockId]}", mức "${requirement.difficulty}".`);
				return;
			}

			for (let j = 0; j < requirement.quantity; j += 1) {
				selectedQuestionIds.push(matchedQuestions[j].id);
			}
		}

		setGeneratedExams([
			...generatedExams,
			{
				id: `exam-${Date.now()}`,
				name: `Đề thi ${subjectMap[selectedStructure.subjectId]} - ${generatedExams.length + 1}`,
				subjectId: selectedStructure.subjectId,
				structureId: selectedStructure.id,
				questionIds: selectedQuestionIds,
			},
		]);
		message.success('Đã tạo và lưu đề thi.');
	};

	const handleDeleteExam = (id: string) => {
		setGeneratedExams(generatedExams.filter((item) => item.id !== id));
		message.success('Đã xóa đề thi.');
	};

	const blockColumns: ColumnsType<KnowledgeBlockItem> = [
		{ title: 'Tên khối kiến thức', dataIndex: 'name', key: 'name' },
		{
			title: 'Thao tác',
			key: 'action',
			render: (_, record) => (
				<Space>
					<Button type='link' onClick={() => openEditBlockModal(record)}>
						Sửa
					</Button>
					<Popconfirm title='Xóa khối kiến thức này?' onConfirm={() => handleDeleteBlock(record.id)}>
						<Button type='link' danger>
							Xóa
						</Button>
					</Popconfirm>
				</Space>
			),
		},
	];

	const subjectColumns: ColumnsType<SubjectItem> = [
		{ title: 'Mã môn', dataIndex: 'code', key: 'code' },
		{ title: 'Tên môn học', dataIndex: 'name', key: 'name' },
		{ title: 'Số tín chỉ', dataIndex: 'credits', key: 'credits' },
		{
			title: 'Thao tác',
			key: 'action',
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

	const questionColumns: ColumnsType<QuestionItem> = [
		{ title: 'Mã câu hỏi', dataIndex: 'code', key: 'code' },
		{
			title: 'Môn học',
			dataIndex: 'subjectId',
			key: 'subjectId',
			render: (value: string) => subjectMap[value] || '',
		},
		{
			title: 'Nội dung câu hỏi',
			dataIndex: 'content',
			key: 'content',
		},
		{
			title: 'Mức độ khó',
			dataIndex: 'difficulty',
			key: 'difficulty',
			render: (value: DifficultyLevel) => <Tag color='blue'>{value}</Tag>,
		},
		{
			title: 'Khối kiến thức',
			dataIndex: 'blockId',
			key: 'blockId',
			render: (value: string) => blockMap[value] || '',
		},
		{
			title: 'Thao tác',
			key: 'action',
			render: (_, record) => (
				<Space>
					<Button type='link' onClick={() => openEditQuestionModal(record)}>
						Sửa
					</Button>
					<Popconfirm title='Xóa câu hỏi này?' onConfirm={() => handleDeleteQuestion(record.id)}>
						<Button type='link' danger>
							Xóa
						</Button>
					</Popconfirm>
				</Space>
			),
		},
	];

	const structureColumns: ColumnsType<ExamStructureItem> = [
		{ title: 'Tên cấu trúc đề', dataIndex: 'name', key: 'name' },
		{
			title: 'Môn học',
			dataIndex: 'subjectId',
			key: 'subjectId',
			render: (value: string) => subjectMap[value] || '',
		},
		{
			title: 'Yêu cầu',
			key: 'requirements',
			render: (_, record) => (
				<Space wrap>
					{record.requirements.map((item) => (
						<Tag key={item.id}>
							{blockMap[item.blockId]} - {item.difficulty} - {item.quantity} câu
						</Tag>
					))}
				</Space>
			),
		},
		{
			title: 'Thao tác',
			key: 'action',
			render: (_, record) => (
				<Popconfirm title='Xóa cấu trúc đề này?' onConfirm={() => handleDeleteStructure(record.id)}>
					<Button type='link' danger>
						Xóa
					</Button>
				</Popconfirm>
			),
		},
	];

	const examColumns: ColumnsType<GeneratedExamItem> = [
		{ title: 'Tên đề thi', dataIndex: 'name', key: 'name' },
		{
			title: 'Môn học',
			dataIndex: 'subjectId',
			key: 'subjectId',
			render: (value: string) => subjectMap[value] || '',
		},
		{
			title: 'Cấu trúc',
			dataIndex: 'structureId',
			key: 'structureId',
			render: (value: string) => structures.find((item) => item.id === value)?.name || '',
		},
		{
			title: 'Số câu',
			key: 'count',
			render: (_, record) => record.questionIds.length,
		},
		{
			title: 'Thao tác',
			key: 'action',
			render: (_, record) => (
				<Popconfirm title='Xóa đề thi này?' onConfirm={() => handleDeleteExam(record.id)}>
					<Button type='link' danger>
						Xóa
					</Button>
				</Popconfirm>
			),
		},
	];

	return (
		<PageContainer
			title='TH02 - Bài 2: Quản lý ngân hàng câu hỏi tự luận'
			content='Quản lý khối kiến thức, môn học, ngân hàng câu hỏi và tạo đề thi theo cấu trúc.'
		>
			<Tabs defaultActiveKey='blocks'>
				<Tabs.TabPane key='blocks' tab='Khối kiến thức'>
					<Card
						title='Danh mục khối kiến thức'
						extra={
							<Button type='primary' onClick={openCreateBlockModal}>
								Thêm khối kiến thức
							</Button>
						}
					>
						<Table rowKey='id' columns={blockColumns} dataSource={blocks} pagination={false} />
					</Card>
				</Tabs.TabPane>

				<Tabs.TabPane key='subjects' tab='Môn học'>
					<Card
						title='Danh mục môn học'
						extra={
							<Button type='primary' onClick={openCreateSubjectModal}>
								Thêm môn học
							</Button>
						}
					>
						<Table rowKey='id' columns={subjectColumns} dataSource={subjects} pagination={false} />
					</Card>
				</Tabs.TabPane>

				<Tabs.TabPane key='questions' tab='Câu hỏi'>
					<Card
						title='Quản lý câu hỏi tự luận'
						extra={
							<Button type='primary' onClick={openCreateQuestionModal}>
								Thêm câu hỏi
							</Button>
						}
					>
						<Space wrap style={{ marginBottom: 16 }}>
							<Input
								placeholder='Tìm theo mã hoặc nội dung'
								value={questionKeyword}
								onChange={(event) => setQuestionKeyword(event.target.value)}
								style={{ width: 240 }}
							/>
							<Select
								allowClear
								placeholder='Lọc theo môn học'
								style={{ width: 220 }}
								value={questionSubjectFilter}
								onChange={setQuestionSubjectFilter}
								options={subjects.map((item) => ({
									label: `${item.code} - ${item.name}`,
									value: item.id,
								}))}
							/>
							<Select
								allowClear
								placeholder='Lọc theo mức độ'
								style={{ width: 180 }}
								value={questionDifficultyFilter}
								onChange={setQuestionDifficultyFilter}
								options={difficulties.map((item) => ({ label: item, value: item }))}
							/>
							<Select
								allowClear
								placeholder='Lọc theo khối kiến thức'
								style={{ width: 220 }}
								value={questionBlockFilter}
								onChange={setQuestionBlockFilter}
								options={blocks.map((item) => ({ label: item.name, value: item.id }))}
							/>
						</Space>
						<Table rowKey='id' columns={questionColumns} dataSource={filteredQuestions} />
					</Card>
				</Tabs.TabPane>

				<Tabs.TabPane key='exams' tab='Đề thi'>
					<Space direction='vertical' size='large' style={{ width: '100%' }}>
						<Card
							title='Lưu cấu trúc đề thi'
							extra={
								<Button type='primary' onClick={openStructureModal}>
									Tạo cấu trúc đề
								</Button>
							}
						>
							<Table rowKey='id' columns={structureColumns} dataSource={structures} />
						</Card>

						<Card title='Tạo đề thi theo cấu trúc'>
							<Space direction='vertical' style={{ width: '100%' }}>
								<Select
									placeholder='Chọn cấu trúc đề thi'
									value={selectedStructureForGenerate}
									onChange={setSelectedStructureForGenerate}
									options={structures.map((item) => ({
										label: `${item.name} - ${subjectMap[item.subjectId]}`,
										value: item.id,
									}))}
									style={{ width: 360 }}
								/>
								{selectedStructure ? (
									<Descriptions bordered column={1} size='small'>
										<Descriptions.Item label='Môn học'>{subjectMap[selectedStructure.subjectId]}</Descriptions.Item>
										<Descriptions.Item label='Yêu cầu'>
											<Space wrap>
												{selectedStructure.requirements.map((item) => (
													<Tag key={item.id}>
														{blockMap[item.blockId]} - {item.difficulty} - {item.quantity} câu
													</Tag>
												))}
											</Space>
										</Descriptions.Item>
									</Descriptions>
								) : null}
								<Button type='primary' onClick={handleGenerateExam} disabled={!selectedStructure}>
									Tạo đề thi tự động
								</Button>
							</Space>
						</Card>

						<Card title='Lưu trữ đề thi'>
							<Table
								rowKey='id'
								columns={examColumns}
								dataSource={generatedExams}
								expandable={{
									expandedRowRender: (record) => {
										const examQuestions = getQuestionsByIds(record.questionIds);
										return (
											<Space direction='vertical'>
												{examQuestions.map((item, index) => (
													<Card key={item.id} size='small'>
														<Typography.Text strong>
															Câu {index + 1}: {item.code}
														</Typography.Text>
														<div>{item.content}</div>
														<Space wrap style={{ marginTop: 8 }}>
															<Tag>{item.difficulty}</Tag>
															<Tag>{blockMap[item.blockId]}</Tag>
														</Space>
													</Card>
												))}
											</Space>
										);
									},
								}}
							/>
						</Card>
					</Space>
				</Tabs.TabPane>
			</Tabs>

			<Modal
				title={editingBlock ? 'Sửa khối kiến thức' : 'Thêm khối kiến thức'}
				visible={blockModalOpen}
				onCancel={() => setBlockModalOpen(false)}
				onOk={handleSubmitBlock}
				destroyOnClose
			>
				<Form form={blockForm} layout='vertical'>
					<Form.Item
						name='name'
						label='Tên khối kiến thức'
						rules={[{ required: true, message: 'Vui lòng nhập tên khối kiến thức.' }]}
					>
						<Input />
					</Form.Item>
				</Form>
			</Modal>

			<Modal
				title={editingSubject ? 'Sửa môn học' : 'Thêm môn học'}
				visible={subjectModalOpen}
				onCancel={() => setSubjectModalOpen(false)}
				onOk={handleSubmitSubject}
				destroyOnClose
			>
				<Form form={subjectForm} layout='vertical'>
					<Form.Item name='code' label='Mã môn' rules={[{ required: true, message: 'Vui lòng nhập mã môn.' }]}>
						<Input />
					</Form.Item>
					<Form.Item
						name='name'
						label='Tên môn học'
						rules={[{ required: true, message: 'Vui lòng nhập tên môn học.' }]}
					>
						<Input />
					</Form.Item>
					<Form.Item
						name='credits'
						label='Số tín chỉ'
						rules={[{ required: true, message: 'Vui lòng nhập số tín chỉ.' }]}
					>
						<InputNumber min={1} style={{ width: '100%' }} />
					</Form.Item>
				</Form>
			</Modal>

			<Modal
				title={editingQuestion ? 'Sửa câu hỏi' : 'Thêm câu hỏi'}
				visible={questionModalOpen}
				onCancel={() => setQuestionModalOpen(false)}
				onOk={handleSubmitQuestion}
				destroyOnClose
			>
				<Form form={questionForm} layout='vertical'>
					<Form.Item name='code' label='Mã câu hỏi' rules={[{ required: true, message: 'Vui lòng nhập mã câu hỏi.' }]}>
						<Input />
					</Form.Item>
					<Form.Item name='subjectId' label='Môn học' rules={[{ required: true, message: 'Vui lòng chọn môn học.' }]}>
						<Select options={subjects.map((item) => ({ label: `${item.code} - ${item.name}`, value: item.id }))} />
					</Form.Item>
					<Form.Item
						name='content'
						label='Nội dung câu hỏi'
						rules={[{ required: true, message: 'Vui lòng nhập nội dung câu hỏi.' }]}
					>
						<Input.TextArea rows={4} />
					</Form.Item>
					<Form.Item
						name='difficulty'
						label='Mức độ khó'
						rules={[{ required: true, message: 'Vui lòng chọn mức độ khó.' }]}
					>
						<Select options={difficulties.map((item) => ({ label: item, value: item }))} />
					</Form.Item>
					<Form.Item
						name='blockId'
						label='Khối kiến thức'
						rules={[{ required: true, message: 'Vui lòng chọn khối kiến thức.' }]}
					>
						<Select options={blocks.map((item) => ({ label: item.name, value: item.id }))} />
					</Form.Item>
				</Form>
			</Modal>

			<Modal
				title='Tạo cấu trúc đề thi'
				visible={structureModalOpen}
				onCancel={() => setStructureModalOpen(false)}
				onOk={handleSaveStructure}
				width={720}
				destroyOnClose
			>
				<Space direction='vertical' style={{ width: '100%' }} size='large'>
					<Form form={structureForm} layout='vertical'>
						<Form.Item
							name='name'
							label='Tên cấu trúc đề'
							rules={[{ required: true, message: 'Vui lòng nhập tên cấu trúc đề.' }]}
						>
							<Input />
						</Form.Item>
						<Form.Item name='subjectId' label='Môn học' rules={[{ required: true, message: 'Vui lòng chọn môn học.' }]}>
							<Select
								onChange={setSelectedStructureSubjectId}
								options={subjects.map((item) => ({ label: `${item.code} - ${item.name}`, value: item.id }))}
							/>
						</Form.Item>
					</Form>

					<Card size='small' title='Thêm yêu cầu của cấu trúc'>
						<Space wrap align='start'>
							<Form form={requirementForm} layout='inline'>
								<Form.Item name='blockId' rules={[{ required: true, message: 'Chọn khối kiến thức.' }]}>
									<Select
										placeholder='Khối kiến thức'
										style={{ width: 180 }}
										options={blocks.map((item) => ({ label: item.name, value: item.id }))}
									/>
								</Form.Item>
								<Form.Item name='difficulty' rules={[{ required: true, message: 'Chọn mức độ khó.' }]}>
									<Select
										placeholder='Mức độ khó'
										style={{ width: 160 }}
										options={difficulties.map((item) => ({ label: item, value: item }))}
									/>
								</Form.Item>
								<Form.Item name='quantity' rules={[{ required: true, message: 'Nhập số lượng câu.' }]}>
									<InputNumber min={1} placeholder='Số câu' />
								</Form.Item>
								<Form.Item>
									<Button type='dashed' onClick={handleAddRequirement}>
										Thêm yêu cầu
									</Button>
								</Form.Item>
							</Form>
						</Space>
					</Card>

					<Card size='small' title='Danh sách yêu cầu đang tạo'>
						{selectedStructureSubjectId ? (
							<Typography.Text type='secondary'>
								Môn học áp dụng: {subjectMap[selectedStructureSubjectId]}
							</Typography.Text>
						) : null}
						<Table
							rowKey='id'
							pagination={false}
							dataSource={currentRequirements}
							columns={[
								{
									title: 'Khối kiến thức',
									dataIndex: 'blockId',
									render: (value: string) => blockMap[value] || '',
								},
								{
									title: 'Mức độ khó',
									dataIndex: 'difficulty',
								},
								{
									title: 'Số lượng',
									dataIndex: 'quantity',
								},
								{
									title: 'Thao tác',
									render: (_, record: StructureRequirementItem) => (
										<Button type='link' danger onClick={() => handleRemoveRequirement(record.id)}>
											Xóa
										</Button>
									),
								},
							]}
						/>
					</Card>
				</Space>
			</Modal>
		</PageContainer>
	);
};

export default TH02B2Page;
