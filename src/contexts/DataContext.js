import React, { createContext, useState, useEffect, useCallback, useMemo } from 'react';
import { generateDataPoint, generateInitialData, categories, exportToCSV } from '../utils/dataGenerator';

export const DataContext = createContext();

export const DataProvider = ({ children }) => {
    const [data, setData] = useState([]);
    const [filteredData, setFilteredData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filters, setFilters] = useState({
        search: '',
        category: 'all',
        dateRange: 'all'
    });

    // Initialize data
    useEffect(() => {
        setTimeout(() => {
            const initialData = generateInitialData();
            setData(initialData);
            setLoading(false);
        }, 1000);
    }, []);

    // Real-time data updates
    useEffect(() => {
        const interval = setInterval(() => {
            setData(prevData => {
                const newPoint = generateDataPoint();
                const updatedData = [...prevData, newPoint];
                return updatedData.slice(-200); // Keep only last 200 points
            });
        }, 3000); // Update every 3 seconds

        return () => clearInterval(interval);
    }, []);

    // Filter data based on filters
    useEffect(() => {
        let filtered = [...data];

        // Search filter
        if (filters.search) {
            const searchTerm = filters.search.toLowerCase();
            filtered = filtered.filter(item => 
                item.category.toLowerCase().includes(searchTerm) ||
                new Date(item.date).toLocaleDateString().includes(searchTerm) ||
                item.value.toString().includes(searchTerm)
            );
        }

        // Category filter
        if (filters.category !== 'all') {
            filtered = filtered.filter(item => item.category === filters.category);
        }

        // Date range filter
        if (filters.dateRange !== 'all') {
            const now = new Date();
            let cutoffDate;
            
            switch (filters.dateRange) {
                case '1h':
                    cutoffDate = new Date(now.getTime() - 60 * 60 * 1000);
                    break;
                case '24h':
                    cutoffDate = new Date(now.getTime() - 24 * 60 * 60 * 1000);
                    break;
                case '7d':
                    cutoffDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
                    break;
                case '30d':
                    cutoffDate = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
                    break;
            }
            
            if (cutoffDate) {
                filtered = filtered.filter(item => new Date(item.date) >= cutoffDate);
            }
        }

        setFilteredData(filtered);
    }, [data, filters]);

    // Calculate stats
    const stats = useMemo(() => {
        if (filteredData.length === 0) {
            return { total: 0, average: 0, maxValue: 0, minValue: 0, change: 0, count: 0 };
        }

        const total = filteredData.reduce((sum, item) => sum + item.value, 0);
        const average = Math.round(total / filteredData.length);
        const maxValue = Math.max(...filteredData.map(item => item.value));
        const minValue = Math.min(...filteredData.map(item => item.value));
        
        // Calculate change (last 10 vs previous 10)
        const recent = filteredData.slice(-10);
        const previous = filteredData.slice(-20, -10);
        const recentAvg = recent.reduce((sum, item) => sum + item.value, 0) / recent.length;
        const previousAvg = previous.length > 0 ? previous.reduce((sum, item) => sum + item.value, 0) / previous.length : recentAvg;
        const change = previousAvg > 0 ? ((recentAvg - previousAvg) / previousAvg) * 100 : 0;

        return {
            total,
            average,
            maxValue,
            minValue,
            change: Math.round(change * 10) / 10,
            count: filteredData.length
        };
    }, [filteredData]);

    // Export data
    const exportData = useCallback((format) => {
        if (format === 'csv') {
            exportToCSV(filteredData);
        }
    }, [filteredData]);

    return (
        <DataContext.Provider value={{
            data: filteredData,
            rawData: data,
            loading,
            stats,
            filters,
            setFilters,
            exportData,
            categories
        }}>
            {children}
        </DataContext.Provider>
    );
};