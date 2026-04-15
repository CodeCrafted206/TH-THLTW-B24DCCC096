import React from 'react';
import { Button, Popconfirm, Space, Table, Tag } from 'antd';
import type { ColumnsType } from 'antd/lib/table';
import type { RoomItem } from '../types';

interface RoomTableProps {
	rooms: RoomItem[];
	onEdit: (room: RoomItem) => void;
	onDelete: (room: RoomItem) => void;
}

const RoomTable: React.FC<RoomTableProps> = ({ rooms, onEdit, onDelete }) => {
	const columns: ColumnsType<RoomItem> = [
		{
			title: 'Mã phòng',
			dataIndex: 'code',
			key: 'code',
		},
		{
			title: 'Tên phòng',
			dataIndex: 'name',
			key: 'name',
		},
		{
			title: 'Số chỗ ngồi',
			dataIndex: 'capacity',
			key: 'capacity',
		},
		{
			title: 'Loại phòng',
			dataIndex: 'type',
			key: 'type',
			render: (value: string) => <Tag color='blue'>{value}</Tag>,
		},
		{
			title: 'Người phụ trách',
			dataIndex: 'managerName',
			key: 'managerName',
		},
		{
			title: 'Thao tác',
			key: 'action',
			render: (_, record) => {
				const canDelete = record.capacity < 30;

				return (
					<Space>
						<Button type='link' onClick={() => onEdit(record)}>
							Sửa
						</Button>

						{canDelete ? (
							<Popconfirm
								title='Bạn có chắc chắn muốn xóa phòng này không?'
								okText='Xóa'
								cancelText='Hủy'
								onConfirm={() => onDelete(record)}
							>
								<Button danger type='link'>
									Xóa
								</Button>
							</Popconfirm>
						) : (
							<Button danger disabled type='link'>
								Xóa
							</Button>
						)}
					</Space>
				);
			},
		},
	];

	return (
		<div className='ktgk-table-wrapper'>
			<Table rowKey='id' columns={columns} dataSource={rooms} pagination={{ pageSize: 5 }} />
		</div>
	);
};

export default RoomTable;
