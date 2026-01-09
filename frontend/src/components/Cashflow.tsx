import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { CashflowData } from '../types';
import InfoButton from './InfoButton';

interface CashflowProps {
  data: CashflowData[];
  month: number;
  year: number;
}

const Cashflow: React.FC<CashflowProps> = ({ data, month, year }) => {
  // Transform data for the chart
  console.log('Cashflow data received:', data);
  console.log('Month:', month, 'Year:', year);

  const daysInMonth = new Date(year, month, 0).getDate();
  const chartData = [];

  for (let day = 1; day <= daysInMonth; day++) {
    const incomeEntry = data.find((d) => Number(d.day) === day && d.type === 'income');
    const expenseEntry = data.find((d) => Number(d.day) === day && d.type === 'expense');

    chartData.push({
      day,
      Income: incomeEntry ? Number(incomeEntry.total) : 0,
      Expense: expenseEntry ? Number(expenseEntry.total) : 0,
    });
  }

  return (
    <div className="neo-card">
      <h2 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '15px', textTransform: 'uppercase' }}>
        Cashflow
        <InfoButton text="Daily income vs expense comparison for the selected month" />
      </h2>

      {chartData.some(d => d.Income > 0 || d.Expense > 0) ? (
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData}>
            <CartesianGrid strokeWidth={2} stroke="#000" />
            <XAxis
              dataKey="day"
              stroke="#000"
              strokeWidth={2}
              style={{ fontWeight: 'bold' }}
            />
            <YAxis
              stroke="#000"
              strokeWidth={2}
              style={{ fontWeight: 'bold' }}
            />
            <Tooltip
              contentStyle={{
                background: '#fff',
                border: '4px solid #000',
                boxShadow: '4px 4px 0 #000',
                fontWeight: 'bold',
              }}
            />
            <Legend
              wrapperStyle={{
                fontWeight: 'bold',
                paddingTop: '20px',
              }}
            />
            <Bar dataKey="Income" fill="#a8e6a1" stroke="#000" strokeWidth={2} />
            <Bar dataKey="Expense" fill="#ff9999" stroke="#000" strokeWidth={2} />
          </BarChart>
        </ResponsiveContainer>
      ) : (
        <div style={{ textAlign: 'center', padding: '50px', background: 'rgba(255,255,255,0.5)', border: '2px solid black' }}>
          <p style={{ fontWeight: 'bold' }}>No transactions recorded for this month.</p>
          <p>Add income or expense transactions to see the cashflow chart.</p>
        </div>
      )}
    </div>
  );
};

export default Cashflow;
