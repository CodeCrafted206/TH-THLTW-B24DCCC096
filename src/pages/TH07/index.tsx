import React, { useMemo, useState } from 'react';
import { PageContainer } from '@ant-design/pro-layout';
import { message, Tabs } from 'antd';
import AuthorIntro from './components/AuthorIntro';
import BlogDetail from './components/BlogDetail';
import BlogHome from './components/BlogHome';
import PostFormModal from './components/PostFormModal';
import PostManagement from './components/PostManagement';
import TagManagement from './components/TagManagement';
import { initialAuthor, initialPosts, initialTags } from './mockData';
import './style.less';
import type { PostFormValues, PostItem, TH07TabKey, TagItem } from './types';

const TH07Page: React.FC = () => {
	const [posts, setPosts] = useState<PostItem[]>(initialPosts);
	const [tags, setTags] = useState<TagItem[]>(initialTags);
	const [activeTab, setActiveTab] = useState<TH07TabKey>('home');
	const [selectedTag, setSelectedTag] = useState('');
	const [selectedPostId, setSelectedPostId] = useState<string | null>(null);
	const [isPostModalVisible, setIsPostModalVisible] = useState(false);
	const [editingPost, setEditingPost] = useState<PostItem | null>(null);
	const [isTagModalVisible, setIsTagModalVisible] = useState(false);
	const [editingTag, setEditingTag] = useState<TagItem | null>(null);

	const selectedPost = useMemo(() => {
		return posts.find((item) => item.id === selectedPostId) || null;
	}, [posts, selectedPostId]);

	const convertToSlug = (value: string) => {
		return value
			.toLowerCase()
			.normalize('NFD')
			.replace(/[\u0300-\u036f]/g, '')
			.replace(/đ/g, 'd')
			.replace(/[^a-z0-9\s-]/g, '')
			.trim()
			.replace(/\s+/g, '-')
			.replace(/-+/g, '-');
	};

	const openPostDetail = (postId: string) => {
		setPosts((prevPosts) =>
			prevPosts.map((item) => {
				if (item.id === postId) {
					return {
						...item,
						views: item.views + 1,
					};
				}
				return item;
			}),
		);
		setSelectedPostId(postId);
		setActiveTab('detail');
	};

	const openAddPostModal = () => {
		setEditingPost(null);
		setIsPostModalVisible(true);
	};

	const openEditPostModal = (post: PostItem) => {
		setEditingPost(post);
		setIsPostModalVisible(true);
	};

	const closePostModal = () => {
		setEditingPost(null);
		setIsPostModalVisible(false);
	};

	const handleSubmitPost = (values: PostFormValues) => {
		const finalSlug = convertToSlug(values.slug || values.title);
		const slugExists = posts.some((item) => item.slug === finalSlug && item.id !== editingPost?.id);

		if (slugExists) {
			message.error('Slug đã tồn tại, vui lòng nhập slug khác');
			return;
		}

		if (editingPost) {
			const nextPosts = posts.map((item) => {
				if (item.id === editingPost.id) {
					return {
						...item,
						...values,
						slug: finalSlug,
					};
				}
				return item;
			});

			setPosts(nextPosts);
			message.success('Cập nhật bài viết thành công');
		} else {
			const newPost: PostItem = {
				id: `post-${Date.now()}`,
				title: values.title,
				slug: finalSlug,
				summary: values.summary,
				content: values.content,
				thumbnail: values.thumbnail,
				tags: values.tags,
				status: values.status,
				views: 0,
				createdAt: new Date().toISOString().slice(0, 10),
				authorName: initialAuthor.name,
			};

			setPosts([newPost, ...posts]);
			message.success('Thêm bài viết mới thành công');
		}

		closePostModal();
	};

	const handleDeletePost = (postId: string) => {
		setPosts(posts.filter((item) => item.id !== postId));
		if (selectedPostId === postId) {
			setSelectedPostId(null);
			setActiveTab('home');
		}
		message.success('Xóa bài viết thành công');
	};

	const openAddTagModal = () => {
		setEditingTag(null);
		setIsTagModalVisible(true);
	};

	const openEditTagModal = (tag: TagItem) => {
		setEditingTag(tag);
		setIsTagModalVisible(true);
	};

	const closeTagModal = () => {
		setEditingTag(null);
		setIsTagModalVisible(false);
	};

	const handleSubmitTag = (name: string) => {
		const finalName = name.trim();
		const duplicateTag = tags.some((item) => {
			if (editingTag && item.id === editingTag.id) {
				return false;
			}
			return item.name.toLowerCase() === finalName.toLowerCase();
		});

		if (finalName === '') {
			message.error('Tên thẻ không được để trống');
			return;
		}

		if (duplicateTag) {
			message.error('Tên thẻ đã tồn tại');
			return;
		}

		if (editingTag) {
			const oldName = editingTag.name;
			setTags(tags.map((item) => (item.id === editingTag.id ? { ...item, name: finalName } : item)));
			setPosts(
				posts.map((post) => {
					const nextTags = post.tags.map((tagName) => (tagName === oldName ? finalName : tagName));
					return {
						...post,
						tags: nextTags,
					};
				}),
			);
			if (selectedTag === oldName) {
				setSelectedTag(finalName);
			}
			message.success('Cập nhật thẻ thành công');
		} else {
			setTags([
				...tags,
				{
					id: `tag-${Date.now()}`,
					name: finalName,
				},
			]);
			message.success('Thêm thẻ thành công');
		}

		closeTagModal();
	};

	const handleDeleteTag = (tagId: string) => {
		const deletedTag = tags.find((item) => item.id === tagId);
		if (!deletedTag) {
			return;
		}

		setTags(tags.filter((item) => item.id !== tagId));
		setPosts(
			posts.map((post) => ({
				...post,
				tags: post.tags.filter((tagName) => tagName !== deletedTag.name),
			})),
		);
		if (selectedTag === deletedTag.name) {
			setSelectedTag('');
		}
		message.success('Xóa thẻ thành công');
	};

	return (
		<PageContainer className='th07-page' title='TH07 - Ứng dụng Blog cá nhân' content='Xây dựng blog cá nhân'>
			<Tabs activeKey={activeTab} onChange={(key) => setActiveTab(key as TH07TabKey)}>
				<Tabs.TabPane key='home' tab='Trang chủ'>
					<BlogHome
						posts={posts}
						tags={tags}
						selectedTag={selectedTag}
						onSelectTag={setSelectedTag}
						onOpenPost={openPostDetail}
					/>
				</Tabs.TabPane>

				<Tabs.TabPane key='detail' tab='Chi tiết bài viết'>
					<BlogDetail
						post={selectedPost}
						author={initialAuthor}
						posts={posts}
						onBack={() => setActiveTab('home')}
						onOpenPost={openPostDetail}
					/>
				</Tabs.TabPane>

				<Tabs.TabPane key='about' tab='Giới thiệu'>
					<AuthorIntro author={initialAuthor} />
				</Tabs.TabPane>

				<Tabs.TabPane key='posts' tab='Quản lý bài viết'>
					<PostManagement
						posts={posts}
						onAdd={openAddPostModal}
						onEdit={openEditPostModal}
						onDelete={handleDeletePost}
						onOpenPost={openPostDetail}
					/>
				</Tabs.TabPane>

				<Tabs.TabPane key='tags' tab='Quản lý thẻ'>
					<TagManagement
						tags={tags}
						posts={posts}
						visible={isTagModalVisible}
						editingTag={editingTag}
						onOpenAdd={openAddTagModal}
						onOpenEdit={openEditTagModal}
						onCancel={closeTagModal}
						onSubmit={handleSubmitTag}
						onDelete={handleDeleteTag}
					/>
				</Tabs.TabPane>
			</Tabs>

			<PostFormModal
				visible={isPostModalVisible}
				post={editingPost}
				tags={tags}
				onCancel={closePostModal}
				onSubmit={handleSubmitPost}
			/>
		</PageContainer>
	);
};

export default TH07Page;
