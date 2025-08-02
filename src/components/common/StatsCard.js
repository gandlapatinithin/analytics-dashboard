import React from 'react';
import { formatValue } from '../../utils/dataGenerator';

const StatsCard = ({ title, value, change, icon, gradient }) => {
    return (
        <div className="stats-card">
            <div className="stats-card-header">
                <div>
                    <div className="stats-card-label">{title}</div>
                    <div className="stats-card-value">{formatValue(value)}</div>
                    {change !== undefined && (
                        <div className="stats-card-change">
                            {change >= 0 ? '↗' : '↘'} {Math.abs(change).toFixed(1)}%
                        </div>
                    )}
                </div>
                <div className="stats-card-icon" style={{ background: gradient }}>
                    {icon}
                </div>
            </div>
        </div>
    );
};

export default StatsCard;