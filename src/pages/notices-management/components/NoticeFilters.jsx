import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import { Checkbox } from '../../../components/ui/Checkbox';

const NoticeFilters = ({ 
  isOpen = false,
  onClose = () => {},
  filters = {},
  onFiltersChange = () => {},
  isMobile = false
}) => {
  const [localFilters, setLocalFilters] = useState({
    categories: filters?.categories || [],
    dateRange: filters?.dateRange || { start: '', end: '' },
    authors: filters?.authors || [],
    hasAttachments: filters?.hasAttachments || false,
    departments: filters?.departments || [],
    ...filters
  });

  const categories = [
    { id: 'academics', label: 'Academics', count: 24 },
    { id: 'events', label: 'Events', count: 18 },
    { id: 'alerts', label: 'Alerts', count: 7 },
    { id: 'general', label: 'General', count: 15 }
  ];

  const departments = [
    { id: 'cse', label: 'Computer Science', count: 12 },
    { id: 'ece', label: 'Electronics', count: 8 },
    { id: 'mech', label: 'Mechanical', count: 6 },
    { id: 'civil', label: 'Civil', count: 4 },
    { id: 'admin', label: 'Administration', count: 10 }
  ];

  const handleCategoryChange = (categoryId, checked) => {
    const updatedCategories = checked
      ? [...localFilters?.categories, categoryId]
      : localFilters?.categories?.filter(id => id !== categoryId);
    
    setLocalFilters(prev => ({
      ...prev,
      categories: updatedCategories
    }));
  };

  const handleDepartmentChange = (deptId, checked) => {
    const updatedDepartments = checked
      ? [...localFilters?.departments, deptId]
      : localFilters?.departments?.filter(id => id !== deptId);
    
    setLocalFilters(prev => ({
      ...prev,
      departments: updatedDepartments
    }));
  };

  const handleDateRangeChange = (field, value) => {
    setLocalFilters(prev => ({
      ...prev,
      dateRange: {
        ...prev?.dateRange,
        [field]: value
      }
    }));
  };

  const applyFilters = () => {
    onFiltersChange(localFilters);
    if (isMobile) {
      onClose();
    }
  };

  const clearFilters = () => {
    const clearedFilters = {
      categories: [],
      dateRange: { start: '', end: '' },
      authors: [],
      hasAttachments: false,
      departments: []
    };
    setLocalFilters(clearedFilters);
    onFiltersChange(clearedFilters);
  };

  const getActiveFiltersCount = () => {
    return localFilters?.categories?.length + 
           localFilters?.departments?.length + 
           (localFilters?.dateRange?.start ? 1 : 0) +
           (localFilters?.hasAttachments ? 1 : 0);
  };

  const FilterContent = () => (
    <div className="space-y-6">
      {/* Categories */}
      <div>
        <h3 className="font-semibold text-card-foreground mb-3 flex items-center gap-2">
          <Icon name="Tag" size={16} />
          Categories
        </h3>
        <div className="space-y-2">
          {categories?.map(category => (
            <Checkbox
              key={category?.id}
              label={
                <div className="flex items-center justify-between w-full">
                  <span>{category?.label}</span>
                  <span className="text-xs text-muted-foreground">({category?.count})</span>
                </div>
              }
              checked={localFilters?.categories?.includes(category?.id)}
              onChange={(e) => handleCategoryChange(category?.id, e?.target?.checked)}
            />
          ))}
        </div>
      </div>

      {/* Date Range */}
      <div>
        <h3 className="font-semibold text-card-foreground mb-3 flex items-center gap-2">
          <Icon name="Calendar" size={16} />
          Date Range
        </h3>
        <div className="space-y-3">
          <Input
            type="date"
            label="From"
            value={localFilters?.dateRange?.start}
            onChange={(e) => handleDateRangeChange('start', e?.target?.value)}
          />
          <Input
            type="date"
            label="To"
            value={localFilters?.dateRange?.end}
            onChange={(e) => handleDateRangeChange('end', e?.target?.value)}
          />
        </div>
      </div>

      {/* Departments */}
      <div>
        <h3 className="font-semibold text-card-foreground mb-3 flex items-center gap-2">
          <Icon name="Building" size={16} />
          Departments
        </h3>
        <div className="space-y-2">
          {departments?.map(dept => (
            <Checkbox
              key={dept?.id}
              label={
                <div className="flex items-center justify-between w-full">
                  <span>{dept?.label}</span>
                  <span className="text-xs text-muted-foreground">({dept?.count})</span>
                </div>
              }
              checked={localFilters?.departments?.includes(dept?.id)}
              onChange={(e) => handleDepartmentChange(dept?.id, e?.target?.checked)}
            />
          ))}
        </div>
      </div>

      {/* Additional Filters */}
      <div>
        <h3 className="font-semibold text-card-foreground mb-3 flex items-center gap-2">
          <Icon name="Filter" size={16} />
          Additional
        </h3>
        <div className="space-y-2">
          <Checkbox
            label="Has Attachments"
            checked={localFilters?.hasAttachments}
            onChange={(e) => setLocalFilters(prev => ({
              ...prev,
              hasAttachments: e?.target?.checked
            }))}
          />
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3 pt-4 border-t border-border">
        <Button
          variant="outline"
          onClick={clearFilters}
          className="flex-1"
        >
          Clear All
        </Button>
        <Button
          onClick={applyFilters}
          className="flex-1"
        >
          Apply Filters
          {getActiveFiltersCount() > 0 && (
            <span className="ml-2 bg-primary-foreground text-primary rounded-full px-2 py-0.5 text-xs">
              {getActiveFiltersCount()}
            </span>
          )}
        </Button>
      </div>
    </div>
  );

  if (isMobile) {
    return (
      <>
        {/* Mobile Overlay */}
        {isOpen && (
          <div 
            className="fixed inset-0 bg-black/50 z-40"
            onClick={onClose}
          />
        )}

        {/* Mobile Slide Panel */}
        <div className={`
          fixed top-0 right-0 h-full w-80 max-w-[85vw] bg-card border-l border-border z-50
          transform transition-transform duration-300 ease-out
          ${isOpen ? 'translate-x-0' : 'translate-x-full'}
        `}>
          <div className="flex items-center justify-between p-4 border-b border-border">
            <h2 className="text-lg font-semibold text-card-foreground">Filters</h2>
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
            >
              <Icon name="X" size={20} />
            </Button>
          </div>
          <div className="p-4 overflow-y-auto h-[calc(100vh-80px)]">
            <FilterContent />
          </div>
        </div>
      </>
    );
  }

  // Desktop Sidebar
  return (
    <div className="bg-card border border-border rounded-lg p-6 h-fit sticky top-20">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-card-foreground">Filters</h2>
        {getActiveFiltersCount() > 0 && (
          <span className="bg-primary text-primary-foreground rounded-full px-2 py-1 text-xs font-medium">
            {getActiveFiltersCount()} active
          </span>
        )}
      </div>
      <FilterContent />
    </div>
  );
};

export default NoticeFilters;