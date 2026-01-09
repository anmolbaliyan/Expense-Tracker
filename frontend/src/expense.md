# Expense Tracker Frontend Documentation

This document provides a detailed explanation of the frontend architecture and key files for the Expense Tracker application.

## Table of Contents

1.  [Project Overview](#project-overview)
2.  [File Breakdown](#file-breakdown)
    -   [`package.json`](#packagejson)
    -   `src/App.tsx`

---

## Project Overview

The frontend is a single-page application (SPA) built with **React** and **TypeScript**. It uses **Vite** as its build tool and development server, which provides a fast and modern development experience.

The application's purpose is to provide a user interface for tracking income, expenses, and account transactions. It features data visualization for cash flow, categorized transaction lists, and monthly summaries.

---

## File Breakdown

### `package.json`

This file is the manifest for the Node.js project, defining its properties, scripts, and dependencies.

#### Key Properties

-   **`"type": "module"`**: Configures the project to use modern ES Modules for JavaScript files, allowing the use of `import` and `export` syntax.

#### Scripts

-   **`dev`**: Runs `vite` to start the local development server with Hot Module Replacement (HMR).
-   **`build`**: Runs `tsc && vite build`. This command first checks the entire project for TypeScript errors and then bundles the application into optimized static files for production deployment.
-   **`preview`**: Runs `vite preview` to serve the production build locally, allowing for a final check before deployment.

#### Dependencies (Libraries included in the final build)

-   **`react` & `react-dom`**: Core libraries for building the user interface with components.
-   **`recharts`**: A charting library used to render the cash flow graph.
-   **`date-fns`**: A lightweight and powerful library for date manipulation, used for the month/year selector.

#### DevDependencies (Tools for development only)

-   **`vite`**: The build tool and development server.
-   **`typescript`**: The language used, providing static typing to prevent common errors.
-   **`@vitejs/plugin-react`**: A Vite plugin that enables React-specific features like Fast Refresh.
-   **`@types/*`**: Type definition packages that provide TypeScript with information about the shape of JavaScript libraries.

---

### `src/App.tsx`

This is the root component of the application. It serves as the central controller, managing state, handling data fetching, and composing the overall user interface from smaller, specialized components.

#### Responsibilities

1.  **State Management**:
    -   Uses the `useState` hook to manage all critical pieces of application state:
        -   The currently selected month and year for data filtering.
        -   Lists of `categories` and `transactions` fetched from the API.
        -   `summary` data (total income, expense, balance).
        -   `cashflowData` for the Recharts graph.
        -   Arrays to track which categories are selected in the UI for filtering.
        -   A `loading` flag to enhance user experience during the initial data load.

2.  **Data Fetching (Side Effects)**:
    -   Uses the `useEffect` hook to interact with the backend API.
    -   On the initial render, it fetches the list of all `categories`.
    -   It automatically re-fetches all transactional data (`transactions`, `summary`, `cashflow`) whenever the user changes the selected month/year. This ensures the data displayed is always relevant to the user's selection.

3.  **API Interaction Logic**:
    -   Contains all functions for communicating with the backend. These functions are organized around resources (categories, transactions).
    -   **Read**: `fetchCategories`, `fetchTransactions`, `fetchSummary`, `fetchCashflow`.
    -   **Write**: `handleAddCategory`, `handleAddTransaction`, `handleUpdateTransaction`, `handleDeleteTransaction`.
    -   After every successful write operation (add, update, delete), the component re-runs the fetch functions to ensure the UI is synchronized with the database state without requiring a page refresh.

4.  **Component Composition**:
    -   The `render` method lays out the entire application structure.
    -   It passes down state and handler functions as **props** to child components. For example, it gives the `transactions` array to the `TransactionTable` component to display and the `handleAddTransaction` function so the table can trigger the creation of a new transaction.
    -   The main UI is composed of the following child components:
        -   `MonthYearSelector`: Allows the user to change the month and year.
        -   `Summary`: Displays total income, expense, and balance.
        -   `CategorySection`: Lists categories by type (income, expense, account).
        -   `Cashflow`: Renders the cash flow chart.
        -   `TransactionTable`: Displays a table of transactions.

5.  **UI Logic**:
    -   Implements a `toggleCategory` function to handle category selection in the UI. This is a reusable function that works for all three category types, reducing code duplication.
    -   Displays a "Loading..." message to the user, preventing them from seeing an empty or incomplete screen during the initial fetch.