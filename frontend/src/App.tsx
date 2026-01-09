import React, { useState, useEffect } from 'react';
import MonthYearSelector from './components/MonthYearSelector';
import Summary from './components/Summary';
import CategorySection from './components/CategorySection';
import TransactionTable from './components/TransactionTable';
import Cashflow from './components/Cashflow';
import { Category, Transaction, Summary as SummaryType, CashflowData } from './types';
import { categoriesAPI, transactionsAPI } from './api';

function App() {
  const currentDate = new Date();
  const [selectedMonth, setSelectedMonth] = useState(currentDate.getMonth() + 1);
  const [selectedYear, setSelectedYear] = useState(currentDate.getFullYear());

  const [categories, setCategories] = useState<Category[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [summary, setSummary] = useState<SummaryType>({ income: 0, expense: 0, balance: 0 });
  const [cashflowData, setCashflowData] = useState<CashflowData[]>([]);

  const [selectedIncomeCategories, setSelectedIncomeCategories] = useState<number[]>([]);
  const [selectedExpenseCategories, setSelectedExpenseCategories] = useState<number[]>([]);
  const [selectedAccountCategories, setSelectedAccountCategories] = useState<number[]>([]);

  const [loading, setLoading] = useState(true);

  // Fetch categories on mount
  useEffect(() => {
    fetchCategories();
  }, []);

  // Fetch transactions and summary when month/year changes
  useEffect(() => {
    if (categories.length > 0) {
      fetchTransactions();
      fetchSummary();
      fetchCashflow();
    }
  }, [selectedMonth, selectedYear, categories]);

  const fetchCategories = async () => {
    try {
      const data = await categoriesAPI.getAll();
      setCategories(data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching categories:', error);
      setLoading(false);
    }
  };

  const fetchTransactions = async () => {
    try {
      const data = await transactionsAPI.getAll(selectedMonth, selectedYear);
      setTransactions(data);
    } catch (error) {
      console.error('Error fetching transactions:', error);
    }
  };

  const fetchSummary = async () => {
    try {
      const data = await transactionsAPI.getSummary(selectedMonth, selectedYear);
      setSummary(data);
    } catch (error) {
      console.error('Error fetching summary:', error);
    }
  };

  const fetchCashflow = async () => {
    try {
      const data = await transactionsAPI.getCashflow(selectedMonth, selectedYear);
      setCashflowData(data);
    } catch (error) {
      console.error('Error fetching cashflow:', error);
    }
  };

  const handleAddCategory = async (name: string, type: string) => {
    try {
      await categoriesAPI.create(name, type);
      fetchCategories();
    } catch (error) {
      console.error('Error adding category:', error);
      alert('Failed to add category');
    }
  };

  const handleAddTransaction = async (transaction: Partial<Transaction>) => {
    try {
      await transactionsAPI.create(transaction);
      fetchTransactions();
      fetchSummary();
      fetchCashflow();
    } catch (error) {
      console.error('Error adding transaction:', error);
      alert('Failed to add transaction');
    }
  };

  const handleUpdateTransaction = async (id: number, transaction: Partial<Transaction>) => {
    try {
      await transactionsAPI.update(id, transaction);
      fetchTransactions();
      fetchSummary();
      fetchCashflow();
    } catch (error) {
      console.error('Error updating transaction:', error);
      alert('Failed to update transaction');
    }
  };

  const handleDeleteTransaction = async (id: number) => {
    try {
      await transactionsAPI.delete(id);
      fetchTransactions();
      fetchSummary();
      fetchCashflow();
    } catch (error) {
      console.error('Error deleting transaction:', error);
      alert('Failed to delete transaction');
    }
  };

  const toggleCategory = (id: number, type: 'income' | 'expense' | 'account') => {
    const setters = {
      income: setSelectedIncomeCategories,
      expense: setSelectedExpenseCategories,
      account: setSelectedAccountCategories,
    };

    const getters = {
      income: selectedIncomeCategories,
      expense: selectedExpenseCategories,
      account: selectedAccountCategories,
    };

    const selected = getters[type];
    const setter = setters[type];

    if (selected.includes(id)) {
      setter(selected.filter((catId) => catId !== id));
    } else {
      setter([...selected, id]);
    }
  };

  if (loading) {
    return (
      <div className="app-container">
        <div className="header">
          <h1>Loading...</h1>
        </div>
      </div>
    );
  }

  return (
    <div className="app-container">
      <div className="header">
        <h1>Expense Tracker</h1>
      </div>

      {/* Top Row: Month Selector and Summary */}
      <div className="grid grid-2">
        <MonthYearSelector
          selectedMonth={selectedMonth}
          selectedYear={selectedYear}
          onMonthChange={setSelectedMonth}
          onYearChange={setSelectedYear}
        />
        <Summary summary={summary} />
      </div>

      {/* Category Sections */}
      <div className="grid grid-3">
        <CategorySection
          title="Income"
          type="income"
          categories={categories}
          selectedCategories={selectedIncomeCategories}
          onToggleCategory={(id) => toggleCategory(id, 'income')}
          onAddCategory={handleAddCategory}
          backgroundColor="income"
        />
        <CategorySection
          title="Expense"
          type="expense"
          categories={categories}
          selectedCategories={selectedExpenseCategories}
          onToggleCategory={(id) => toggleCategory(id, 'expense')}
          onAddCategory={handleAddCategory}
          backgroundColor="expense"
        />
        <CategorySection
          title="Account"
          type="account"
          categories={categories}
          selectedCategories={selectedAccountCategories}
          onToggleCategory={(id) => toggleCategory(id, 'account')}
          onAddCategory={handleAddCategory}
          backgroundColor="account"
        />
      </div>

      {/* Cashflow Chart */}
      <Cashflow data={cashflowData} month={selectedMonth} year={selectedYear} />

      {/* Transaction Tables */}
      <div className="grid grid-3">
        <TransactionTable
          title="Income"
          type="income"
          transactions={transactions}
          categories={categories}
          onAddTransaction={handleAddTransaction}
          onUpdateTransaction={handleUpdateTransaction}
          onDeleteTransaction={handleDeleteTransaction}
          backgroundColor="income"
        />
        <TransactionTable
          title="Expense"
          type="expense"
          transactions={transactions}
          categories={categories}
          onAddTransaction={handleAddTransaction}
          onUpdateTransaction={handleUpdateTransaction}
          onDeleteTransaction={handleDeleteTransaction}
          backgroundColor="expense"
        />
        <TransactionTable
          title="Account"
          type="account"
          transactions={transactions}
          categories={categories}
          onAddTransaction={handleAddTransaction}
          onUpdateTransaction={handleUpdateTransaction}
          onDeleteTransaction={handleDeleteTransaction}
          backgroundColor="account"
        />
      </div>
    </div>
  );
}

export default App;
