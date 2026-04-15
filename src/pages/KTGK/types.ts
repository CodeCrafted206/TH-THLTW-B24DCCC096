export type RoomType = 'Lý thuyết' | 'Thực hành' | 'Hội trường';

export interface PersonInCharge {
	id: string;
	name: string;
}

export interface RoomItem {
	id: string;
	code: string;
	name: string;
	capacity: number;
	type: RoomType;
	managerId: string;
	managerName: string;
}

export interface RoomFormValues {
	code: string;
	name: string;
	capacity: number;
	type: RoomType;
	managerId: string;
}
