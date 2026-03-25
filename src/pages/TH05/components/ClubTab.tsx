import React, { useMemo, useState } from 'react';
import { Avatar, Button, Form, Image, Input, Modal, Popconfirm, Space, Switch, Table, Tag, Typography } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import type { ClubItem, ClubTabProps, MemberItem } from '../types';

const { Text } = Typography;

const ClubTab: React.FC<ClubTabProps> = ({ clubs, members, onAddClub, onUpdateClub, onDeleteClub }) => {
	const [searchText, setSearchText] = useState('');
	const [openForm, setOpenForm] = useState(false);
	const [selectedClub, setSelectedClub] = useState<ClubItem | null>(null);
	const [openMembers, setOpenMembers] = useState(false);
	const [form] = Form.useForm();

	const filteredClubs = useMemo(() => {
		return clubs.filter((item) => item.name.toLowerCase().includes(searchText.toLowerCase()));
	}, [clubs, searchText]);

	const memberColumns: ColumnsType<MemberItem> = [
		{ title: 'Họ tên', dataIndex: 'fullName' },
		{ title: 'Email', dataIndex: 'email' },
		{ title: 'SĐT', dataIndex: 'phone' },
		{ title: 'Giới tính', dataIndex: 'gender' },
		{ title: 'Sở trường', dataIndex: 'strength' },
	];

	const columns: ColumnsType<ClubItem> = [
		{
			title: 'Ảnh đại diện',
			dataIndex: 'avatar',
			width: 110,
			render: (value: string) => <Avatar shape='square' size={56} src={<Image src={value} preview={false} />} />,
		},
		{
			title: 'Tên câu lạc bộ',
			dataIndex: 'name',
			sorter: (a, b) => a.name.localeCompare(b.name),
		},
		{
			title: 'Ngày thành lập',
			dataIndex: 'foundedDate',
			sorter: (a, b) => a.foundedDate.localeCompare(b.foundedDate),
		},
		{
			title: 'Mô tả (HTML)',
			dataIndex: 'description',
			render: (value: string) => (
				<div style={{ maxWidth: 280, maxHeight: 72, overflow: 'auto' }} dangerouslySetInnerHTML={{ __html: value }} />
			),
		},
		{
			title: 'Chủ nhiệm CLB',
			dataIndex: 'president',
			sorter: (a, b) => a.president.localeCompare(b.president),
		},
		{
			title: 'Hoạt động',
			dataIndex: 'isActive',
			render: (value: boolean) => <Tag color={value ? 'green' : 'red'}>{value ? 'Có' : 'Không'}</Tag>,
			sorter: (a, b) => Number(a.isActive) - Number(b.isActive),
		},
		{
			title: 'Thao tác',
			width: 260,
			render: (_, record) => (
				<Space wrap>
					<Button
						size='small'
						onClick={() => {
							setSelectedClub(record);
							form.setFieldsValue(record);
							setOpenForm(true);
						}}
					>
						Chỉnh sửa
					</Button>
					<Popconfirm title='Bạn có chắc muốn xóa CLB này?' onConfirm={() => onDeleteClub(record.id)}>
						<Button size='small' danger>
							Xóa
						</Button>
					</Popconfirm>
					<Button
						size='small'
						onClick={() => {
							setSelectedClub(record);
							setOpenMembers(true);
						}}
					>
						Xem thành viên
					</Button>
				</Space>
			),
		},
	];

	const membersOfSelectedClub = members.filter((item) => item.clubId === selectedClub?.id);

	return (
		<>
			<Space style={{ marginBottom: 16 }} wrap>
				<Input
					placeholder='Tìm theo tên câu lạc bộ'
					style={{ width: 260 }}
					value={searchText}
					onChange={(event) => setSearchText(event.target.value)}
				/>
				<Button
					type='primary'
					onClick={() => {
						setSelectedClub(null);
						form.resetFields();
						form.setFieldsValue({ isActive: true });
						setOpenForm(true);
					}}
				>
					Thêm mới CLB
				</Button>
			</Space>

			<Table rowKey='id' columns={columns} dataSource={filteredClubs} scroll={{ x: 1200 }} />

			<Modal
				title={selectedClub ? 'Chỉnh sửa câu lạc bộ' : 'Thêm mới câu lạc bộ'}
				visible={openForm}
				onCancel={() => {
					setOpenForm(false);
					setSelectedClub(null);
				}}
				onOk={() => {
					form.validateFields().then((values) => {
						if (selectedClub) {
							onUpdateClub(selectedClub.id, values);
						} else {
							onAddClub(values);
						}
						setOpenForm(false);
						setSelectedClub(null);
						form.resetFields();
					});
				}}
				destroyOnClose
				width={720}
			>
				<Form form={form} layout='vertical' initialValues={{ isActive: true }}>
					<Form.Item label='Tên câu lạc bộ' name='name' rules={[{ required: true, message: 'Vui lòng nhập tên CLB' }]}>
						<Input />
					</Form.Item>
					<Form.Item
						label='Ảnh đại diện'
						name='avatar'
						rules={[{ required: true, message: 'Vui lòng nhập link ảnh đại diện' }]}
					>
						<Input placeholder='Dán URL ảnh vào đây' />
					</Form.Item>
					<Form.Item
						label='Ngày thành lập'
						name='foundedDate'
						rules={[{ required: true, message: 'Vui lòng nhập ngày thành lập' }]}
					>
						<Input placeholder='Ví dụ: 2025-04-09' />
					</Form.Item>
					<Form.Item
						label='Chủ nhiệm CLB'
						name='president'
						rules={[{ required: true, message: 'Vui lòng nhập tên chủ nhiệm' }]}
					>
						<Input />
					</Form.Item>
					<Form.Item
						label='Mô tả (HTML)'
						name='description'
						rules={[{ required: true, message: 'Vui lòng nhập mô tả' }]}
					>
						<Input.TextArea rows={5} placeholder='<p>Mô tả câu lạc bộ</p>' />
					</Form.Item>
					<Form.Item label='Hoạt động' name='isActive' valuePropName='checked'>
						<Switch checkedChildren='Có' unCheckedChildren='Không' />
					</Form.Item>
				</Form>
			</Modal>

			<Modal
				title={selectedClub ? `Danh sách thành viên của ${selectedClub.name}` : 'Danh sách thành viên'}
				visible={openMembers}
				onCancel={() => {
					setOpenMembers(false);
					setSelectedClub(null);
				}}
				footer={null}
				width={900}
			>
				<Text style={{ display: 'block', marginBottom: 12 }}>
					Tổng số thành viên đã được duyệt: {membersOfSelectedClub.length}
				</Text>
				<Table rowKey='id' columns={memberColumns} dataSource={membersOfSelectedClub} pagination={{ pageSize: 5 }} />
			</Modal>
		</>
	);
};

export default ClubTab;
