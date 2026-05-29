import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from 'recharts';
import { formatCurrency, formatDate } from '../utils/formatters';

const PriceHistoryChart = ({ data }) => {
  const chartData = data.map((point) => ({
    ...point,
    label: formatDate(point.date)
  }));

  return (
    <div className="h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={chartData} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
          <XAxis dataKey="label" tickLine={false} axisLine={false} tick={{ fontSize: 12 }} />
          <YAxis
            tickLine={false}
            axisLine={false}
            tick={{ fontSize: 12 }}
            tickFormatter={(value) => formatCurrency(value).replace('.00', '')}
            width={82}
          />
          <Tooltip
            formatter={(value) => [formatCurrency(value), 'Price']}
            contentStyle={{
              borderRadius: 8,
              border: '1px solid #e2e8f0'
            }}
          />
          <Line
            type="monotone"
            dataKey="price"
            stroke="#0891b2"
            strokeWidth={3}
            dot={{ r: 3 }}
            activeDot={{ r: 5 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default PriceHistoryChart;
