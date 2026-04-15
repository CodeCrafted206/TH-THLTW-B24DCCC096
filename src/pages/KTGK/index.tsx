import React, { useMemo, useState } from 'react';
import { PageContainer } from '@ant-design/pro-layout';
import { message } from 'antd';
import RoomFormModal from './components/RoomFormModal';
import RoomTable from './components/RoomTable';
import RoomToolbar from './components/RoomToolbar';
import { initialRooms, personInChargeOptions, roomTypeOptions } from './mockData';
import './style.less';
import type { RoomFormValues, RoomItem, RoomType } from './types';

const KTGKPage: React.FC = () => {
	const [rooms, setRooms] = useState<RoomItem[]>(initialRooms);
	const [searchText, setSearchText] = useState('');
	const [selectedType, setSelectedType] = useState<RoomType | undefined>(undefined);
	const [selectedManagerId, setSelectedManagerId] = useState<string | undefined>(undefined);
	const [sortOrder, setSortOrder] = useState<'ascend' | 'descend' | undefined>(undefined);
	const [isModalVisible, setIsModalVisible] = useState(false);
	const [editingRoom, setEditingRoom] = useState<RoomItem | null>(null);

	const filteredRooms = useMemo(() => {
		let result = [...rooms];

		if (searchText.trim() !== '') {
			const keyword = searchText.trim().toLowerCase();
			result = result.filter((item) => {
				return item.code.toLowerCase().includes(keyword) || item.name.toLowerCase().includes(keyword);
			});
		}

		if (selectedType) {
			result = result.filter((item) => item.type === selectedType);
		}

		if (selectedManagerId) {
			result = result.filter((item) => item.managerId === selectedManagerId);
		}

		if (sortOrder === 'ascend') {
			result.sort((a, b) => a.capacity - b.capacity);
		}

		if (sortOrder === 'descend') {
			result.sort((a, b) => b.capacity - a.capacity);
		}

		return result;
	}, [rooms, searchText, selectedType, selectedManagerId, sortOrder]);

	const openAddModal = () => {
		setEditingRoom(null);
		setIsModalVisible(true);
	};

	const openEditModal = (room: RoomItem) => {
		setEditingRoom(room);
		setIsModalVisible(true);
	};

	const closeModal = () => {
		setEditingRoom(null);
		setIsModalVisible(false);
	};

	const handleSubmit = (values: RoomFormValues) => {
		const selectedManager = personInChargeOptions.find((item) => item.id === values.managerId);

		if (!selectedManager) {
			message.error('Không tìm thấy người phụ trách');
			return;
		}

		if (editingRoom) {
			const nextRooms = rooms.map((item) => {
				if (item.id === editingRoom.id) {
					return {
						...item,
						code: values.code,
						name: values.name,
						capacity: values.capacity,
						type: values.type,
						managerId: values.managerId,
						managerName: selectedManager.name,
					};
				}
				return item;
			});

			setRooms(nextRooms);
			message.success('Chỉnh sửa phòng học thành công');
		} else {
			const newRoom: RoomItem = {
				id: `room-${Date.now()}`,
				code: values.code,
				name: values.name,
				capacity: values.capacity,
				type: values.type,
				managerId: values.managerId,
				managerName: selectedManager.name,
			};

			setRooms([...rooms, newRoom]);
			message.success('Thêm phòng học thành công');
		}

		closeModal();
	};

	const handleDelete = (room: RoomItem) => {
		if (room.capacity >= 30) {
			message.error('Chỉ được xóa phòng dưới 30 chỗ ngồi');
			return;
		}

		const nextRooms = rooms.filter((item) => item.id !== room.id);
		setRooms(nextRooms);
		message.success('Xóa phòng học thành công');
	};

	return (
		<PageContainer className='ktgk-page' title='KTGK - Quản lý phòng học' content='Quản lý danh sách phòng học'>
			<div className='ktgk-summary'>
				Tổng số phòng học hiện có: <strong>{filteredRooms.length}</strong>
			</div>

			<RoomToolbar
				searchText={searchText}
				selectedType={selectedType}
				selectedManagerId={selectedManagerId}
				sortOrder={sortOrder}
				managers={personInChargeOptions}
				roomTypes={roomTypeOptions}
				onSearchChange={setSearchText}
				onTypeChange={setSelectedType}
				onManagerChange={setSelectedManagerId}
				onSortChange={setSortOrder}
				onAdd={openAddModal}
			/>

			<RoomTable rooms={filteredRooms} onEdit={openEditModal} onDelete={handleDelete} />

			<RoomFormModal
				visible={isModalVisible}
				room={editingRoom}
				rooms={rooms}
				managers={personInChargeOptions}
				roomTypes={roomTypeOptions}
				onCancel={closeModal}
				onSubmit={handleSubmit}
			/>
		</PageContainer>
	);
};

export default KTGKPage;
