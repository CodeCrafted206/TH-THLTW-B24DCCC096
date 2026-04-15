import type { PersonInCharge, RoomItem, RoomType } from './types';

export const roomTypeOptions: RoomType[] = ['Lý thuyết', 'Thực hành', 'Hội trường'];

export const personInChargeOptions: PersonInCharge[] = [
	{ id: 'manager-1', name: 'Nguyễn Văn An' },
	{ id: 'manager-2', name: 'Trần Thị Bình' },
	{ id: 'manager-3', name: 'Lê Hoàng Minh' },
	{ id: 'manager-4', name: 'Phạm Thu Hà' },
];

export const initialRooms: RoomItem[] = [
	{
		id: 'room-1',
		code: 'A101',
		name: 'Phòng A101',
		capacity: 45,
		type: 'Lý thuyết',
		managerId: 'manager-1',
		managerName: 'Nguyễn Văn An',
	},
	{
		id: 'room-2',
		code: 'B205',
		name: 'Phòng máy B205',
		capacity: 28,
		type: 'Thực hành',
		managerId: 'manager-2',
		managerName: 'Trần Thị Bình',
	},
	{
		id: 'room-3',
		code: 'C301',
		name: 'Hội trường C301',
		capacity: 150,
		type: 'Hội trường',
		managerId: 'manager-3',
		managerName: 'Lê Hoàng Minh',
	},
	{
		id: 'room-4',
		code: 'D102',
		name: 'Phòng D102',
		capacity: 32,
		type: 'Lý thuyết',
		managerId: 'manager-4',
		managerName: 'Phạm Thu Hà',
	},
];
