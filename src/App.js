import React from 'react';
import { ThemeProvider } from './contexts/ThemeContext';
import { DataProvider } from './contexts/DataContext';
import Dashboard from './components/layout/Dashboard';
import './styles/variables.css';
import './styles/globals.css';
import './styles/layout.css';
import './styles/components.css';

const App = () => {
    return (
        <ThemeProvider>
            <DataProvider>
                <Dashboard />
            </DataProvider>
        </ThemeProvider>
    );
};

export default App;