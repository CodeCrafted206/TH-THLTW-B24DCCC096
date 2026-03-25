export type GenderType = 'Nam' | 'Nữ' | 'Khác';
export type ApplicationStatus = 'Pending' | 'Approved' | 'Rejected';

export interface ClubItem {
	id: string;
	name: string;
	avatar: string;
	foundedDate: string;
	description: string;
	president: string;
	isActive: boolean;
}

export interface HistoryItem {
	id: string;
	action: string;
	createdAt: string;
	adminName: string;
	note?: string;
}

export interface ApplicationItem {
	id: string;
	fullName: string;
	email: string;
	phone: string;
	gender: GenderType;
	address: string;
	strength: string;
	clubId: string;
	reason: string;
	status: ApplicationStatus;
	rejectNote?: string;
	history: HistoryItem[];
}

export interface MemberItem extends ApplicationItem {
	clubName: string;
}

export interface ClubTabProps {
	clubs: ClubItem[];
	members: MemberItem[];
	onAddClub: (values: Omit<ClubItem, 'id'>) => void;
	onUpdateClub: (id: string, values: Omit<ClubItem, 'id'>) => void;
	onDeleteClub: (id: string) => void;
}

export interface ApplicationTabProps {
	clubs: ClubItem[];
	applications: ApplicationItem[];
	onAddApplication: (values: Omit<ApplicationItem, 'id' | 'history'>) => void;
	onUpdateApplication: (id: string, values: Omit<ApplicationItem, 'id' | 'history'>) => void;
	onDeleteApplication: (id: string) => void;
	onApproveApplications: (ids: string[]) => void;
	onRejectApplications: (ids: string[], note: string) => void;
}

export interface MemberTabProps {
	clubs: ClubItem[];
	members: MemberItem[];
	onTransferMembers: (ids: string[], nextClubId: string) => void;
}

export interface StatisticsTabProps {
	clubs: ClubItem[];
	applications: ApplicationItem[];
}
