import React, { useContext, useState } from 'react';
import { Filter, Search, ChevronUp } from 'lucide-react';
import { DataContext } from '../../contexts/DataContext';

const FilterPanel = () => {
    const { filters, setFilters, categories } = useContext(DataContext);
    const [collapsed, setCollapsed] = useState(false);

    return (
        <div className="filter-panel">
            <div className="filter-header">
                <h3 className="filter-title">
                    <Filter size={20} />
                    Filters
                </h3>
                <button 
                    className="btn-icon"
                    onClick={() => setCollapsed(!collapsed)}
                >
                    <ChevronUp size={16} style={{ transform: collapsed ? 'rotate(180deg)' : 'none' }} />
                </button>
            </div>
            
            <div className={`collapsible ${collapsed ? 'collapsed' : 'expanded'}`}>
                <div className="filter-group">
                    <label className="filter-label">Search</label>
                    <div className="search-input-container">
                        <Search className="search-icon" size={16} />
                        <input
                            type="text"
                            placeholder="Search data..."
                            className="filter-input search-input"
                            value={filters.search}
                            onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                        />
                    </div>
                </div>

                <div className="filter-group">
                    <label className="filter-label">Category</label>
                    <select
                        className="filter-select"
                        value={filters.category}
                        onChange={(e) => setFilters({ ...filters, category: e.target.value })}
                    >
                        <option value="all">All Categories</option>
                        {categories.map(cat => (
                            <option key={cat} value={cat}>{cat}</option>
                        ))}
                    </select>
                </div>

                <div className="filter-group">
                    <label className="filter-label">Date Range</label>
                    <select
                        className="filter-select"
                        value={filters.dateRange}
                        onChange={(e) => setFilters({ ...filters, dateRange: e.target.value })}
                    >
                        <option value="all">All Time</option>
                        <option value="1h">Last Hour</option>
                        <option value="24h">Last 24 Hours</option>
                        <option value="7d">Last 7 Days</option>
                        <option value="30d">Last 30 Days</option>
                    </select>
                </div>
            </div>
        </div>
    );
};

export default FilterPanel;