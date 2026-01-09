import React, { useState } from 'react';
import { Transaction, Category } from '../types';
import InfoButton from './InfoButton';

interface TransactionTableProps {
  title: string;
  type: 'income' | 'expense' | 'account';
  transactions: Transaction[];
  categories: Category[];
  onAddTransaction: (transaction: Partial<Transaction>) => void;
  onUpdateTransaction: (id: number, transaction: Partial<Transaction>) => void;
  onDeleteTransaction: (id: number) => void;
  backgroundColor: string;
}

const TransactionTable: React.FC<TransactionTableProps> = ({
  title,
  type,
  transactions,
  categories,
  onAddTransaction,
  onUpdateTransaction,
  onDeleteTransaction,
  backgroundColor,
}) => {
  const [editingId, setEditingId] = useState<number | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [formData, setFormData] = useState({
    category_id: '',
    amount: '',
    transaction_date: new Date().toISOString().split('T')[0],
    description: '',
  });

  const filteredCategories = categories.filter((cat) => cat.type === type && cat.is_active);
  const filteredTransactions = transactions.filter((t) => t.category_type === type);

  const handleSubmit = () => {
    if (formData.category_id && formData.amount) {
      const transaction = {
        category_id: Number(formData.category_id),
        amount: Number(formData.amount),
        transaction_date: formData.transaction_date,
        description: formData.description,
      };

      if (editingId) {
        onUpdateTransaction(editingId, transaction);
        setEditingId(null);
      } else {
        onAddTransaction(transaction);
      }

      setFormData({
        category_id: '',
        amount: '',
        transaction_date: new Date().toISOString().split('T')[0],
        description: '',
      });
      setIsAdding(false);
    }
  };

  const handleEdit = (transaction: Transaction) => {
    setEditingId(transaction.id);
    setFormData({
      category_id: transaction.category_id.toString(),
      amount: transaction.amount.toString(),
      transaction_date: transaction.transaction_date,
      description: transaction.description || '',
    });
    setIsAdding(true);
  };

  const handleCancel = () => {
    setIsAdding(false);
    setEditingId(null);
    setFormData({
      category_id: '',
      amount: '',
      transaction_date: new Date().toISOString().split('T')[0],
      description: '',
    });
  };

  const getInfoText = () => {
    switch (type) {
      case 'income':
        return 'Track all income transactions. Add category, amount, and date for each entry.';
      case 'expense':
        return 'Track all expense transactions. Add category, amount, and date for each entry.';
      case 'account':
        return 'Track account balances and transfers. Add account type, amount, and date.';
      default:
        return '';
    }
  };

  const calculateTotal = () => {
    return filteredTransactions.reduce((sum, t) => sum + Number(t.amount), 0);
  };

  return (
    <div className={`neo-card ${backgroundColor}`}>
      <h2 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '15px', textTransform: 'uppercase' }}>
        {title}
        <InfoButton text={getInfoText()} />
      </h2>

      {isAdding && (
        <div style={{ marginBottom: '15px', padding: '15px', background: 'rgba(255,255,255,0.5)', border: '2px solid black' }}>
          <div className="form-group">
            <label>Category</label>
            <select
              className="neo-select"
              value={formData.category_id}
              onChange={(e) => setFormData({ ...formData, category_id: e.target.value })}
            >
              <option value="">Select category</option>
              {filteredCategories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Amount (₹)</label>
            <input
              type="number"
              className="neo-input"
              value={formData.amount}
              onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
              step="0.01"
              min="0"
            />
          </div>

          <div className="form-group">
            <label>Date</label>
            <input
              type="date"
              className="neo-input"
              value={formData.transaction_date}
              onChange={(e) => setFormData({ ...formData, transaction_date: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label>Description (Optional)</label>
            <input
              type="text"
              className="neo-input"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Add notes..."
            />
          </div>

          <div style={{ display: 'flex', gap: '10px' }}>
            <button className="neo-button success" onClick={handleSubmit}>
              {editingId ? 'Update' : 'Add'}
            </button>
            <button className="neo-button" onClick={handleCancel}>
              Cancel
            </button>
          </div>
        </div>
      )}

      <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
        <table className="neo-table">
          <thead>
            <tr>
              <th>Category</th>
              <th>Amount</th>
              <th>Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredTransactions.length === 0 ? (
              <tr>
                <td colSpan={4} style={{ textAlign: 'center', padding: '20px' }}>
                  No transactions yet. Click "Add Transaction" to start.
                </td>
              </tr>
            ) : (
              filteredTransactions.map((transaction) => (
                <tr key={transaction.id}>
                  <td>{transaction.category_name}</td>
                  <td>₹ {Number(transaction.amount).toFixed(2)}</td>
                  <td>{new Date(transaction.transaction_date).toLocaleDateString()}</td>
                  <td>
                    <div style={{ display: 'flex', gap: '5px' }}>
                      <button
                        className="neo-button small"
                        onClick={() => handleEdit(transaction)}
                      >
                        Edit
                      </button>
                      <button
                        className="neo-button small danger"
                        onClick={() => {
                          if (confirm('Are you sure you want to delete this transaction?')) {
                            onDeleteTransaction(transaction.id);
                          }
                        }}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
          <tfoot>
            <tr>
              <th>Total</th>
              <th>₹ {calculateTotal().toFixed(2)}</th>
              <th colSpan={2}></th>
            </tr>
          </tfoot>
        </table>
      </div>

      {!isAdding && (
        <button
          className="neo-button"
          style={{ marginTop: '15px', width: '100%' }}
          onClick={() => setIsAdding(true)}
        >
          + Add Transaction
        </button>
      )}
    </div>
  );
};

export default TransactionTable;
