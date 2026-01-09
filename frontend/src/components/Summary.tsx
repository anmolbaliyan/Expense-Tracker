import React from 'react';
import { Summary as SummaryType } from '../types';
import InfoButton from './InfoButton';

interface SummaryProps {
  summary: SummaryType;
}

const Summary: React.FC<SummaryProps> = ({ summary }) => {
  return (
    <div className="neo-card">
      <div className="summary-box">
        <div className="summary-item income-bg">
          <span>
            Income
            <InfoButton text="Total income for the selected month" />
          </span>
          <span>₹ {summary.income.toFixed(2)}</span>
        </div>

        <div className="summary-item expense-bg">
          <span>
            Expense
            <InfoButton text="Total expenses for the selected month" />
          </span>
          <span>₹ {summary.expense.toFixed(2)}</span>
        </div>

        <div className="summary-item balance-bg">
          <span>
            Balance
            <InfoButton text="Income minus Expense (Net savings)" />
          </span>
          <span>₹ {summary.balance.toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
};

export default Summary;
