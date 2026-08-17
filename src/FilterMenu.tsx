import React from 'react';
import type{ FilterOption } from './types';
import './filterMenu.css';

interface  FilterMenuProps {
  filters: FilterOption[];
  activeFilter: string;
  onFilterChange: (filter: string) => void;
  onResetFilters: () => void;
}

const FilterMenu: React.FC<FilterMenuProps> = ({ 
  filters, 
  activeFilter, 
  onFilterChange
}) => {
  return (
    <div className="filter-menu">
      <div className="filter-header">
        <h3>Коллекции</h3>
      </div>
      <div className="filter-options">
        {filters.map(filter => (
          <button
            key={filter.id}
            className={`filter-btn ${activeFilter === filter.value ? 'active' : ''}`}
            onClick={() => onFilterChange(filter.value)}
          >
            {filter.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default FilterMenu;