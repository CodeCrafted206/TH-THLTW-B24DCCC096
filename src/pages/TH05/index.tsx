import React, { useMemo, useState } from 'react';
import { PageContainer } from '@ant-design/pro-layout';
import { message, Tabs } from 'antd';
import ClubTab from './components/ClubTab';
import ApplicationTab from './components/ApplicationTab';
import MemberTab from './components/MemberTab';
import StatisticsTab from './components/StatisticsTab';
import { initialApplications, initialClubs } from './mockData';
import type { ApplicationItem, ClubItem, MemberItem } from './types';

const TH05Page: React.FC = () => {
	const [clubs, setClubs] = useState<ClubItem[]>(initialClubs);
	const [applications, setApplications] = useState<ApplicationItem[]>(initialApplications);

	const createTimeText = () => {
		return new Date().toLocaleString('vi-VN', {
			hour: '2-digit',
			minute: '2-digit',
			day: '2-digit',
			month: '2-digit',
			year: 'numeric',
		});
	};

	const createHistory = (action: string, note?: string) => {
		return {
			id: `history-${Date.now()}-${Math.random()}`,
			action,
			createdAt: createTimeText(),
			adminName: 'Admin',
			note,
		};
	};

	const members = useMemo<MemberItem[]>(() => {
		return applications
			.filter((item) => item.status === 'Approved')
			.map((item) => ({
				...item,
				clubName: clubs.find((club) => club.id === item.clubId)?.name || '',
			}));
	}, [applications, clubs]);

	const handleAddClub = (values: Omit<ClubItem, 'id'>) => {
		const newClub: ClubItem = {
			id: `club-${Date.now()}`,
			...values,
		};
		setClubs([...clubs, newClub]);
		message.success('Đã thêm câu lạc bộ mới');
	};

	const handleUpdateClub = (id: string, values: Omit<ClubItem, 'id'>) => {
		setClubs(clubs.map((item) => (item.id === id ? { ...item, ...values } : item)));
		message.success('Đã cập nhật câu lạc bộ');
	};

	const handleDeleteClub = (id: string) => {
		const isUsed = applications.some((item) => item.clubId === id);
		if (isUsed) {
			message.error('Không thể xóa vì đang có đơn đăng ký hoặc thành viên thuộc CLB này');
			return;
		}

		setClubs(clubs.filter((item) => item.id !== id));
		message.success('Đã xóa câu lạc bộ');
	};

	const handleAddApplication = (values: Omit<ApplicationItem, 'id' | 'history'>) => {
		const newApplication: ApplicationItem = {
			id: `app-${Date.now()}`,
			...values,
			history: [],
		};
		setApplications([...applications, newApplication]);
		message.success('Đã thêm đơn đăng ký');
	};

	const handleUpdateApplication = (id: string, values: Omit<ApplicationItem, 'id' | 'history'>) => {
		setApplications(applications.map((item) => (item.id === id ? { ...item, ...values } : item)));
		message.success('Đã cập nhật đơn đăng ký');
	};

	const handleDeleteApplication = (id: string) => {
		setApplications(applications.filter((item) => item.id !== id));
		message.success('Đã xóa đơn đăng ký');
	};

	const handleApproveApplications = (ids: string[]) => {
		if (ids.length === 0) {
			message.warning('Bạn chưa chọn đơn đăng ký nào');
			return;
		}

		setApplications(
			applications.map((item) => {
				if (!ids.includes(item.id)) {
					return item;
				}

				return {
					...item,
					status: 'Approved',
					rejectNote: '',
					history: [...item.history, createHistory('Approved', 'Đơn đăng ký đã được duyệt.')],
				};
			}),
		);
		message.success(`Đã duyệt ${ids.length} đơn đăng ký`);
	};

	const handleRejectApplications = (ids: string[], note: string) => {
		if (ids.length === 0) {
			message.warning('Bạn chưa chọn đơn đăng ký nào');
			return;
		}

		setApplications(
			applications.map((item) => {
				if (!ids.includes(item.id)) {
					return item;
				}

				return {
					...item,
					status: 'Rejected',
					rejectNote: note,
					history: [...item.history, createHistory('Rejected', note)],
				};
			}),
		);
		message.success(`Đã từ chối ${ids.length} đơn đăng ký`);
	};

	const handleTransferMembers = (ids: string[], nextClubId: string) => {
		setApplications(
			applications.map((item) => {
				if (!ids.includes(item.id)) {
					return item;
				}

				const clubName = clubs.find((club) => club.id === nextClubId)?.name || '';
				return {
					...item,
					clubId: nextClubId,
					history: [...item.history, createHistory('Transferred', `Đã chuyển sang ${clubName}`)],
				};
			}),
		);
		message.success('Đã chuyển câu lạc bộ cho các thành viên đã chọn');
	};

	return (
		<PageContainer
			title='TH05 - Quản lý câu lạc bộ'
			content='Hệ thống quản lý câu lạc bộ, đơn đăng ký thành viên và báo cáo thống kê.'
		>
			<Tabs defaultActiveKey='clubs'>
				<Tabs.TabPane tab='Danh sách câu lạc bộ' key='clubs'>
					<ClubTab
						clubs={clubs}
						members={members}
						onAddClub={handleAddClub}
						onUpdateClub={handleUpdateClub}
						onDeleteClub={handleDeleteClub}
					/>
				</Tabs.TabPane>

				<Tabs.TabPane tab='Quản lý đơn đăng ký' key='applications'>
					<ApplicationTab
						clubs={clubs}
						applications={applications}
						onAddApplication={handleAddApplication}
						onUpdateApplication={handleUpdateApplication}
						onDeleteApplication={handleDeleteApplication}
						onApproveApplications={handleApproveApplications}
						onRejectApplications={handleRejectApplications}
					/>
				</Tabs.TabPane>

				<Tabs.TabPane tab='Thành viên câu lạc bộ' key='members'>
					<MemberTab clubs={clubs} members={members} onTransferMembers={handleTransferMembers} />
				</Tabs.TabPane>

				<Tabs.TabPane tab='Báo cáo thống kê' key='statistics'>
					<StatisticsTab clubs={clubs} applications={applications} />
				</Tabs.TabPane>
			</Tabs>
		</PageContainer>
	);
};

export default TH05Page;
