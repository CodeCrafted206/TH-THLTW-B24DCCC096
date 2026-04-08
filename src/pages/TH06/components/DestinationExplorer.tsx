import React, { useState } from 'react';
import { Button, Card, Col, InputNumber, Rate, Row, Select, Space, Tag, Typography } from 'antd';
import type { DestinationItem, DestinationType } from '../types';

const { Paragraph, Text, Title } = Typography;
const { Option } = Select;

interface DestinationExplorerProps {
	destinations: DestinationItem[];
	onAddToItinerary: (destinationId: string) => void;
}

const DestinationExplorer: React.FC<DestinationExplorerProps> = ({ destinations, onAddToItinerary }) => {
	const [typeFilter, setTypeFilter] = useState<'Tất cả' | DestinationType>('Tất cả');
	const [maxPrice, setMaxPrice] = useState<number | undefined>();
	const [minRating, setMinRating] = useState<number>(0);
	const [sortBy, setSortBy] = useState<string>('rating-desc');

	let filteredDestinations = [...destinations];

	if (typeFilter !== 'Tất cả') {
		filteredDestinations = filteredDestinations.filter((item) => item.type === typeFilter);
	}

	if (maxPrice) {
		filteredDestinations = filteredDestinations.filter((item) => item.price <= maxPrice);
	}

	if (minRating > 0) {
		filteredDestinations = filteredDestinations.filter((item) => item.rating >= minRating);
	}

	if (sortBy === 'rating-desc') {
		filteredDestinations.sort((a, b) => b.rating - a.rating);
	}
	if (sortBy === 'price-asc') {
		filteredDestinations.sort((a, b) => a.price - b.price);
	}
	if (sortBy === 'price-desc') {
		filteredDestinations.sort((a, b) => b.price - a.price);
	}

	return (
		<div>
			<Title level={4}>Khám phá điểm đến</Title>
			<Space wrap className='th06-filter-bar'>
				<Select value={typeFilter} onChange={setTypeFilter} style={{ width: 170 }}>
					<Option value='Tất cả'>Tất cả loại hình</Option>
					<Option value='Biển'>Biển</Option>
					<Option value='Núi'>Núi</Option>
					<Option value='Thành phố'>Thành phố</Option>
				</Select>
				<InputNumber
					min={0}
					value={maxPrice}
					onChange={(value) => setMaxPrice(value || undefined)}
					placeholder='Giá tối đa'
					style={{ width: 170 }}
				/>
				<Select value={minRating} onChange={setMinRating} style={{ width: 170 }}>
					<Option value={0}>Mọi đánh giá</Option>
					<Option value={4}>Từ 4 sao</Option>
					<Option value={4.5}>Từ 4.5 sao</Option>
				</Select>
				<Select value={sortBy} onChange={setSortBy} style={{ width: 190 }}>
					<Option value='rating-desc'>Sắp xếp: Rating cao</Option>
					<Option value='price-asc'>Sắp xếp: Giá tăng</Option>
					<Option value='price-desc'>Sắp xếp: Giá giảm</Option>
				</Select>
			</Space>

			<Row gutter={[16, 16]}>
				{filteredDestinations.map((item) => (
					<Col xs={24} sm={12} lg={8} key={item.id}>
						<Card
							hoverable
							cover={<img alt={item.name} src={item.image} className='th06-card-image' />}
							actions={[
								<Button type='link' key='add' onClick={() => onAddToItinerary(item.id)}>
									Thêm vào lịch trình
								</Button>,
							]}
						>
							<Space direction='vertical' size={8} style={{ width: '100%' }}>
								<Space>
									<Title level={5} style={{ margin: 0 }}>
										{item.name}
									</Title>
									<Tag color='blue'>{item.type}</Tag>
								</Space>
								<Text>{item.location}</Text>
								<Rate disabled allowHalf defaultValue={item.rating} />
								<Text strong>{item.price.toLocaleString('vi-VN')} đ</Text>
								<Paragraph ellipsis={{ rows: 2 }}>{item.description}</Paragraph>
							</Space>
						</Card>
					</Col>
				))}
			</Row>
		</div>
	);
};

export default DestinationExplorer;
