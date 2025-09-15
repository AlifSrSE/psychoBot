# PsychoBot - Credit Scoring System

A comprehensive credit scoring system that evaluates loan applicants using psychometric analysis, financial data, and behavioral patterns. The system provides automated credit scoring with detailed red flag analysis and multi-tier user access.

## 🏗️ Architecture

This is a full-stack monorepo application with:
- **Frontend**: React + TypeScript + Vite + Redux Toolkit + RTK Query
- **Backend**: Node.js + Express + TypeScript + MongoDB + Mongoose

## 📊 Credit Scoring Model

### Calculation Formula
```
Total Score = 0.48 × 5C + 0.3 × DP + 0.2 × CR + 0.02 × PS
```

Where:
- **5C (48%)**: Borrower Attributes Score (Character, Capacity, Capital, Collateral, Conditions)
- **DP (30%)**: Data Points Score (Operational, financial discipline, compliance)
- **CR (20%)**: Credit Ratios Score (Core financial performance ratios)
- **PS (2%)**: Psychometric Score (Behavioral assessment)

### Grading System

| Score Range | Grade | Loan Slab Adjustment | Description |
|-------------|-------|---------------------|-------------|
| ≥65 | A | One Slab Up | Eligible for increased limits/reduced rates |
| 51-64 | B | Same Slab | Eligible under normal terms |
| 35-50 | C | One Slab Down | Eligible with reduced limits/higher rates |
| <35 | R | Rejected | Application rejected |

## 🔴 Red Flag Analysis

### Deep Pattern Analysis Categories:
1. **Repayment Behavior** - Payment trends and delinquency patterns
2. **Bank Transactions** - Seasonal patterns and cash flow analysis
3. **Inventory & Purchase** - Stock turnover and supply chain risks
4. **Sales Trends** - Revenue momentum and volatility analysis
5. **Expense Monitoring** - Cost patterns and financial discipline
6. **Data Integrity** - Information consistency and verification

### Red Flag Types:
- **Hard Red Flags**: Auto-reject (DBR ≥60%, Revenue < Installment, etc.)
- **Soft Red Flags**: Cap grade ≤B with mitigation requirements

## 🚀 Quick Start

### Prerequisites
- Node.js (v18+)
- MongoDB (v5+)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd psychobot
   ```

2. **Install all dependencies**
   ```bash
   npm run install:all
   ```

3. **Set up environment variables**

   **Backend (.env)**
   ```bash
   cp backend/.env.example backend/.env
   # Edit backend/.env with your MongoDB connection and other settings
   ```

   **Frontend (.env)**
   ```bash
   cp frontend/.env.example frontend/.env
   # Edit frontend/.env with your API URL
   ```

4. **Start MongoDB**
   ```bash
   # Make sure MongoDB is running on your system
   mongod
   ```

5. **Start the development servers**
   ```bash
   # Start both frontend and backend concurrently
   npm run dev

   # Or start them separately:
   npm run dev:backend  # Terminal 1
   npm run dev:frontend # Terminal 2
   ```

6. **Access the application**
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:5000
   - API Documentation: http://localhost:5000/api/health

## 📁 Project Structure

```
psychobot/
├── backend/                    # Backend API server
│   ├── src/
│   │   ├── config/            # Database and configuration
│   │   ├── controllers/       # Route controllers
│   │   ├── middleware/        # Custom middleware
│   │   ├── models/           # MongoDB models
│   │   ├── routes/           # API routes
│   │   ├── utils/            # Utility functions
│   │   ├── validations/      # Input validation
│   │   └── server.ts         # Main server file
│   ├── package.json
│   ├── tsconfig.json
│   └── .env.example
├── frontend/                  # React frontend
│   ├── src/
│   │   ├── components/       # React components
│   │   ├── store/           # Redux store and API
│   │   ├── types/           # TypeScript types
│   │   └── ...
│   ├── package.json
│   ├── vite.config.ts
│   └── .env.example
├── package.json              # Root package.json for monorepo
└── README.md
```

## 🔧 API Endpoints

### Credit Scoring
- `POST /api/credit-scores/calculate` - Calculate credit score
- `POST /api/credit-scores/validate` - Validate calculation (dry run)
- `GET /api/credit-scores/:applicationId` - Get credit score by application ID
- `GET /api/credit-scores/borrower/:borrowerId` - Get borrower's credit scores
- `PUT /api/credit-scores/:applicationId` - Update credit score (overrides)
- `GET /api/credit-scores/stats/overview` - Get credit score statistics

### Health Check
- `GET /api/health` - Server health check

## 🎯 Key Features

### Multi-Tier User Access
- **Admin**: Full access to all features, red flag management, overrides
- **Verification Officer**: Can challenge red flags, view detailed analysis
- **Partner**: Access to credit scores and recommendations
- **Borrower**: User-friendly view with improvement suggestions

### Advanced Red Flag Detection
- **24 Automated Red Flag Codes** covering 6 analysis categories
- **Pattern Recognition** for behavioral and financial trends
- **Challenge System** with approval workflow
- **Override Capabilities** with audit trails

### Credit Scoring Engine
- **Configurable Weights** for different scoring components
- **Dynamic Thresholds** for grade determination
- **Component Breakdown** showing contribution of each factor
- **Historical Tracking** with version control

## 🛠️ Development

### Available Scripts

```bash
# Root level
npm run dev              # Start both frontend and backend
npm run build           # Build both applications
npm run install:all     # Install dependencies for all workspaces

# Backend
npm run dev:backend     # Start backend in development mode
npm run build:backend   # Build backend for production
npm run start:backend   # Start backend in production mode

# Frontend
npm run dev:frontend    # Start frontend development server
npm run build:frontend  # Build frontend for production
npm run preview:frontend # Preview production build
```

### Environment Variables

#### Backend
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/psychobot
JWT_SECRET=your-secret-key
FRONTEND_URL=http://localhost:5173
```

#### Frontend
```env
VITE_API_URL=http://localhost:5000/api
VITE_APP_NAME=PsychoBot
```

## 🧪 Testing

```bash
# Backend tests
cd backend && npm test

# Frontend tests (if implemented)
cd frontend && npm test
```

## 📚 Documentation

### Credit Scoring Model
- **Data Points (DP)**: Operational efficiency, compliance, financial discipline
- **Credit Ratios (CR)**: Profitability, leverage, liquidity, DBR ratios
- **Borrower Attributes (5C)**: Character, Capacity, Capital, Collateral, Conditions
- **Psychometric Score (PS)**: Behavioral assessment and risk tolerance

### Red Flag Categories
1. **Repayment Behavior**: LATE_REPAY_TREND, SKIPPED_INSTALMENT, PARTIAL_PAYMENTS
2. **Bank Transactions**: SEASONAL_SPIKES, INCONSISTENT_DEPOSITS, CASH_HEAVY_FLOW
3. **Inventory & Purchase**: HIGH_PURCHASE_LOW_STOCK, INVENTORY_BUILDUP, STOCK_SALES_GAP
4. **Sales Trends**: DECLINING_SALES_3M, VOLATILE_SALES, UNREPORTED_SALES
5. **Expense Monitoring**: EXPENSE_SPIKE_UNEXPLAINED, HIGH_PERSONAL_EXPENSE, SALARY_BURDEN_HIGH
6. **Data Integrity**: MISSING_DATA_FIELDS, INCONSISTENT_REPORTING, DOC_MISMATCH

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 📞 Support

For support and questions:
- Create an issue in the repository
- Contact the development team
- Check the documentation for common solutions

---

**Built with ❤️ for better lending decisions**