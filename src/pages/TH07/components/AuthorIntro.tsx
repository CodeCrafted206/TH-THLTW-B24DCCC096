import React from 'react';
import { Card, Space, Tag, Typography } from 'antd';
import type { AuthorInfo } from '../types';

const { Link, Paragraph, Title } = Typography;

interface AuthorIntroProps {
	author: AuthorInfo;
}

const AuthorIntro: React.FC<AuthorIntroProps> = ({ author }) => {
	return (
		<Card className='th07-about-card'>
			<div className='th07-about-header'>
				<img alt={author.name} src={author.avatar} className='th07-author-avatar' />
				<div>
					<Title level={2}>{author.name}</Title>
					<Paragraph>{author.bio}</Paragraph>
				</div>
			</div>

			<div className='th07-about-section'>
				<Title level={4}>Kỹ năng</Title>
				<Space size={[8, 8]} wrap>
					{author.skills.map((skill) => (
						<Tag color='blue' key={skill}>
							{skill}
						</Tag>
					))}
				</Space>
			</div>

			<div className='th07-about-section'>
				<Title level={4}>Liên kết mạng xã hội</Title>
				<Space direction='vertical'>
					{author.socials.map((item) => (
						<Link href={item.url} key={item.label} target='_blank'>
							{item.label}
						</Link>
					))}
				</Space>
			</div>
		</Card>
	);
};

export default AuthorIntro;
