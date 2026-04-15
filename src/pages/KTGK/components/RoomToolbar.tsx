import React from 'react';
import { Button, Col, Input, Row, Select } from 'antd';
import type { PersonInCharge, RoomType } from '../types';

const { Option } = Select;

interface RoomToolbarProps {
	searchText: string;
	selectedType?: RoomType;
	selectedManagerId?: string;
	sortOrder?: 'ascend' | 'descend';
	managers: PersonInCharge[];
	roomTypes: RoomType[];
	onSearchChange: (value: string) => void;
	onTypeChange: (value?: RoomType) => void;
	onManagerChange: (value?: string) => void;
	onSortChange: (value?: 'ascend' | 'descend') => void;
	onAdd: () => void;
}

const RoomToolbar: React.FC<RoomToolbarProps> = ({
	searchText,
	selectedType,
	selectedManagerId,
	sortOrder,
	managers,
	roomTypes,
	onSearchChange,
	onTypeChange,
	onManagerChange,
	onSortChange,
	onAdd,
}) => {
	return (
		<div className='ktgk-toolbar'>
			<Row gutter={[12, 12]}>
				<Col xs={24} md={12} lg={8}>
					<Input
						allowClear
						placeholder='Tìm theo mã phòng hoặc tên phòng'
						value={searchText}
						onChange={(event) => onSearchChange(event.target.value)}
					/>
				</Col>

				<Col xs={24} md={12} lg={5}>
					<Select
						allowClear
						placeholder='Lọc theo loại phòng'
						style={{ width: '100%' }}
						value={selectedType}
						onChange={onTypeChange}
					>
						{roomTypes.map((item) => (
							<Option key={item} value={item}>
								{item}
							</Option>
						))}
					</Select>
				</Col>

				<Col xs={24} md={12} lg={5}>
					<Select
						allowClear
						placeholder='Lọc theo người phụ trách'
						style={{ width: '100%' }}
						value={selectedManagerId}
						onChange={onManagerChange}
					>
						{managers.map((item) => (
							<Option key={item.id} value={item.id}>
								{item.name}
							</Option>
						))}
					</Select>
				</Col>

				<Col xs={24} md={12} lg={4}>
					<Select
						allowClear
						placeholder='Sắp xếp số chỗ'
						style={{ width: '100%' }}
						value={sortOrder}
						onChange={onSortChange}
					>
						<Option value='ascend'>Tăng dần</Option>
						<Option value='descend'>Giảm dần</Option>
					</Select>
				</Col>

				<Col xs={24} md={24} lg={2}>
					<Button block type='primary' onClick={onAdd}>
						Thêm
					</Button>
				</Col>
			</Row>
		</div>
	);
};

export default RoomToolbar;
