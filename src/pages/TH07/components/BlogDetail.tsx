import React, { useMemo } from 'react';
import { Button, Card, Divider, Empty, Space, Tag, Typography } from 'antd';
import type { AuthorInfo, PostItem } from '../types';

const { Paragraph, Text, Title } = Typography;

interface BlogDetailProps {
	post: PostItem | null;
	author: AuthorInfo;
	posts: PostItem[];
	onBack: () => void;
	onOpenPost: (postId: string) => void;
}

const escapeHtml = (value: string) => {
	return value
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;')
		.replace(/"/g, '&quot;')
		.replace(/'/g, '&#39;');
};

const formatInlineMarkdown = (text: string) => {
	let result = escapeHtml(text);
	result = result.replace(/`([^`]+)`/g, '<code>$1</code>');
	result = result.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
	result = result.replace(/\*([^*]+)\*/g, '<em>$1</em>');
	result = result.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noreferrer">$1</a>');
	return result;
};

const renderMarkdown = (content: string) => {
	const lines = content.split('\n');
	const htmlParts: string[] = [];
	let listItems: string[] = [];
	let codeBlock: string[] = [];
	let isCodeBlock = false;

	const closeList = () => {
		if (listItems.length > 0) {
			htmlParts.push(`<ul>${listItems.join('')}</ul>`);
			listItems = [];
		}
	};

	for (let i = 0; i < lines.length; i += 1) {
		const line = lines[i];
		const trimmedLine = line.trim();

		if (trimmedLine.startsWith('```')) {
			if (!isCodeBlock) {
				closeList();
				isCodeBlock = true;
				codeBlock = [];
			} else {
				htmlParts.push(`<pre><code>${escapeHtml(codeBlock.join('\n'))}</code></pre>`);
				isCodeBlock = false;
			}
			continue;
		}

		if (isCodeBlock) {
			codeBlock.push(line);
			continue;
		}

		if (trimmedLine === '') {
			closeList();
			continue;
		}

		if (trimmedLine.startsWith('- ') || trimmedLine.startsWith('* ')) {
			listItems.push(`<li>${formatInlineMarkdown(trimmedLine.slice(2))}</li>`);
			continue;
		}

		closeList();

		if (trimmedLine.startsWith('### ')) {
			htmlParts.push(`<h3>${formatInlineMarkdown(trimmedLine.slice(4))}</h3>`);
			continue;
		}

		if (trimmedLine.startsWith('## ')) {
			htmlParts.push(`<h2>${formatInlineMarkdown(trimmedLine.slice(3))}</h2>`);
			continue;
		}

		if (trimmedLine.startsWith('# ')) {
			htmlParts.push(`<h1>${formatInlineMarkdown(trimmedLine.slice(2))}</h1>`);
			continue;
		}

		if (trimmedLine.startsWith('> ')) {
			htmlParts.push(`<blockquote>${formatInlineMarkdown(trimmedLine.slice(2))}</blockquote>`);
			continue;
		}

		htmlParts.push(`<p>${formatInlineMarkdown(trimmedLine)}</p>`);
	}

	closeList();

	return htmlParts.join('');
};

const BlogDetail: React.FC<BlogDetailProps> = ({ post, author, posts, onBack, onOpenPost }) => {
	const relatedPosts = useMemo(() => {
		if (!post) {
			return [];
		}

		return posts.filter((item) => {
			if (item.id === post.id || item.status !== 'Đã đăng') {
				return false;
			}

			for (let i = 0; i < item.tags.length; i += 1) {
				if (post.tags.includes(item.tags[i])) {
					return true;
				}
			}

			return false;
		});
	}, [post, posts]);

	if (!post) {
		return <Empty description='Bạn chưa chọn bài viết nào' />;
	}

	return (
		<div className='th07-detail'>
			<Button onClick={onBack} style={{ marginBottom: 16 }}>
				Quay lại danh sách
			</Button>

			<Card>
				<img alt={post.title} src={post.thumbnail} className='th07-detail-image' />
				<Title level={2}>{post.title}</Title>
				<Paragraph type='secondary'>{post.summary}</Paragraph>

				<div className='th07-detail-meta'>
					<Text>Tác giả: {post.authorName}</Text>
					<Text>Ngày đăng: {post.createdAt}</Text>
					<Text>Lượt xem: {post.views}</Text>
				</div>

				<Space size={[8, 8]} wrap className='th07-detail-tags'>
					{post.tags.map((tagName) => (
						<Tag key={tagName}>{tagName}</Tag>
					))}
				</Space>

				<Divider />

				<div className='th07-markdown-content' dangerouslySetInnerHTML={{ __html: renderMarkdown(post.content) }} />

				<Divider />

				<div className='th07-author-box'>
					<img alt={author.name} src={author.avatar} className='th07-author-avatar-small' />
					<div>
						<Title level={4}>Thông tin tác giả</Title>
						<Paragraph>{author.bio}</Paragraph>
					</div>
				</div>
			</Card>

			<Card title='Bài viết liên quan' style={{ marginTop: 16 }}>
				{relatedPosts.length === 0 ? (
					<Empty description='Không có bài viết liên quan' />
				) : (
					<Space direction='vertical' style={{ width: '100%' }}>
						{relatedPosts.slice(0, 4).map((item) => (
							<Card key={item.id} size='small' className='th07-related-card'>
								<Space direction='vertical' style={{ width: '100%' }}>
									<Title level={5} style={{ marginBottom: 0 }}>
										{item.title}
									</Title>
									<Text type='secondary'>{item.createdAt}</Text>
									<Button type='link' style={{ padding: 0 }} onClick={() => onOpenPost(item.id)}>
										Xem bài này
									</Button>
								</Space>
							</Card>
						))}
					</Space>
				)}
			</Card>
		</div>
	);
};

export default BlogDetail;
