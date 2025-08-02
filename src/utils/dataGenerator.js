// Data generation utilities
export const categories = ['Technology', 'Healthcare', 'Finance', 'Education', 'Retail'];

export const generateDataPoint = () => {
    const now = new Date();
    return {
        id: Date.now() + Math.random(),
        date: now.toISOString(),
        value: Math.floor(Math.random() * 2000) + 500,
        category: categories[Math.floor(Math.random() * categories.length)],
        timestamp: now.getTime()
    };
};

export const generateInitialData = (count = 100) => {
    const data = [];
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - 30);

    for (let i = 0; i < count; i++) {
        const date = new Date(startDate);
        date.setHours(date.getHours() + i * 3);
        data.push({
            id: i,
            date: date.toISOString(),
            value: Math.floor(Math.random() * 2000) + 500,
            category: categories[Math.floor(Math.random() * categories.length)],
            timestamp: date.getTime()
        });
    }

    return data;
};

export const formatValue = (val) => {
    if (typeof val === 'number' && val >= 1000) {
        return `$${(val / 1000).toFixed(1)}K`;
    }
    return typeof val === 'number' ? `$${val.toLocaleString()}` : val;
};

export const exportToCSV = (data, filename = 'analytics_data') => {
    const headers = ['Date', 'Value', 'Category'];
    const csvContent = [
        headers.join(','),
        ...data.map(row => [
            new Date(row.date).toLocaleDateString(),
            row.value,
            row.category
        ].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `${filename}_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
};