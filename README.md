# Trading Analytics Dashboard

A modern, responsive analytics dashboard for comprehensive trading performance monitoring. Built with industry best practices using React, TypeScript, and Express.js.

## 🚀 Features

- **Real-time Performance Metrics**: Win rate, profit factor, average return, and more
- **Interactive Charts**: P&L curves, win rate visualization, and trend analysis
- **Professional UI**: Clean, modern design with Tailwind CSS
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- **Type Safety**: Full TypeScript implementation for robust development
- **Modern Architecture**: Monorepo structure with npm workspaces

## 🛠️ Tech Stack

### Frontend
- **React 18** with TypeScript
- **Tailwind CSS** for styling
- **Recharts** for data visualization
- **React Query** for data fetching and caching
- **Lucide React** for icons

### Backend
- **Express.js** with TypeScript
- **CORS** for cross-origin requests
- **Helmet** for security headers
- **Environment-based configuration**

## 📊 Analytics Metrics

- **Win Rate**: Percentage of profitable trades
- **Profit Factor**: Ratio of gross profit to gross loss
- **Average Return**: Mean return per trade
- **Maximum Drawdown**: Largest peak-to-trough decline
- **Sharpe Ratio**: Risk-adjusted return metric
- **Total Trades**: Complete trade count
- **Recent Trades**: Latest trading activity

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm 9+

### Installation
```bash
# Clone the repository
git clone https://github.com/yourusername/trading-analytics-dashboard.git
cd trading-analytics-dashboard

# Install dependencies
npm install

# Start development servers
npm run dev
```

### Environment Setup
Environment files are auto-created with default values:
- `client/.env.local` - Frontend configuration
- `server/.env` - Backend configuration

## 📁 Project Structure

```
trading-analytics-dashboard/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── hooks/         # Custom React hooks
│   │   ├── services/      # API services
│   │   └── types/         # TypeScript definitions
│   └── package.json
├── server/                # Express backend
│   ├── src/
│   │   ├── routes/        # API routes
│   │   ├── utils/         # Utility functions
│   │   └── types/         # TypeScript definitions
│   └── package.json
└── package.json           # Root workspace configuration
```

## 🎯 Available Commands

```bash
# Development
npm run dev              # Start both client and server
npm run client:dev       # Start only frontend
npm run server:dev       # Start only backend

# Building
npm run build            # Build both client and server
npm run start            # Start production servers

# Code Quality
npm run lint             # Run ESLint
npm run type-check       # Run TypeScript checks
npm run clean            # Clean build artifacts
```

## 🌐 API Endpoints

- `GET /api/analytics` - Retrieve trading performance metrics
- `GET /api/health` - Health check endpoint

## 🎨 Design Features

- **Modern UI**: Clean, professional interface
- **Responsive Layout**: Adapts to all screen sizes
- **Interactive Charts**: Hover effects and tooltips
- **Loading States**: Smooth loading animations
- **Error Handling**: Comprehensive error boundaries
- **Accessibility**: WCAG compliant design

## 🔧 Development

### Code Quality
- **ESLint**: Code linting with TypeScript support
- **Prettier**: Code formatting
- **TypeScript**: Full type safety
- **Modern React**: Latest React patterns and hooks

### Architecture
- **Monorepo**: npm workspaces for efficient dependency management
- **Component-based**: Modular, reusable components
- **Type-safe**: End-to-end TypeScript implementation
- **RESTful API**: Clean API design

## 📱 Responsive Design

The dashboard is fully responsive and optimized for:
- **Desktop**: Full feature set with side-by-side layouts
- **Tablet**: Adapted layouts with touch-friendly interactions
- **Mobile**: Stacked layouts with optimized navigation

## 🚀 Deployment

### Production Build
```bash
npm run build
npm run start
```

### Environment Variables
- `NODE_ENV`: Environment (development/production)
- `PORT`: Server port (default: 3001)
- `CORS_ORIGINS`: Allowed CORS origins
- `REACT_APP_API_URL`: Frontend API URL

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built with modern web technologies
- Follows industry best practices
- Designed for scalability and maintainability