import React, { useMemo, useState } from 'react';
import { Button, Input, Popconfirm, Select, Space, Table, Tag } from 'antd';
import type { ColumnsType } from 'antd/lib/table';
import type { PostItem, PostStatus } from '../types';

interface PostManagementProps {
	posts: PostItem[];
	onAdd: () => void;
	onEdit: (post: PostItem) => void;
	onDelete: (postId: string) => void;
	onOpenPost: (postId: string) => void;
}

const PostManagement: React.FC<PostManagementProps> = ({ posts, onAdd, onEdit, onDelete, onOpenPost }) => {
	const [searchText, setSearchText] = useState('');
	const [selectedStatus, setSelectedStatus] = useState<PostStatus | undefined>(undefined);

	const filteredPosts = useMemo(() => {
		let result = [...posts];

		if (searchText.trim() !== '') {
			const keyword = searchText.trim().toLowerCase();
			result = result.filter((item) => item.title.toLowerCase().includes(keyword));
		}

		if (selectedStatus) {
			result = result.filter((item) => item.status === selectedStatus);
		}

		return result;
	}, [posts, searchText, selectedStatus]);

	const columns: ColumnsType<PostItem> = [
		{
			title: 'Tiêu đề',
			dataIndex: 'title',
			render: (value: string, record: PostItem) => (
				<Button type='link' style={{ padding: 0 }} onClick={() => onOpenPost(record.id)}>
					{value}
				</Button>
			),
		},
		{
			title: 'Trạng thái',
			dataIndex: 'status',
			render: (value: PostStatus) => <Tag color={value === 'Đã đăng' ? 'green' : 'orange'}>{value}</Tag>,
		},
		{
			title: 'Thẻ',
			dataIndex: 'tags',
			render: (value: string[]) => (
				<Space size={[4, 4]} wrap>
					{value.map((tagName) => (
						<Tag key={tagName}>{tagName}</Tag>
					))}
				</Space>
			),
		},
		{
			title: 'Lượt xem',
			dataIndex: 'views',
		},
		{
			title: 'Ngày tạo',
			dataIndex: 'createdAt',
		},
		{
			title: 'Thao tác',
			render: (_, record: PostItem) => (
				<Space>
					<Button size='small' onClick={() => onEdit(record)}>
						Sửa
					</Button>
					<Popconfirm
						title='Bạn có chắc muốn xóa bài viết này không?'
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
				<Space wrap>
					<Input
						allowClear
						placeholder='Tìm kiếm theo tiêu đề'
						value={searchText}
						onChange={(event) => setSearchText(event.target.value)}
						style={{ width: 260 }}
					/>
					<Select
						allowClear
						placeholder='Lọc theo trạng thái'
						value={selectedStatus}
						onChange={(value) => setSelectedStatus(value)}
						style={{ width: 180 }}
					>
						<Select.Option value='Nháp'>Nháp</Select.Option>
						<Select.Option value='Đã đăng'>Đã đăng</Select.Option>
					</Select>
				</Space>

				<Button type='primary' onClick={onAdd}>
					Thêm bài viết mới
				</Button>
			</div>

			<Table rowKey='id' columns={columns} dataSource={filteredPosts} pagination={{ pageSize: 5 }} />
		</div>
	);
};

export default PostManagement;
