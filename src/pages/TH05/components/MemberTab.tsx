import React, { useMemo, useState } from 'react';
import { Button, Modal, Select, Space, Table } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import type { MemberItem, MemberTabProps } from '../types';

const MemberTab: React.FC<MemberTabProps> = ({ clubs, members, onTransferMembers }) => {
	const [selectedClubId, setSelectedClubId] = useState<string | undefined>(undefined);
	const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
	const [openTransfer, setOpenTransfer] = useState(false);
	const [nextClubId, setNextClubId] = useState<string | undefined>(undefined);

	const filteredMembers = useMemo(() => {
		return members.filter((item) => !selectedClubId || item.clubId === selectedClubId);
	}, [members, selectedClubId]);

	const columns: ColumnsType<MemberItem> = [
		{
			title: 'Họ tên',
			dataIndex: 'fullName',
			sorter: (a, b) => a.fullName.localeCompare(b.fullName),
		},
		{
			title: 'Email',
			dataIndex: 'email',
		},
		{
			title: 'SĐT',
			dataIndex: 'phone',
		},
		{
			title: 'Giới tính',
			dataIndex: 'gender',
		},
		{
			title: 'Địa chỉ',
			dataIndex: 'address',
		},
		{
			title: 'Sở trường',
			dataIndex: 'strength',
		},
		{
			title: 'Câu lạc bộ hiện tại',
			dataIndex: 'clubName',
			sorter: (a, b) => a.clubName.localeCompare(b.clubName),
		},
	];

	return (
		<>
			<Space style={{ marginBottom: 16 }} wrap>
				<Select
					placeholder='Lọc theo CLB'
					style={{ width: 260 }}
					allowClear
					value={selectedClubId}
					onChange={(value) => setSelectedClubId(value)}
				>
					{clubs.map((club) => (
						<Select.Option key={club.id} value={club.id}>
							{club.name}
						</Select.Option>
					))}
				</Select>

				<Button type='primary' disabled={selectedRowKeys.length === 0} onClick={() => setOpenTransfer(true)}>
					Chuyển CLB cho {selectedRowKeys.length} thành viên
				</Button>
			</Space>

			<Table
				rowKey='id'
				columns={columns}
				dataSource={filteredMembers}
				rowSelection={{
					selectedRowKeys,
					onChange: (keys) => setSelectedRowKeys(keys),
				}}
				scroll={{ x: 1200 }}
			/>

			<Modal
				title='Chuyển câu lạc bộ'
				visible={openTransfer}
				onCancel={() => {
					setOpenTransfer(false);
					setNextClubId(undefined);
				}}
				onOk={() => {
					if (!nextClubId) {
						return;
					}
					onTransferMembers(selectedRowKeys as string[], nextClubId);
					setOpenTransfer(false);
					setNextClubId(undefined);
					setSelectedRowKeys([]);
				}}
			>
				<p>Đang chuyển câu lạc bộ cho {selectedRowKeys.length} thành viên.</p>
				<Select
					placeholder='Chọn câu lạc bộ muốn chuyển đến'
					style={{ width: '100%' }}
					value={nextClubId}
					onChange={(value) => setNextClubId(value)}
				>
					{clubs.map((club) => (
						<Select.Option key={club.id} value={club.id}>
							{club.name}
						</Select.Option>
					))}
				</Select>
			</Modal>
		</>
	);
};

export default MemberTab;
