import React, { useState } from 'react';
import { Category } from '../types';
import InfoButton from './InfoButton';

interface CategorySectionProps {
  title: string;
  type: 'income' | 'expense' | 'account';
  categories: Category[];
  selectedCategories: number[];
  onToggleCategory: (id: number) => void;
  onAddCategory: (name: string, type: string) => void;
  backgroundColor: string;
}

const CategorySection: React.FC<CategorySectionProps> = ({
  title,
  type,
  categories,
  selectedCategories,
  onToggleCategory,
  onAddCategory,
  backgroundColor,
}) => {
  const [newCategoryName, setNewCategoryName] = useState('');
  const [isAdding, setIsAdding] = useState(false);

  const handleAdd = () => {
    if (newCategoryName.trim()) {
      onAddCategory(newCategoryName.trim(), type);
      setNewCategoryName('');
      setIsAdding(false);
    }
  };

  const getInfoText = () => {
    switch (type) {
      case 'income':
        return 'Select income categories to filter transactions. Add custom categories as needed.';
      case 'expense':
        return 'Select expense categories to filter transactions. Add custom categories as needed.';
      case 'account':
        return 'Select account types to track payment methods. Add custom accounts as needed.';
      default:
        return '';
    }
  };

  return (
    <div className={`neo-card ${backgroundColor}`}>
      <h2 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '15px', textTransform: 'uppercase' }}>
        {title}
        <InfoButton text={getInfoText()} />
      </h2>

      <div className="category-list">
        {categories
          .filter((cat) => cat.type === type && cat.is_active)
          .map((category) => (
            <div key={category.id} className="category-item">
              <input
                type="checkbox"
                className="neo-checkbox"
                id={`category-${category.id}`}
                checked={selectedCategories.includes(category.id)}
                onChange={() => onToggleCategory(category.id)}
              />
              <label htmlFor={`category-${category.id}`}>{category.name}</label>
            </div>
          ))}
      </div>

      {isAdding ? (
        <div className="form-inline" style={{ marginTop: '15px' }}>
          <input
            type="text"
            className="neo-input"
            placeholder="Category name"
            value={newCategoryName}
            onChange={(e) => setNewCategoryName(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleAdd()}
          />
          <button className="neo-button small success" onClick={handleAdd}>
            Add
          </button>
          <button className="neo-button small" onClick={() => setIsAdding(false)}>
            Cancel
          </button>
        </div>
      ) : (
        <button
          className="neo-button small"
          style={{ marginTop: '15px', width: '100%' }}
          onClick={() => setIsAdding(true)}
        >
          + Add Category
        </button>
      )}
    </div>
  );
};

export default CategorySection;
