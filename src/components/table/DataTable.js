import React, { useContext, useState, useMemo } from 'react';
import { Search } from 'lucide-react';
import { DataContext } from '../../contexts/DataContext';

const DataTable = () => {
    const { data, categories } = useContext(DataContext);
    const [tableSearch, setTableSearch] = useState('');
    const [tableCategory, setTableCategory] = useState('all');
    const [sortBy, setSortBy] = useState('date');
    const [sortOrder, setSortOrder] = useState('desc');

    // Filter and sort table data
    const tableData = useMemo(() => {
        let filtered = [...data];

        // Apply table-specific search
        if (tableSearch) {
            const searchTerm = tableSearch.toLowerCase();
            filtered = filtered.filter(item => 
                item.category.toLowerCase().includes(searchTerm) ||
                new Date(item.date).toLocaleDateString().includes(searchTerm) ||
                item.value.toString().includes(searchTerm)
            );
        }

        // Apply table-specific category filter
        if (tableCategory !== 'all') {
            filtered = filtered.filter(item => item.category === tableCategory);
        }

        // Sort data
        filtered.sort((a, b) => {
            let aVal, bVal;
            
            switch (sortBy) {
                case 'date':
                    aVal = new Date(a.date).getTime();
                    bVal = new Date(b.date).getTime();
                    break;
                case 'value':
                    aVal = a.value;
                    bVal = b.value;
                    break;
                case 'category':
                    aVal = a.category.toLowerCase();
                    bVal = b.category.toLowerCase();
                    break;
                default:
                    aVal = a[sortBy];
                    bVal = b[sortBy];
            }

            if (sortOrder === 'asc') {
                return aVal > bVal ? 1 : -1;
            } else {
                return aVal < bVal ? 1 : -1;
            }
        });

        return filtered.slice(0, 50); // Show only first 50 rows for performance
    }, [data, tableSearch, tableCategory, sortBy, sortOrder]);

    const handleSort = (column) => {
        if (sortBy === column) {
            setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
        } else {
            setSortBy(column);
            setSortOrder('desc');
        }
    };

    return (
        <div>
            <div className="table-controls">
                <div className="realtime-indicator">
                    <div className="pulse-dot"></div>
                    Real-time Data ({tableData.length} records)
                </div>
                
                <div className="table-search">
                    <div className="search-input-container">
                        <Search className="search-icon" size={16} />
                        <input
                            type="text"
                            placeholder="Search table data..."
                            className="filter-input search-input"
                            value={tableSearch}
                            onChange={(e) => setTableSearch(e.target.value)}
                        />
                    </div>
                </div>

                <div className="table-filter">
                    <select
                        className="filter-select"
                        value={tableCategory}
                        onChange={(e) => setTableCategory(e.target.value)}
                    >
                        <option value="all">All Categories</option>
                        {categories.map(cat => (
                            <option key={cat} value={cat}>{cat}</option>
                        ))}
                    </select>
                </div>
            </div>

            <div className="table-container">
                <table className="data-table">
                    <thead>
                        <tr>
                            <th 
                                onClick={() => handleSort('date')}
                                style={{ cursor: 'pointer' }}
                            >
                                Date {sortBy === 'date' && (sortOrder === 'asc' ? '↑' : '↓')}
                            </th>
                            <th 
                                onClick={() => handleSort('value')}
                                style={{ cursor: 'pointer' }}
                            >
                                Value {sortBy === 'value' && (sortOrder === 'asc' ? '↑' : '↓')}
                            </th>
                            <th 
                                onClick={() => handleSort('category')}
                                style={{ cursor: 'pointer' }}
                            >
                                Category {sortBy === 'category' && (sortOrder === 'asc' ? '↑' : '↓')}
                            </th>
                            <th>Time</th>
                        </tr>
                    </thead>
                    <tbody>
                        {tableData.map((row) => (
                            <tr key={row.id}>
                                <td>{new Date(row.date).toLocaleDateString()}</td>
                                <td style={{ fontWeight: '600' }}>${row.value.toLocaleString()}</td>
                                <td>
                                    <span className="category-badge">
                                        {row.category}
                                    </span>
                                </td>
                                <td style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                                    {new Date(row.date).toLocaleTimeString()}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default DataTable;