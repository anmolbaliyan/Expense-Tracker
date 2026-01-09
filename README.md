# Expense & Income Tracker

A full-stack expense and income tracking web application built with React, TypeScript, Express, and PostgreSQL. Features a bold Neobrutalism design theme with comprehensive transaction management.

## Features

- **Month/Year Selection**: Filter transactions by specific months and years
- **Summary Dashboard**: View total income, expenses, and balance at a glance
- **Category Management**:
  - Pre-configured categories for Income, Expense, and Account types
  - Add custom categories on the fly
  - Toggle categories with checkboxes
- **Transaction Management**:
  - Add, edit, and delete transactions
  - Categorize each transaction
  - Add dates and descriptions
  - View totals for each category type
- **Cashflow Visualization**: Interactive bar chart showing daily income vs expenses
- **Info Buttons**: Hover over (i) buttons throughout the app for helpful tooltips
- **Neobrutalism Theme**: Bold borders, bright colors, and strong shadows for a unique look

## Tech Stack

### Frontend
- React 18 with TypeScript
- Vite for fast development
- Recharts for data visualization
- CSS3 with Neobrutalism design system

### Backend
- Node.js with Express
- TypeScript
- PostgreSQL database
- RESTful API architecture

### DevOps
- Docker for PostgreSQL container
- Docker Compose for easy setup

## Prerequisites

- Node.js (v18 or higher)
- Docker and Docker Compose
- npm or yarn

## Installation & Setup

### 1. Start PostgreSQL Database

```bash
# Start the PostgreSQL container (mapped to port 5437)
docker-compose up -d

# Verify the container is running
docker ps
```

### 2. Set Up Backend

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Run database migrations to create tables and seed default categories
npm run migrate

# Start the development server (runs on port 3001)
npm run dev
```

### 3. Set Up Frontend

```bash
# Open a new terminal and navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start the development server (runs on port 3000)
npm run dev
```

### 4. Access the Application

Open your browser and navigate to:
```
http://localhost:3000
```

## Database Configuration

The PostgreSQL database is configured with the following credentials (defined in `backend/.env`):

- **Host**: localhost
- **Port**: 5437 (mapped from container's 5432)
- **Database**: expense_tracker
- **Username**: expenseuser
- **Password**: expensepass

## Default Categories

The application comes pre-configured with these categories:

### Income
- Capital Deposit
- Crop Sale
- MISC
- FD
- Dividends

### Expense
- Labour Wage
- Land & Crop
- Machinery maintenance
- Utilities
- Misc

### Account
- Cash
- UPI

You can add more categories directly from the UI!

## API Endpoints

### Categories
- `GET /api/categories` - Get all categories (optional `?type=income|expense|account`)
- `POST /api/categories` - Create new category
- `PUT /api/categories/:id` - Update category
- `DELETE /api/categories/:id` - Delete category (soft delete)

### Transactions
- `GET /api/transactions` - Get all transactions (optional `?month=1&year=2024&type=income`)
- `GET /api/transactions/summary` - Get income/expense summary for a month
- `GET /api/transactions/cashflow` - Get daily cashflow data for a month
- `POST /api/transactions` - Create new transaction
- `PUT /api/transactions/:id` - Update transaction
- `DELETE /api/transactions/:id` - Delete transaction

## Project Structure

```
expense-tracker/
├── backend/
│   ├── src/
│   │   ├── database/
│   │   │   ├── config.ts         # Database connection
│   │   │   └── migrate.ts        # Database migrations
│   │   ├── routes/
│   │   │   ├── categories.ts     # Category endpoints
│   │   │   └── transactions.ts   # Transaction endpoints
│   │   └── index.ts              # Express app entry
│   ├── package.json
│   ├── tsconfig.json
│   └── .env
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── CategorySection.tsx
│   │   │   ├── Cashflow.tsx
│   │   │   ├── InfoButton.tsx
│   │   │   ├── MonthYearSelector.tsx
│   │   │   ├── Summary.tsx
│   │   │   └── TransactionTable.tsx
│   │   ├── App.tsx               # Main application
│   │   ├── api.ts                # API client functions
│   │   ├── types.ts              # TypeScript interfaces
│   │   ├── index.css             # Neobrutalism theme
│   │   └── main.tsx              # React entry
│   ├── package.json
│   ├── tsconfig.json
│   ├── vite.config.ts
│   └── index.html
├── docker-compose.yml
└── README.md
```

## Development

### Backend Development
```bash
cd backend
npm run dev    # Runs with nodemon for auto-reload
```

### Frontend Development
```bash
cd frontend
npm run dev    # Runs with Vite hot module replacement
```

### Build for Production

Backend:
```bash
cd backend
npm run build  # Compiles TypeScript to JavaScript
npm start      # Runs compiled code
```

Frontend:
```bash
cd frontend
npm run build  # Creates optimized production build
npm run preview # Preview production build
```

## Stopping the Application

```bash
# Stop the PostgreSQL container
docker-compose down

# To also remove the database volume (WARNING: This deletes all data!)
docker-compose down -v
```

## Troubleshooting

### Database Connection Issues
- Ensure Docker is running and the PostgreSQL container is up
- Check if port 5437 is available (not used by another service)
- Verify credentials in `backend/.env` match `docker-compose.yml`

### Frontend Can't Connect to Backend
- Ensure backend is running on port 3001
- Check Vite proxy configuration in `frontend/vite.config.ts`
- Check browser console for CORS errors

### Database Tables Not Created
- Run migrations: `cd backend && npm run migrate`
- Check PostgreSQL logs: `docker-compose logs postgres`

## Future Enhancements

- Monthly overview with charts and trends
- Export transactions to CSV/Excel
- User authentication and multi-user support
- Recurring transactions
- Budget tracking and alerts
- Mobile responsive design improvements
- Dark mode toggle

## License

MIT License - feel free to use this project for personal or commercial purposes.
