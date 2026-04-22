import React, { useEffect, useState } from 'react';
import { Button, Card, Col, Empty, Input, Pagination, Row, Space, Tag, Typography } from 'antd';
import type { PostItem, TagItem } from '../types';

const { Paragraph, Text, Title } = Typography;

interface BlogHomeProps {
	posts: PostItem[];
	tags: TagItem[];
	selectedTag: string;
	onSelectTag: (tagName: string) => void;
	onOpenPost: (postId: string) => void;
}

const BlogHome: React.FC<BlogHomeProps> = ({ posts, tags, selectedTag, onSelectTag, onOpenPost }) => {
	const [searchInput, setSearchInput] = useState('');
	const [debouncedSearch, setDebouncedSearch] = useState('');
	const [currentPage, setCurrentPage] = useState(1);

	useEffect(() => {
		const timer = setTimeout(() => {
			setDebouncedSearch(searchInput.trim().toLowerCase());
		}, 300);

		return () => {
			clearTimeout(timer);
		};
	}, [searchInput]);

	useEffect(() => {
		setCurrentPage(1);
	}, [debouncedSearch, selectedTag]);

	let filteredPosts = posts.filter((item) => item.status === 'Đã đăng');

	if (debouncedSearch !== '') {
		filteredPosts = filteredPosts.filter((item) => {
			return item.title.toLowerCase().includes(debouncedSearch) || item.summary.toLowerCase().includes(debouncedSearch);
		});
	}

	if (selectedTag !== '') {
		filteredPosts = filteredPosts.filter((item) => item.tags.includes(selectedTag));
	}

	const pageSize = 9;
	const startIndex = (currentPage - 1) * pageSize;
	const currentPosts = filteredPosts.slice(startIndex, startIndex + pageSize);

	return (
		<div className='th07-home'>
			<div className='th07-toolbar'>
				<div>
					<Title level={3}>Trang chủ blog</Title>
					<Text type='secondary'>Hiển thị danh sách bài viết, tìm kiếm, lọc tag và phân trang.</Text>
				</div>

				<Input
					allowClear
					placeholder='Tìm kiếm bài viết...'
					value={searchInput}
					onChange={(event) => setSearchInput(event.target.value)}
					style={{ width: 320 }}
				/>
			</div>

			<div className='th07-tag-filter'>
				<Space size={[8, 8]} wrap>
					<Tag
						color={selectedTag === '' ? 'blue' : 'default'}
						className='th07-clickable-tag'
						onClick={() => onSelectTag('')}
					>
						Tất cả
					</Tag>
					{tags.map((tag) => (
						<Tag
							key={tag.id}
							color={selectedTag === tag.name ? 'blue' : 'default'}
							className='th07-clickable-tag'
							onClick={() => onSelectTag(tag.name)}
						>
							{tag.name}
						</Tag>
					))}
				</Space>
			</div>

			<Row gutter={[16, 16]}>
				{currentPosts.map((post) => (
					<Col key={post.id} xs={24} sm={12} lg={8}>
						<Card
							hoverable
							cover={<img alt={post.title} src={post.thumbnail} className='th07-post-image' />}
							className='th07-post-card'
						>
							<Title level={4} className='th07-post-title'>
								{post.title}
							</Title>
							<Paragraph ellipsis={{ rows: 3 }}>{post.summary}</Paragraph>
							<div className='th07-post-meta'>
								<Text>Ngày đăng: {post.createdAt}</Text>
								<Text>Tác giả: {post.authorName}</Text>
							</div>
							<div className='th07-post-tags'>
								<Space size={[6, 6]} wrap>
									{post.tags.map((tagName) => (
										<Tag key={`${post.id}-${tagName}`} onClick={() => onSelectTag(tagName)}>
											{tagName}
										</Tag>
									))}
								</Space>
							</div>
							<Button type='primary' block onClick={() => onOpenPost(post.id)}>
								Đọc bài viết
							</Button>
						</Card>
					</Col>
				))}
			</Row>

			{filteredPosts.length === 0 ? (
				<Empty description='Không có bài viết phù hợp' style={{ marginTop: 24 }} />
			) : (
				<div className='th07-pagination-wrap'>
					<Pagination
						current={currentPage}
						pageSize={pageSize}
						total={filteredPosts.length}
						onChange={(page) => setCurrentPage(page)}
						showSizeChanger={false}
					/>
				</div>
			)}
		</div>
	);
};

export default BlogHome;
