import React, { useMemo, useState } from 'react';
import { Button, Descriptions, Form, Input, Modal, Popconfirm, Select, Space, Table, Tag, Timeline } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import type { ApplicationItem, ApplicationStatus, ApplicationTabProps } from '../types';

const ApplicationTab: React.FC<ApplicationTabProps> = ({
	clubs,
	applications,
	onAddApplication,
	onUpdateApplication,
	onDeleteApplication,
	onApproveApplications,
	onRejectApplications,
}) => {
	const [searchText, setSearchText] = useState('');
	const [filterStatus, setFilterStatus] = useState<string | undefined>(undefined);
	const [filterClubId, setFilterClubId] = useState<string | undefined>(undefined);
	const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
	const [openForm, setOpenForm] = useState(false);
	const [openDetail, setOpenDetail] = useState(false);
	const [openReject, setOpenReject] = useState(false);
	const [openHistory, setOpenHistory] = useState(false);
	const [selectedApplication, setSelectedApplication] = useState<ApplicationItem | null>(null);
	const [rejectIds, setRejectIds] = useState<string[]>([]);
	const [form] = Form.useForm();
	const [rejectForm] = Form.useForm();

	const filteredApplications = useMemo(() => {
		return applications.filter((item) => {
			const matchSearch =
				item.fullName.toLowerCase().includes(searchText.toLowerCase()) ||
				item.email.toLowerCase().includes(searchText.toLowerCase()) ||
				item.phone.includes(searchText);
			const matchStatus = !filterStatus || item.status === filterStatus;
			const matchClub = !filterClubId || item.clubId === filterClubId;
			return matchSearch && matchStatus && matchClub;
		});
	}, [applications, filterClubId, filterStatus, searchText]);

	const rowSelection = {
		selectedRowKeys,
		onChange: (keys: React.Key[]) => setSelectedRowKeys(keys),
	};

	const getClubName = (clubId: string) => clubs.find((item) => item.id === clubId)?.name || '';

	const getStatusTag = (status: ApplicationStatus) => {
		if (status === 'Approved') return <Tag color='green'>Approved</Tag>;
		if (status === 'Rejected') return <Tag color='red'>Rejected</Tag>;
		return <Tag color='gold'>Pending</Tag>;
	};

	const columns: ColumnsType<ApplicationItem> = [
		{
			title: 'Họ tên',
			dataIndex: 'fullName',
			sorter: (a, b) => a.fullName.localeCompare(b.fullName),
		},
		{
			title: 'Email',
			dataIndex: 'email',
		},
		{
			title: 'SĐT',
			dataIndex: 'phone',
		},
		{
			title: 'Giới tính',
			dataIndex: 'gender',
		},
		{
			title: 'Địa chỉ',
			dataIndex: 'address',
		},
		{
			title: 'Sở trường',
			dataIndex: 'strength',
		},
		{
			title: 'Câu lạc bộ',
			dataIndex: 'clubId',
			render: (value: string) => getClubName(value),
			sorter: (a, b) => getClubName(a.clubId).localeCompare(getClubName(b.clubId)),
		},
		{
			title: 'Lý do đăng ký',
			dataIndex: 'reason',
			render: (value: string) => <div style={{ maxWidth: 240 }}>{value}</div>,
		},
		{
			title: 'Trạng thái',
			dataIndex: 'status',
			render: (value: ApplicationStatus) => getStatusTag(value),
		},
		{
			title: 'Ghi chú',
			dataIndex: 'rejectNote',
			render: (value?: string) => value || '-',
		},
		{
			title: 'Thao tác',
			width: 360,
			render: (_, record) => (
				<Space wrap>
					<Button
						size='small'
						onClick={() => {
							setSelectedApplication(record);
							setOpenDetail(true);
						}}
					>
						Chi tiết
					</Button>
					<Button
						size='small'
						onClick={() => {
							setSelectedApplication(record);
							form.setFieldsValue(record);
							setOpenForm(true);
						}}
					>
						Sửa
					</Button>
					<Popconfirm title='Bạn có chắc muốn xóa đơn này?' onConfirm={() => onDeleteApplication(record.id)}>
						<Button size='small' danger>
							Xóa
						</Button>
					</Popconfirm>
					<Button size='small' type='primary' onClick={() => onApproveApplications([record.id])}>
						Duyệt
					</Button>
					<Button
						size='small'
						danger
						onClick={() => {
							setRejectIds([record.id]);
							rejectForm.resetFields();
							setOpenReject(true);
						}}
					>
						Từ chối
					</Button>
					<Button
						size='small'
						onClick={() => {
							setSelectedApplication(record);
							setOpenHistory(true);
						}}
					>
						Lịch sử
					</Button>
				</Space>
			),
		},
	];

	return (
		<>
			<Space style={{ marginBottom: 16 }} wrap>
				<Input
					placeholder='Tìm theo họ tên, email, số điện thoại'
					style={{ width: 300 }}
					value={searchText}
					onChange={(event) => setSearchText(event.target.value)}
				/>
				<Select
					placeholder='Lọc theo CLB'
					style={{ width: 220 }}
					allowClear
					value={filterClubId}
					onChange={(value) => setFilterClubId(value)}
				>
					{clubs.map((club) => (
						<Select.Option key={club.id} value={club.id}>
							{club.name}
						</Select.Option>
					))}
				</Select>
				<Select
					placeholder='Lọc theo trạng thái'
					style={{ width: 180 }}
					allowClear
					value={filterStatus}
					onChange={(value) => setFilterStatus(value)}
				>
					<Select.Option value='Pending'>Pending</Select.Option>
					<Select.Option value='Approved'>Approved</Select.Option>
					<Select.Option value='Rejected'>Rejected</Select.Option>
				</Select>
				<Button
					type='primary'
					onClick={() => {
						setSelectedApplication(null);
						form.resetFields();
						form.setFieldsValue({ gender: 'Nam', status: 'Pending' });
						setOpenForm(true);
					}}
				>
					Thêm đơn đăng ký
				</Button>
			</Space>

			{selectedRowKeys.length > 0 && (
				<Space style={{ marginBottom: 16 }} wrap>
					<Button type='primary' onClick={() => onApproveApplications(selectedRowKeys as string[])}>
						Duyệt {selectedRowKeys.length} đơn đã chọn
					</Button>
					<Button
						danger
						onClick={() => {
							setRejectIds(selectedRowKeys as string[]);
							rejectForm.resetFields();
							setOpenReject(true);
						}}
					>
						Không duyệt {selectedRowKeys.length} đơn đã chọn
					</Button>
				</Space>
			)}

			<Table
				rowKey='id'
				rowSelection={rowSelection}
				columns={columns}
				dataSource={filteredApplications}
				scroll={{ x: 1800 }}
			/>

			<Modal
				title={selectedApplication ? 'Chỉnh sửa đơn đăng ký' : 'Thêm đơn đăng ký'}
				visible={openForm}
				onCancel={() => {
					setOpenForm(false);
					setSelectedApplication(null);
				}}
				onOk={() => {
					form.validateFields().then((values) => {
						if (selectedApplication) {
							onUpdateApplication(selectedApplication.id, values);
						} else {
							onAddApplication(values);
						}
						setOpenForm(false);
						setSelectedApplication(null);
						form.resetFields();
					});
				}}
				destroyOnClose
				width={760}
			>
				<Form form={form} layout='vertical' initialValues={{ gender: 'Nam', status: 'Pending' }}>
					<Form.Item label='Họ tên' name='fullName' rules={[{ required: true, message: 'Vui lòng nhập họ tên' }]}>
						<Input />
					</Form.Item>
					<Form.Item label='Email' name='email' rules={[{ required: true, message: 'Vui lòng nhập email' }]}>
						<Input />
					</Form.Item>
					<Form.Item label='SĐT' name='phone' rules={[{ required: true, message: 'Vui lòng nhập số điện thoại' }]}>
						<Input />
					</Form.Item>
					<Form.Item label='Giới tính' name='gender' rules={[{ required: true, message: 'Vui lòng chọn giới tính' }]}>
						<Select>
							<Select.Option value='Nam'>Nam</Select.Option>
							<Select.Option value='Nữ'>Nữ</Select.Option>
							<Select.Option value='Khác'>Khác</Select.Option>
						</Select>
					</Form.Item>
					<Form.Item label='Địa chỉ' name='address' rules={[{ required: true, message: 'Vui lòng nhập địa chỉ' }]}>
						<Input />
					</Form.Item>
					<Form.Item label='Sở trường' name='strength' rules={[{ required: true, message: 'Vui lòng nhập sở trường' }]}>
						<Input />
					</Form.Item>
					<Form.Item label='Câu lạc bộ' name='clubId' rules={[{ required: true, message: 'Vui lòng chọn CLB' }]}>
						<Select>
							{clubs.map((club) => (
								<Select.Option key={club.id} value={club.id}>
									{club.name}
								</Select.Option>
							))}
						</Select>
					</Form.Item>
					<Form.Item
						label='Lý do đăng ký'
						name='reason'
						rules={[{ required: true, message: 'Vui lòng nhập lý do đăng ký' }]}
					>
						<Input.TextArea rows={4} />
					</Form.Item>
					<Form.Item label='Trạng thái' name='status' rules={[{ required: true, message: 'Vui lòng chọn trạng thái' }]}>
						<Select>
							<Select.Option value='Pending'>Pending</Select.Option>
							<Select.Option value='Approved'>Approved</Select.Option>
							<Select.Option value='Rejected'>Rejected</Select.Option>
						</Select>
					</Form.Item>
					<Form.Item label='Ghi chú' name='rejectNote'>
						<Input.TextArea rows={3} />
					</Form.Item>
				</Form>
			</Modal>

			<Modal
				title='Chi tiết đơn đăng ký'
				visible={openDetail}
				onCancel={() => {
					setOpenDetail(false);
					setSelectedApplication(null);
				}}
				footer={null}
				width={760}
			>
				{selectedApplication && (
					<Descriptions bordered column={1}>
						<Descriptions.Item label='Họ tên'>{selectedApplication.fullName}</Descriptions.Item>
						<Descriptions.Item label='Email'>{selectedApplication.email}</Descriptions.Item>
						<Descriptions.Item label='SĐT'>{selectedApplication.phone}</Descriptions.Item>
						<Descriptions.Item label='Giới tính'>{selectedApplication.gender}</Descriptions.Item>
						<Descriptions.Item label='Địa chỉ'>{selectedApplication.address}</Descriptions.Item>
						<Descriptions.Item label='Sở trường'>{selectedApplication.strength}</Descriptions.Item>
						<Descriptions.Item label='Câu lạc bộ'>{getClubName(selectedApplication.clubId)}</Descriptions.Item>
						<Descriptions.Item label='Lý do đăng ký'>{selectedApplication.reason}</Descriptions.Item>
						<Descriptions.Item label='Trạng thái'>{getStatusTag(selectedApplication.status)}</Descriptions.Item>
						<Descriptions.Item label='Ghi chú'>{selectedApplication.rejectNote || '-'}</Descriptions.Item>
					</Descriptions>
				)}
			</Modal>

			<Modal
				title='Nhập lý do từ chối'
				visible={openReject}
				onCancel={() => {
					setOpenReject(false);
					setRejectIds([]);
				}}
				onOk={() => {
					rejectForm.validateFields().then((values) => {
						onRejectApplications(rejectIds, values.note);
						setOpenReject(false);
						setRejectIds([]);
						rejectForm.resetFields();
					});
				}}
				destroyOnClose
			>
				<Form form={rejectForm} layout='vertical'>
					<Form.Item
						label='Lý do từ chối'
						name='note'
						rules={[{ required: true, message: 'Bắt buộc nhập lý do từ chối' }]}
					>
						<Input.TextArea rows={4} placeholder='Nhập lý do từ chối...' />
					</Form.Item>
				</Form>
			</Modal>

			<Modal
				title='Lịch sử thao tác'
				visible={openHistory}
				onCancel={() => {
					setOpenHistory(false);
					setSelectedApplication(null);
				}}
				footer={null}
			>
				{selectedApplication && selectedApplication.history.length > 0 ? (
					<Timeline>
						{selectedApplication.history.map((item) => (
							<Timeline.Item key={item.id}>
								<strong>{item.adminName}</strong> đã <strong>{item.action}</strong> vào lúc {item.createdAt}
								{item.note ? ` với lý do/ghi chú: ${item.note}` : ''}
							</Timeline.Item>
						))}
					</Timeline>
				) : (
					<div>Chưa có lịch sử thao tác.</div>
				)}
			</Modal>
		</>
	);
};

export default ApplicationTab;
