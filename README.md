# Trading Analytics Dashboard

A modern, responsive analytics dashboard for comprehensive trading performance monitoring. Built with industry best practices using React, TypeScript, and Express.js.

## 📸 Demo Screenshots

### Desktop View - Main Dashboard

![Desktop Dashboard](images/image1.png)
_Main dashboard showing comprehensive trading analytics with interactive charts_

### Desktop View - Recent Trades

![Recent Trades](images/image2.png)
_Detailed view of recent trading activity and performance metrics_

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
git clone https://github.com/shubh2020cs157/trading-analytics-dashboard.git
cd trading-analytics-dashboard

# Install dependencies
npm install

# Start development servers
npm run dev
```

### Application URLs

After running `npm run dev`, the application will be available at:

- **Frontend Dashboard**: http://localhost:4002
- **Backend API**: http://localhost:4001
- **API Endpoint**: http://localhost:4001/api/analytics

### Environment Setup

Environment files are auto-created with default values:

- `client/.env.local` - Frontend configuration
- `server/.env` - Backend configuration

## 📁 Project Structure

```
trading-analytics-dashboard/
├── client/                 # React frontend
│   ├── public/            # Static assets
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   │   ├── Dashboard.tsx
│   │   │   ├── MetricCard.tsx
│   │   │   ├── WinRateChart.tsx
│   │   │   ├── PLChart.tsx
│   │   │   ├── RecentTrades.tsx
│   │   │   ├── LoadingSpinner.tsx
│   │   │   └── ErrorBoundary.tsx
│   │   ├── hooks/         # Custom React hooks
│   │   │   └── useAnalytics.ts
│   │   ├── services/      # API services
│   │   │   └── api.ts
│   │   ├── types/         # TypeScript definitions
│   │   │   └── analytics.ts
│   │   ├── App.tsx        # Main application component
│   │   └── index.tsx      # Application entry point
│   ├── .env.local         # Client environment variables
│   └── package.json
├── server/                # Express backend
│   ├── src/
│   │   ├── routes/        # API routes
│   │   │   └── analytics.ts
│   │   ├── utils/         # Utility functions
│   │   │   └── mockData.ts
│   │   ├── types/         # TypeScript definitions
│   │   │   └── analytics.ts
│   │   └── index.ts       # Server entry point
│   ├── .env               # Server environment variables
│   └── package.json
├── .env.example           # Environment template
├── .gitignore            # Git ignore rules
├── .prettierrc           # Prettier configuration
├── .prettierignore       # Prettier ignore rules
├── eslint.config.js      # ESLint configuration
└── package.json          # Root workspace configuration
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

- `GET /api/analytics` - Retrieve trading performance metrics (returns mock data)
- `GET /api/health` - Health check endpoint

### Data Source

This application uses **mock data generation** for demonstration purposes. Each API call generates fresh random trading data, which is why metrics change on page refresh. In a production environment, this would connect to a real database.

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

**Server (.env):**

- `NODE_ENV`: Environment (development/production)
- `PORT`: Server port (default: 4001)
- `CORS_ORIGINS`: Allowed CORS origins
- `API_TIMEOUT`: API request timeout

**Client (.env.local):**

- `REACT_APP_API_URL`: Frontend API URL
- `REACT_APP_ENV`: Development environment
- `PORT`: Frontend port (default: 4002)

## 🔧 Troubleshooting

### Common Issues

**Port Already in Use:**

```bash
# If ports 4001 or 4002 are already in use, you can change them in:
# - server/.env (for backend port)
# - client/.env.local (for frontend port)
```

**Dependencies Issues:**

```bash
# Clean install if you encounter dependency issues
npm run clean
npm install
```

**Environment Variables:**

- Environment files (`.env` and `.env.local`) are created automatically
- If you need to modify them, restart the development servers

**Data Changes on Refresh:**

- This is expected behavior - the app uses mock data generation
- Each refresh generates new random trading data for demonstration

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request
