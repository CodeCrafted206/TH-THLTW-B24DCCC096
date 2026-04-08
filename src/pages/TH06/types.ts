export type DestinationType = 'Biển' | 'Núi' | 'Thành phố';

export interface DestinationItem {
	id: string;
	name: string;
	location: string;
	type: DestinationType;
	image: string;
	rating: number;
	price: number;
	description: string;
	visitDuration: number;
	foodCost: number;
	stayCost: number;
	transportCost: number;
	travelTime: number;
	popularity: number;
}

export interface ItineraryPlace {
	id: string;
	destinationId: string;
	day: number;
	order: number;
}

export interface BudgetLimit {
	total: number;
}

export interface MonthlyPlanStat {
	month: string;
	count: number;
	revenue: number;
}

export interface CategoryBudget {
	label: string;
	value: number;
}
