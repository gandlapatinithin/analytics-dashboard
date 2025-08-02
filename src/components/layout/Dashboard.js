import React, { useContext, useState } from 'react';
import { Menu, DollarSign, BarChart3, TrendingUp, Database, Download } from 'lucide-react';
import { ThemeContext } from '../../contexts/ThemeContext';
import { DataContext } from '../../contexts/DataContext';
import LoadingSpinner from '../common/LoadingSpinner';
import ThemeToggle from '../common/ThemeToggle';
import StatsCard from '../common/StatsCard';
import FilterPanel from '../filters/FilterPanel';
import TimeSeriesChart from '../charts/TimeSeriesChart';
import CategoryDistribution from '../charts/CategoryDistribution';
import DataTable from '../table/DataTable';

const Dashboard = () => {
    const { loading, stats, exportData } = useContext(DataContext);
    const [sidebarOpen, setSidebarOpen] = useState(false);

    if (loading) {
        return <LoadingSpinner />;
    }

    return (
        <>
            {/* Mobile menu button */}
            <button
                className="mobile-menu-btn btn-icon"
                onClick={() => setSidebarOpen(!sidebarOpen)}
            >
                <Menu size={20} />
            </button>

            {/* Mobile overlay */}
            <div 
                className={`mobile-overlay ${sidebarOpen ? 'active' : ''}`}
                onClick={() => setSidebarOpen(false)}
            />

            <div className="dashboard-container">
                {/* Sidebar */}
                <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
                    <FilterPanel />
                    
                    {/* Stats Cards */}
                    <div>
                        <StatsCard 
                            title="Total Revenue" 
                            value={stats.total} 
                            change={stats.change}
                            icon={<DollarSign size={24} />}
                            gradient="linear-gradient(135deg, #6366f1, #8b5cf6)"
                        />
                        
                        <StatsCard 
                            title="Average Value" 
                            value={stats.average} 
                            icon={<BarChart3 size={24} />}
                            gradient="linear-gradient(135deg, #10b981, #059669)"
                        />
                        
                        <StatsCard 
                            title="Peak Value" 
                            value={stats.maxValue} 
                            icon={<TrendingUp size={24} />}
                            gradient="linear-gradient(135deg, #f59e0b, #d97706)"
                        />
                        
                        <StatsCard 
                            title="Data Points" 
                            value={stats.count}
                            icon={<Database size={24} />}
                            gradient="linear-gradient(135deg, #ef4444, #dc2626)"
                        />
                    </div>
                </aside>

                {/* Main Content */}
                <main className="main-content">
                    {/* Header */}
                    <header className="header">
                        <h1>Analytics Dashboard</h1>
                        <p>Real-time insights & data visualization</p>
                        
                        <div className="header-actions">
                            <button 
                                className="btn btn-primary"
                                onClick={() => exportData('csv')}
                            >
                                <Download size={20} />
                                Export CSV
                            </button>
                            <ThemeToggle />
                        </div>
                    </header>

                    {/* Content */}
                    <div className="content-grid">
                        {/* Time Series Chart */}
                        <div className="chart-container">
                            <div className="card">
                                <div className="card-header">
                                    <div>
                                        <h2 className="card-title">Time Series Analysis</h2>
                                        <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
                                            Interactive data trends over time
                                        </p>
                                    </div>
                                </div>
                                <div className="card-content">
                                    <TimeSeriesChart />
                                </div>
                            </div>
                        </div>
                        
                        {/* Charts Grid */}
                        <div className="charts-grid">
                            {/* Category Distribution */}
                            <div className="card">
                                <div className="card-header">
                                    <div>
                                        <h2 className="card-title">Category Distribution</h2>
                                        <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
                                            Revenue by category
                                        </p>
                                    </div>
                                </div>
                                <div className="card-content">
                                    <CategoryDistribution />
                                </div>
                            </div>
                            
                            {/* Data Table */}
                            <div className="card">
                                <div className="card-header">
                                    <div>
                                        <h2 className="card-title">Detailed Data</h2>
                                        <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
                                            Interactive data table with real-time search
                                        </p>
                                    </div>
                                </div>
                                <div className="card-content">
                                    <DataTable />
                                </div>
                            </div>
                        </div>
                    </div>
                </main>
            </div>
        </>
    );
};

export default Dashboard;