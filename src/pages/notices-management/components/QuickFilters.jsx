import React from 'react';
import Button from '../../../components/ui/Button';

const QuickFilters = ({ 
  activeFilters = [],
  onFilterChange = () => {},
  onClearAll = () => {}
}) => {
  const quickFilterOptions = [
    { id: 'academics', label: 'Academics', count: 24 },
    { id: 'events', label: 'Events', count: 18 },
    { id: 'alerts', label: 'Alerts', count: 7 },
    { id: 'urgent', label: 'Urgent', count: 3 },
    { id: 'pinned', label: 'Pinned', count: 5 },
    { id: 'today', label: 'Today', count: 8 },
    { id: 'this-week', label: 'This Week', count: 15 }
  ];

  const handleFilterClick = (filterId) => {
    const isActive = activeFilters?.includes(filterId);
    if (isActive) {
      onFilterChange(activeFilters?.filter(id => id !== filterId));
    } else {
      onFilterChange([...activeFilters, filterId]);
    }
  };

  const hasActiveFilters = activeFilters?.length > 0;

  return (
    <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-hide">
      {/* Quick Filter Chips */}
      {quickFilterOptions?.map(filter => {
        const isActive = activeFilters?.includes(filter?.id);
        return (
          <Button
            key={filter?.id}
            variant={isActive ? "default" : "outline"}
            size="sm"
            onClick={() => handleFilterClick(filter?.id)}
            className="whitespace-nowrap flex-shrink-0"
          >
            {filter?.label}
            <span className={`ml-2 px-1.5 py-0.5 rounded-full text-xs ${
              isActive 
                ? 'bg-primary-foreground text-primary' 
                : 'bg-muted text-muted-foreground'
            }`}>
              {filter?.count}
            </span>
          </Button>
        );
      })}
      {/* Clear All Button */}
      {hasActiveFilters && (
        <Button
          variant="ghost"
          size="sm"
          onClick={onClearAll}
          className="text-error hover:text-error whitespace-nowrap flex-shrink-0 ml-2"
        >
          Clear All
        </Button>
      )}
    </div>
  );
};

export default QuickFilters;