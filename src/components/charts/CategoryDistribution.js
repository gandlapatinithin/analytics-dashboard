import React, { useContext, useMemo } from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import { DataContext } from '../../contexts/DataContext';

const CategoryDistribution = () => {
    const { data } = useContext(DataContext);
    
    const chartData = useMemo(() => {
        const categoryTotals = {};
        data.forEach(item => {
            categoryTotals[item.category] = (categoryTotals[item.category] || 0) + item.value;
        });
        
        const colors = ['#6366f1', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981'];
        return Object.entries(categoryTotals).map(([name, value], index) => ({
            name,
            value,
            color: colors[index % colors.length]
        }));
    }, [data]);

    return (
        <div style={{ height: '400px' }}>
            <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                    <Pie
                        data={chartData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                        outerRadius={120}
                        fill="#8884d8"
                        dataKey="value"
                    >
                        {chartData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                        </Pie>
                    <Tooltip 
                        formatter={(value) => [`$${value.toLocaleString()}`, 'Total']}
                        contentStyle={{ 
                            backgroundColor: 'var(--bg-white)', 
                            border: '1px solid var(--border-light)',
                            borderRadius: 'var(--border-radius)'
                        }}
                    />
                </PieChart>
            </ResponsiveContainer>
        </div>
    );
};

export default CategoryDistribution;