import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const FilterSidebar = ({ 
  isOpen = false,
  onClose = () => {},
  filters = {},
  onFilterChange = () => {},
  departments = [],
  fileTypes = []
}) => {
  const [expandedDepartments, setExpandedDepartments] = useState(new Set());
  const [dateRange, setDateRange] = useState({ start: '', end: '' });

  const toggleDepartment = (deptId) => {
    const newExpanded = new Set(expandedDepartments);
    if (newExpanded?.has(deptId)) {
      newExpanded?.delete(deptId);
    } else {
      newExpanded?.add(deptId);
    }
    setExpandedDepartments(newExpanded);
  };

  const handleDepartmentSelect = (deptId) => {
    onFilterChange('department', deptId);
  };

  const handleCourseSelect = (courseId) => {
    onFilterChange('course', courseId);
  };

  const handleFileTypeToggle = (fileType) => {
    const currentTypes = filters?.fileTypes || [];
    const newTypes = currentTypes?.includes(fileType)
      ? currentTypes?.filter(type => type !== fileType)
      : [...currentTypes, fileType];
    onFilterChange('fileTypes', newTypes);
  };

  const handleDateRangeChange = (field, value) => {
    const newRange = { ...dateRange, [field]: value };
    setDateRange(newRange);
    onFilterChange('dateRange', newRange);
  };

  const clearAllFilters = () => {
    onFilterChange('clear');
    setDateRange({ start: '', end: '' });
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}
      {/* Sidebar */}
      <aside className={`
        fixed top-16 left-0 h-[calc(100vh-4rem)] w-80 bg-card border-r border-border z-50
        transform transition-transform duration-200 ease-out overflow-y-auto
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        lg:translate-x-0 lg:static lg:h-auto lg:w-full
      `}>
        <div className="p-4">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-card-foreground">Filters</h2>
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={clearAllFilters}
                className="text-xs"
              >
                Clear All
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={onClose}
                className="lg:hidden h-8 w-8"
              >
                <Icon name="X" size={16} />
              </Button>
            </div>
          </div>

          {/* Department & Course Filter */}
          <div className="mb-6">
            <h3 className="text-sm font-medium text-card-foreground mb-3">Department & Course</h3>
            <div className="space-y-2">
              {departments?.map((dept) => (
                <div key={dept?.id}>
                  <div className="flex items-center justify-between">
                    <button
                      onClick={() => handleDepartmentSelect(dept?.id)}
                      className={`flex-1 text-left px-3 py-2 text-sm rounded-md transition-colors duration-150 ${
                        filters?.department === dept?.id
                          ? 'bg-primary text-primary-foreground'
                          : 'text-card-foreground hover:bg-muted'
                      }`}
                    >
                      {dept?.name}
                    </button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => toggleDepartment(dept?.id)}
                      className="h-8 w-8"
                    >
                      <Icon 
                        name={expandedDepartments?.has(dept?.id) ? "ChevronDown" : "ChevronRight"} 
                        size={14} 
                      />
                    </Button>
                  </div>
                  
                  {expandedDepartments?.has(dept?.id) && (
                    <div className="ml-4 mt-2 space-y-1">
                      {dept?.courses?.map((course) => (
                        <button
                          key={course?.id}
                          onClick={() => handleCourseSelect(course?.id)}
                          className={`w-full text-left px-3 py-2 text-sm rounded-md transition-colors duration-150 ${
                            filters?.course === course?.id
                              ? 'bg-accent text-accent-foreground'
                              : 'text-muted-foreground hover:bg-muted hover:text-card-foreground'
                          }`}
                        >
                          {course?.name}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* File Type Filter */}
          <div className="mb-6">
            <h3 className="text-sm font-medium text-card-foreground mb-3">File Type</h3>
            <div className="space-y-2">
              {fileTypes?.map((type) => (
                <label key={type?.value} className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={(filters?.fileTypes || [])?.includes(type?.value)}
                    onChange={() => handleFileTypeToggle(type?.value)}
                    className="w-4 h-4 text-primary bg-background border-border rounded focus:ring-primary focus:ring-2"
                  />
                  <span className="text-sm text-card-foreground">{type?.label}</span>
                  <span className="text-xs text-muted-foreground ml-auto">({type?.count})</span>
                </label>
              ))}
            </div>
          </div>

          {/* Date Range Filter */}
          <div className="mb-6">
            <h3 className="text-sm font-medium text-card-foreground mb-3">Upload Date</h3>
            <div className="space-y-3">
              <Input
                type="date"
                label="From"
                value={dateRange?.start}
                onChange={(e) => handleDateRangeChange('start', e?.target?.value)}
                className="text-sm"
              />
              <Input
                type="date"
                label="To"
                value={dateRange?.end}
                onChange={(e) => handleDateRangeChange('end', e?.target?.value)}
                className="text-sm"
              />
            </div>
          </div>

          {/* Quick Filters */}
          <div className="mb-6">
            <h3 className="text-sm font-medium text-card-foreground mb-3">Quick Filters</h3>
            <div className="space-y-2">
              <Button
                variant={filters?.quickFilter === 'recent' ? 'default' : 'outline'}
                size="sm"
                onClick={() => onFilterChange('quickFilter', 'recent')}
                className="w-full justify-start"
              >
                <Icon name="Clock" size={14} className="mr-2" />
                Recently Added
              </Button>
              <Button
                variant={filters?.quickFilter === 'popular' ? 'default' : 'outline'}
                size="sm"
                onClick={() => onFilterChange('quickFilter', 'popular')}
                className="w-full justify-start"
              >
                <Icon name="TrendingUp" size={14} className="mr-2" />
                Most Downloaded
              </Button>
              <Button
                variant={filters?.quickFilter === 'myUploads' ? 'default' : 'outline'}
                size="sm"
                onClick={() => onFilterChange('quickFilter', 'myUploads')}
                className="w-full justify-start"
              >
                <Icon name="User" size={14} className="mr-2" />
                My Uploads
              </Button>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

export default FilterSidebar;