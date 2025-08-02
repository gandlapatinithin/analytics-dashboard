# 📊 Analytics Dashboard

A modern, real-time analytics dashboard built with React, featuring interactive charts, live data updates, and comprehensive filtering capabilities.

![Dashboard Preview](https://img.shields.io/badge/React-18.2.0-blue) ![Recharts](https://img.shields.io/badge/Recharts-2.8.0-green) ![License](https://img.shields.io/badge/License-MIT-yellow)

## 🌟 Features

### ⚡ Real-time Data Processing
- **Live Updates**: Data refreshes every 3 seconds with smooth animations
- **Real-time Statistics**: Automatically calculated metrics with trend indicators
- **Performance Optimized**: Maintains only last 200 data points for optimal performance

### 📈 Interactive Visualizations
- **Time Series Chart**: Beautiful area chart with gradient fills showing data trends
- **Category Distribution**: Interactive pie chart with percentage breakdown
- **Responsive Charts**: All charts adapt to screen size and theme changes

### 🔍 Advanced Filtering System
- **Global Filters**: Sidebar filters affect all dashboard components
- **Search Functionality**: Real-time search across all data fields
- **Category Filtering**: Filter by Technology, Healthcare, Finance, Education, Retail
- **Date Range Filters**: 1 hour, 24 hours, 7 days, 30 days, or all time
- **Table-specific Controls**: Independent search and filter for data table

### 🎨 Modern UI/UX
- **Dark/Light Theme**: Seamless theme switching with CSS custom properties
- **Responsive Design**: Mobile-first approach with collapsible sidebar
- **Smooth Animations**: CSS transitions and hover effects
- **Glass Morphism**: Modern design elements with backdrop filters

### 📊 Data Management
- **CSV Export**: Download filtered data with timestamp
- **Sortable Tables**: Click headers to sort by date, value, or category
- **Data Pagination**: Shows most recent 50 records for performance
- **Statistics Cards**: Live metrics with trend indicators

### 🏗️ Architecture
- **Modular Structure**: Clean separation of concerns
- **Context API**: Efficient state management
- **Custom Hooks**: Reusable logic patterns
- **Performance Optimized**: Memoized calculations and renders

## 🚀 Quick Start

### Prerequisites
- Node.js 14+ 
- npm or yarn

### Installation

1. **Clone or create the project**
   ```bash
   npx create-react-app analytics-dashboard
   cd analytics-dashboard
   ```

2. **Install dependencies**
   ```bash
   npm install recharts lucide-react
   ```

3. **Copy the provided code structure** following the exact file organization shown below

4. **Start development server**
   ```bash
   npm start
   ```

5. **Open your browser** to `http://localhost:3000`

## 📁 Project Structure

```
analytics-dashboard/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── common/           # Reusable components
│   │   │   ├── LoadingSpinner.js
│   │   │   ├── ThemeToggle.js
│   │   │   └── StatsCard.js
│   │   ├── charts/           # Data visualization
│   │   │   ├── TimeSeriesChart.js
│   │   │   └── CategoryDistribution.js
│   │   ├── filters/          # Filter controls
│   │   │   └── FilterPanel.js
│   │   ├── table/            # Data table
│   │   │   └── DataTable.js
│   │   └── layout/           # Layout components
│   │       └── Dashboard.js
│   ├── contexts/             # Global state management
│   │   ├── ThemeContext.js
│   │   └── DataContext.js
│   ├── styles/               # CSS modules
│   │   ├── globals.css
│   │   ├── components.css
│   │   ├── layout.css
│   │   └── variables.css
│   ├── utils/                # Helper functions
│   │   └── dataGenerator.js
│   ├── App.js               # Main app component
│   └── index.js             # Entry point
└── package.json
```

## 🛠️ Technologies Used

- **React 18.2.0** - Modern React with hooks and context
- **Recharts 2.8.0** - Powerful charting library
- **Lucide React** - Beautiful icon set
- **CSS Custom Properties** - Dynamic theming
- **Context API** - State management
- **ES6+ JavaScript** - Modern JavaScript features

## 🎯 Key Components

### DataContext
Global state management for:
- Real-time data updates
- Filter state management
- Statistics calculations
- Data export functionality

### ThemeContext
Theme management system:
- Dark/light mode toggle
- CSS custom property updates
- Persistent theme state

### Charts
- **TimeSeriesChart**: Real-time area chart with gradients
- **CategoryDistribution**: Interactive pie chart with tooltips

### Filtering System
- Global filters in sidebar
- Independent table filters
- Real-time search
- Date range selection

## 📱 Responsive Design

- **Desktop**: Full sidebar with all features visible
- **Tablet**: Collapsible sidebar with touch optimization
- **Mobile**: Overlay sidebar with mobile-optimized controls

## ⚡ Performance Features

- **Memoized Calculations**: Uses React.useMemo for expensive operations
- **Efficient Rendering**: Prevents unnecessary re-renders
- **Data Limiting**: Keeps only relevant data in memory
- **Optimized Charts**: Recharts with performance settings

## 🎨 Customization

### Theme Variables
Modify `src/styles/variables.css` to customize colors:
```css
:root {
    --primary-color: #6366f1;
    --secondary-color: #8b5cf6;
    /* ... other variables */
}
```

### Data Categories
Update categories in `src/utils/dataGenerator.js`:
```javascript
export const categories = ['Technology', 'Healthcare', 'Finance', 'Education', 'Retail'];
```

### Update Intervals
Change real-time update frequency in `src/contexts/DataContext.js`:
```javascript
setInterval(() => {
    // Update logic
}, 3000); // 3 seconds
```

## 📊 Data Format

The dashboard expects data in this format:
```javascript
{
    id: unique_identifier,
    date: ISO_string,
    value: number,
    category: string,
    timestamp: number
}
```

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Netlify/Vercel
1. Connect your repository
2. Set build command: `npm run build`
3. Set publish directory: `build`

## 🔧 Environment Variables

Create `.env` file for customization:
```env
REACT_APP_UPDATE_INTERVAL=3000
REACT_APP_MAX_DATA_POINTS=200
```

## 🐛 Troubleshooting

### Common Issues

1. **Charts not rendering**
   - Ensure Recharts is properly installed
   - Check console for errors

2. **Theme not switching**
   - Verify CSS custom properties are supported
   - Check ThemeContext implementation

3. **Performance issues**
   - Reduce update interval
   - Limit data points shown

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit changes: `git commit -am 'Add feature'`
4. Push to branch: `git push origin feature-name`
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Recharts](https://recharts.org/) for excellent charting capabilities
- [Lucide React](https://lucide.dev/) for beautiful icons
- React team for the amazing framework

## 📞 Support

For questions or issues:
- Create an issue on GitHub
- Check the troubleshooting section
- Review the code documentation

---

**Built with ❤️ and React**