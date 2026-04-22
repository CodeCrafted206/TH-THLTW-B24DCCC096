import React, { useEffect } from 'react';
import { Button, Form, Input, Modal, Popconfirm, Space, Table, Tag } from 'antd';
import type { ColumnsType } from 'antd/lib/table';
import type { PostItem, TagItem } from '../types';

interface TagManagementProps {
	tags: TagItem[];
	posts: PostItem[];
	visible: boolean;
	editingTag: TagItem | null;
	onOpenAdd: () => void;
	onOpenEdit: (tag: TagItem) => void;
	onCancel: () => void;
	onSubmit: (name: string) => void;
	onDelete: (tagId: string) => void;
}

const TagManagement: React.FC<TagManagementProps> = ({
	tags,
	posts,
	visible,
	editingTag,
	onOpenAdd,
	onOpenEdit,
	onCancel,
	onSubmit,
	onDelete,
}) => {
	const [form] = Form.useForm();

	useEffect(() => {
		if (visible) {
			form.setFieldsValue({
				name: editingTag ? editingTag.name : '',
			});
		}
	}, [editingTag, form, visible]);

	const columns: ColumnsType<TagItem> = [
		{
			title: 'Tên thẻ',
			dataIndex: 'name',
			render: (value: string) => <Tag color='blue'>{value}</Tag>,
		},
		{
			title: 'Số bài viết đang dùng',
			render: (_, record: TagItem) => {
				let count = 0;
				for (let i = 0; i < posts.length; i += 1) {
					if (posts[i].tags.includes(record.name)) {
						count += 1;
					}
				}
				return count;
			},
		},
		{
			title: 'Thao tác',
			render: (_, record: TagItem) => (
				<Space>
					<Button size='small' onClick={() => onOpenEdit(record)}>
						Sửa
					</Button>
					<Popconfirm
						title='Bạn có chắc muốn xóa thẻ này không?'
						okText='Xóa'
						cancelText='Hủy'
						onConfirm={() => onDelete(record.id)}
					>
						<Button danger size='small'>
							Xóa
						</Button>
					</Popconfirm>
				</Space>
			),
		},
	];

	return (
		<div>
			<div className='th07-toolbar'>
				<div>
					<h3 style={{ marginBottom: 0 }}>Quản lý thẻ</h3>
				</div>
				<Button type='primary' onClick={onOpenAdd}>
					Thêm thẻ
				</Button>
			</div>

			<Table rowKey='id' columns={columns} dataSource={tags} pagination={false} />

			<Modal
				destroyOnClose
				visible={visible}
				title={editingTag ? 'Sửa thẻ' : 'Thêm thẻ'}
				okText={editingTag ? 'Cập nhật' : 'Thêm mới'}
				cancelText='Hủy'
				onCancel={onCancel}
				onOk={() => {
					form.validateFields().then((values) => {
						onSubmit(values.name);
					});
				}}
			>
				<Form form={form} layout='vertical'>
					<Form.Item label='Tên thẻ' name='name' rules={[{ required: true, message: 'Vui lòng nhập tên thẻ' }]}>
						<Input placeholder='Nhập tên thẻ' />
					</Form.Item>
				</Form>
			</Modal>
		</div>
	);
};

export default TagManagement;
