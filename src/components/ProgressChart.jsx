import React from 'react';
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    BarChart,
    Bar,
    Cell
} from 'recharts';

const ProgressChart = ({ data, type = 'calories' }) => {
    // Process data to group by date for the chart
    const chartData = Object.keys(data).map(date => ({
        date,
        value: data[date].reduce((sum, item) => sum + (item[type === 'calories' ? 'calories' : 'protein'] || 0), 0)
    })).sort((a, b) => new Date(a.date) - new Date(b.date));

    // For workout frequency, nested logic
    const workoutData = Object.keys(data).map(date => ({
        date,
        count: data[date].length
    })).sort((a, b) => new Date(a.date) - new Date(b.date));

    if (type === 'workouts') {
        return (
            <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={workoutData}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                        <XAxis
                            dataKey="date"
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: '#9CA3AF', fontSize: 10 }}
                            dy={10}
                            tickFormatter={(str) => {
                                const date = new Date(str);
                                return date.toLocaleDateString([], { weekday: 'short' });
                            }}
                        />
                        <YAxis hide />
                        <Tooltip
                            contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                            cursor={{ fill: '#F3F4F6' }}
                        />
                        <Bar dataKey="count" fill="#6366F1" radius={[4, 4, 0, 0]} barSize={20} />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        );
    }

    const color = type === 'calories' ? '#F59E0B' : '#8B5CF6';
    const gradientId = `color-${type}`;

    return (
        <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                    <defs>
                        <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor={color} stopOpacity={0.3} />
                            <stop offset="95%" stopColor={color} stopOpacity={0} />
                        </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                    <XAxis
                        dataKey="date"
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: '#9CA3AF', fontSize: 10 }}
                        dy={10}
                        tickFormatter={(str) => {
                            const date = new Date(str);
                            return date.toLocaleDateString([], { month: 'short', day: 'numeric' });
                        }}
                    />
                    <YAxis hide />
                    <Tooltip
                        contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                    />
                    <Area
                        type="monotone"
                        dataKey="value"
                        stroke={color}
                        strokeWidth={3}
                        fillOpacity={1}
                        fill={`url(#${gradientId})`}
                    />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    );
};

export default ProgressChart;
