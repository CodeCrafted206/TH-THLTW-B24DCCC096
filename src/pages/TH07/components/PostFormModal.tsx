import React, { useEffect } from 'react';
import { Form, Input, Modal, Select } from 'antd';
import type { PostFormValues, PostItem, TagItem } from '../types';

interface PostFormModalProps {
	visible: boolean;
	post: PostItem | null;
	tags: TagItem[];
	onCancel: () => void;
	onSubmit: (values: PostFormValues) => void;
}

const PostFormModal: React.FC<PostFormModalProps> = ({ visible, post, tags, onCancel, onSubmit }) => {
	const [form] = Form.useForm();

	useEffect(() => {
		if (visible) {
			if (post) {
				form.setFieldsValue({
					title: post.title,
					slug: post.slug,
					summary: post.summary,
					content: post.content,
					thumbnail: post.thumbnail,
					tags: post.tags,
					status: post.status,
				});
			} else {
				form.resetFields();
				form.setFieldsValue({
					status: 'Nháp',
					tags: [],
				});
			}
		}
	}, [form, post, visible]);

	return (
		<Modal
			destroyOnClose
			visible={visible}
			title={post ? 'Sửa bài viết' : 'Thêm bài viết mới'}
			width={860}
			okText={post ? 'Cập nhật' : 'Thêm mới'}
			cancelText='Hủy'
			onCancel={onCancel}
			onOk={() => {
				form.validateFields().then((values) => {
					onSubmit(values);
				});
			}}
		>
			<Form form={form} layout='vertical'>
				<Form.Item label='Tiêu đề' name='title' rules={[{ required: true, message: 'Vui lòng nhập tiêu đề' }]}>
					<Input placeholder='Nhập tiêu đề bài viết' />
				</Form.Item>

				<Form.Item label='Slug' name='slug' rules={[{ required: true, message: 'Vui lòng nhập slug' }]}>
					<Input placeholder='vi-du-slug-bai-viet' />
				</Form.Item>

				<Form.Item label='Tóm tắt' name='summary' rules={[{ required: true, message: 'Vui lòng nhập tóm tắt' }]}>
					<Input.TextArea rows={3} placeholder='Nhập tóm tắt ngắn' />
				</Form.Item>

				<Form.Item label='Nội dung' name='content' rules={[{ required: true, message: 'Vui lòng nhập nội dung' }]}>
					<Input.TextArea rows={12} placeholder='Nhập nội dung bài viết bằng Markdown' />
				</Form.Item>

				<Form.Item
					label='Ảnh đại diện (URL)'
					name='thumbnail'
					rules={[{ required: true, message: 'Vui lòng nhập URL ảnh' }]}
				>
					<Input placeholder='https://example.com/image.jpg' />
				</Form.Item>

				<Form.Item label='Thẻ tag' name='tags' rules={[{ required: true, message: 'Vui lòng chọn ít nhất 1 tag' }]}>
					<Select mode='multiple' placeholder='Chọn tag'>
						{tags.map((tag) => (
							<Select.Option key={tag.id} value={tag.name}>
								{tag.name}
							</Select.Option>
						))}
					</Select>
				</Form.Item>

				<Form.Item label='Trạng thái' name='status' rules={[{ required: true, message: 'Vui lòng chọn trạng thái' }]}>
					<Select>
						<Select.Option value='Nháp'>Nháp</Select.Option>
						<Select.Option value='Đã đăng'>Đã đăng</Select.Option>
					</Select>
				</Form.Item>
			</Form>
		</Modal>
	);
};

export default PostFormModal;
