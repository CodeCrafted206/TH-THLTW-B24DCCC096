import React from 'react';
import ColumnChart from './ColumnChart';
import type { DataChartType } from './index';

const RevenueChart: React.FC<DataChartType> = (props) => {
	return <ColumnChart {...props} />;
};

export default RevenueChart;
