import { Category, Transaction, Summary, CashflowData } from './types';

const API_BASE = '/api';

// Categories API
export const categoriesAPI = {
  getAll: async (type?: string): Promise<Category[]> => {
    const url = type ? `${API_BASE}/categories?type=${type}` : `${API_BASE}/categories`;
    const response = await fetch(url);
    if (!response.ok) throw new Error('Failed to fetch categories');
    return response.json();
  },

  create: async (name: string, type: string): Promise<Category> => {
    const response = await fetch(`${API_BASE}/categories`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, type }),
    });
    if (!response.ok) throw new Error('Failed to create category');
    return response.json();
  },

  update: async (id: number, data: Partial<Category>): Promise<Category> => {
    const response = await fetch(`${API_BASE}/categories/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error('Failed to update category');
    return response.json();
  },

  delete: async (id: number): Promise<void> => {
    const response = await fetch(`${API_BASE}/categories/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) throw new Error('Failed to delete category');
  },
};

// Transactions API
export const transactionsAPI = {
  getAll: async (month?: number, year?: number, type?: string): Promise<Transaction[]> => {
    let url = `${API_BASE}/transactions?`;
    if (month) url += `month=${month}&`;
    if (year) url += `year=${year}&`;
    if (type) url += `type=${type}`;

    const response = await fetch(url);
    if (!response.ok) throw new Error('Failed to fetch transactions');
    return response.json();
  },

  getSummary: async (month: number, year: number): Promise<Summary> => {
    const response = await fetch(`${API_BASE}/transactions/summary?month=${month}&year=${year}`);
    if (!response.ok) throw new Error('Failed to fetch summary');
    return response.json();
  },

  getCashflow: async (month: number, year: number): Promise<CashflowData[]> => {
    const url = `${API_BASE}/transactions/cashflow?month=${month}&year=${year}`;
    console.log('Fetching cashflow from:', url);
    const response = await fetch(url);
    if (!response.ok) {
      console.error('Cashflow fetch failed:', response.status, response.statusText);
      throw new Error('Failed to fetch cashflow');
    }
    const data = await response.json();
    console.log('Cashflow API response:', data);
    return data;
  },

  create: async (data: Partial<Transaction>): Promise<Transaction> => {
    const response = await fetch(`${API_BASE}/transactions`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error('Failed to create transaction');
    return response.json();
  },

  update: async (id: number, data: Partial<Transaction>): Promise<Transaction> => {
    const response = await fetch(`${API_BASE}/transactions/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error('Failed to update transaction');
    return response.json();
  },

  delete: async (id: number): Promise<void> => {
    const response = await fetch(`${API_BASE}/transactions/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) throw new Error('Failed to delete transaction');
  },
};
