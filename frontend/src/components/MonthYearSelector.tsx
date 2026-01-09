import React from 'react';
import InfoButton from './InfoButton';

interface MonthYearSelectorProps {
  selectedMonth: number;
  selectedYear: number;
  onMonthChange: (month: number) => void;
  onYearChange: (year: number) => void;
}

const months = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

const MonthYearSelector: React.FC<MonthYearSelectorProps> = ({
  selectedMonth,
  selectedYear,
  onMonthChange,
  onYearChange,
}) => {
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 10 }, (_, i) => currentYear - 5 + i);

  return (
    <div className="neo-card pink">
      <h2 style={{ fontSize: '32px', fontWeight: 'bold', marginBottom: '20px' }}>
        {months[selectedMonth - 1]}
      </h2>

      <div className="month-year-selector">
        <div className="selector-group">
          <label>
            Select the Month & Year
            <InfoButton text="Choose the month and year to view transactions and summary" />
          </label>
        </div>

        <div className="selector-group">
          <label>Month:</label>
          <select
            className="neo-select"
            value={selectedMonth}
            onChange={(e) => onMonthChange(Number(e.target.value))}
          >
            {months.map((month, index) => (
              <option key={index} value={index + 1}>
                {month}
              </option>
            ))}
          </select>
        </div>

        <div className="selector-group">
          <label>Year:</label>
          <select
            className="neo-select"
            value={selectedYear}
            onChange={(e) => onYearChange(Number(e.target.value))}
          >
            {years.map((year) => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
};

export default MonthYearSelector;
