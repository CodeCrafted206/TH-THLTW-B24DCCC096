import React, { useState } from 'react';
import { PageContainer } from '@ant-design/pro-layout';
import { message, Tabs } from 'antd';
import AdminPanel from './components/AdminPanel';
import BudgetDashboard from './components/BudgetDashboard';
import DestinationExplorer from './components/DestinationExplorer';
import ItineraryPlanner from './components/ItineraryPlanner';
import { initialBudget, initialDestinations, initialItinerary, initialMonthlyStats } from './mockData';
import './style.less';
import type { CategoryBudget, DestinationItem, ItineraryPlace } from './types';

const TH06Page: React.FC = () => {
	const [destinations, setDestinations] = useState<DestinationItem[]>(initialDestinations);
	const [itinerary, setItinerary] = useState<ItineraryPlace[]>(initialItinerary);

	let sortedItinerary = [...itinerary];
	sortedItinerary.sort((a, b) => {
		if (a.day !== b.day) {
			return a.day - b.day;
		}
		return a.order - b.order;
	});

	let food = 0;
	let stay = 0;
	let transport = 0;

	for (let i = 0; i < itinerary.length; i += 1) {
		const currentItem = itinerary[i];
		const destination = destinations.find((des) => des.id === currentItem.destinationId);
		if (destination) {
			food += destination.foodCost;
			stay += destination.stayCost;
			transport += destination.transportCost;
		}
	}

	const categoryBudgets: CategoryBudget[] = [
		{ label: 'Ăn uống', value: food },
		{ label: 'Lưu trú', value: stay },
		{ label: 'Di chuyển', value: transport },
	];

	const addToItinerary = (destinationId: string, day = 1) => {
		const sameDayItems = itinerary.filter((item) => item.day === day);
		const nextOrder = sameDayItems.length + 1;

		setItinerary([
			...itinerary,
			{
				id: `plan-${Date.now()}`,
				destinationId,
				day,
				order: nextOrder,
			},
		]);
		message.success('Đã thêm điểm đến vào lịch trình');
	};

	const removeFromItinerary = (id: string) => {
		const currentItem = itinerary.find((item) => item.id === id);
		if (!currentItem) {
			return;
		}

		const nextItems = itinerary
			.filter((item) => item.id !== id)
			.map((item) => {
				if (item.day === currentItem.day && item.order > currentItem.order) {
					return { ...item, order: item.order - 1 };
				}
				return item;
			});

		setItinerary(nextItems);
		message.success('Đã xóa điểm đến khỏi lịch trình');
	};

	const swapOrder = (id: string, direction: 'up' | 'down') => {
		const currentItem = itinerary.find((item) => item.id === id);
		if (!currentItem) {
			return;
		}

		const targetOrder = direction === 'up' ? currentItem.order - 1 : currentItem.order + 1;
		const targetItem = itinerary.find(
			(item) => item.day === currentItem.day && item.order === targetOrder,
		);

		if (!targetItem) {
			return;
		}

		setItinerary(
			itinerary.map((item) => {
				if (item.id === currentItem.id) {
					return { ...item, order: targetItem.order };
				}
				if (item.id === targetItem.id) {
					return { ...item, order: currentItem.order };
				}
				return item;
			}),
		);
	};

	const addDestination = (values: Omit<DestinationItem, 'id'>) => {
		setDestinations([
			...destinations,
			{
				id: `des-${Date.now()}`,
				...values,
			},
		]);
		message.success('Đã thêm điểm đến mới');
	};

	const updateDestination = (id: string, values: Omit<DestinationItem, 'id'>) => {
		setDestinations(destinations.map((item) => (item.id === id ? { ...item, ...values } : item)));
		message.success('Đã cập nhật điểm đến');
	};

	const deleteDestination = (id: string) => {
		const usedInItinerary = itinerary.some((item) => item.destinationId === id);
		if (usedInItinerary) {
			message.error('Không thể xóa vì điểm đến này đang có trong lịch trình.');
			return;
		}

		setDestinations(destinations.filter((item) => item.id !== id));
		message.success('Đã xóa điểm đến');
	};

	return (
		<PageContainer
			className='th06-page'
			title='Ứng dụng lập kế hoạch du lịch'
			content='Một trang web cho phép bạn khám phá các điểm du lịch nổi tiếng'
		>
			<Tabs defaultActiveKey='explorer'>
				<Tabs.TabPane key='explorer' tab='Khám phá điểm đến'>
					<DestinationExplorer
						destinations={destinations}
						onAddToItinerary={(destinationId) => addToItinerary(destinationId, 1)}
					/>
				</Tabs.TabPane>
				<Tabs.TabPane key='planner' tab='Tạo lịch trình'>
					<ItineraryPlanner
						destinations={destinations}
						itinerary={sortedItinerary}
						onAddByDay={addToItinerary}
						onRemove={removeFromItinerary}
						onMoveUp={(id) => swapOrder(id, 'up')}
						onMoveDown={(id) => swapOrder(id, 'down')}
					/>
				</Tabs.TabPane>
				<Tabs.TabPane key='budget' tab='Quản lý ngân sách'>
					<BudgetDashboard budgetLimit={initialBudget} categoryBudgets={categoryBudgets} />
				</Tabs.TabPane>
				<Tabs.TabPane key='admin' tab='Trang quản trị'>
					<AdminPanel
						destinations={destinations}
						monthlyStats={initialMonthlyStats}
						createdPlanCount={itinerary.length}
						onAddDestination={addDestination}
						onUpdateDestination={updateDestination}
						onDeleteDestination={deleteDestination}
					/>
				</Tabs.TabPane>
			</Tabs>
		</PageContainer>
	);
};

export default TH06Page;
