import React, { useContext, useMemo } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { DataContext } from '../../contexts/DataContext';

const TimeSeriesChart = () => {
    const { data } = useContext(DataContext);
    
    const chartData = useMemo(() => {
        return data.slice(-50).map(item => ({
            ...item,
            date: new Date(item.date).toLocaleDateString('en-US', { 
                month: 'short', 
                day: 'numeric',
                hour: 'numeric'
            })
        }));
    }, [data]);

    return (
        <div style={{ height: '400px' }}>
            <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                    <defs>
                        <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                            <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                        </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip 
                        formatter={(value) => [`$${value.toLocaleString()}`, 'Value']}
                        labelStyle={{ color: 'var(--text-primary)' }}
                        contentStyle={{ 
                            backgroundColor: 'var(--bg-white)', 
                            border: '1px solid var(--border-light)',
                            borderRadius: 'var(--border-radius)'
                        }}
                    />
                    <Area 
                        type="monotone" 
                        dataKey="value" 
                        stroke="#6366f1" 
                        strokeWidth={3}
                        fillOpacity={1} 
                        fill="url(#colorValue)" 
                    />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    );
};

export default TimeSeriesChart;