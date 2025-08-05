import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const SearchBar = ({ 
  onSearch = () => {},
  onFilterToggle = () => {},
  searchQuery = '',
  showMobileFilters = false,
  activeFiltersCount = 0
}) => {
  const [localQuery, setLocalQuery] = useState(searchQuery);
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  // Mock search suggestions
  const mockSuggestions = [
    "Academic calendar updates",
    "Examination schedule",
    "Library hours",
    "Campus events",
    "Hostel regulations",
    "Fee payment deadline",
    "Scholarship announcements",
    "Placement activities"
  ];

  useEffect(() => {
    setLocalQuery(searchQuery);
  }, [searchQuery]);

  useEffect(() => {
    if (localQuery?.length > 2) {
      const filtered = mockSuggestions?.filter(suggestion =>
        suggestion?.toLowerCase()?.includes(localQuery?.toLowerCase())
      );
      setSuggestions(filtered?.slice(0, 5));
      setShowSuggestions(true);
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
    }
  }, [localQuery]);

  const handleSearch = (query = localQuery) => {
    onSearch(query);
    setShowSuggestions(false);
  };

  const handleKeyPress = (e) => {
    if (e?.key === 'Enter') {
      handleSearch();
    }
  };

  const handleSuggestionClick = (suggestion) => {
    setLocalQuery(suggestion);
    handleSearch(suggestion);
  };

  const clearSearch = () => {
    setLocalQuery('');
    handleSearch('');
  };

  return (
    <div className="relative">
      <div className="flex items-center gap-3">
        {/* Search Input */}
        <div className="relative flex-1">
          <div className="relative">
            <Icon 
              name="Search" 
              size={20} 
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" 
            />
            <input
              type="text"
              placeholder="Search notices by title, content, or author..."
              value={localQuery}
              onChange={(e) => setLocalQuery(e?.target?.value)}
              onKeyPress={handleKeyPress}
              className="w-full pl-10 pr-10 py-3 border border-border rounded-lg bg-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
            {localQuery && (
              <Button
                variant="ghost"
                size="icon"
                onClick={clearSearch}
                className="absolute right-2 top-1/2 transform -translate-y-1/2 h-6 w-6"
              >
                <Icon name="X" size={16} />
              </Button>
            )}
          </div>

          {/* Search Suggestions */}
          {showSuggestions && suggestions?.length > 0 && (
            <div className="absolute top-full left-0 right-0 mt-1 bg-popover border border-border rounded-lg shadow-modal z-50">
              {suggestions?.map((suggestion, index) => (
                <button
                  key={index}
                  onClick={() => handleSuggestionClick(suggestion)}
                  className="w-full px-4 py-3 text-left text-sm text-popover-foreground hover:bg-muted transition-colors duration-150 first:rounded-t-lg last:rounded-b-lg flex items-center gap-3"
                >
                  <Icon name="Search" size={16} className="text-muted-foreground" />
                  <span>{suggestion}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Search Button */}
        <Button
          onClick={() => handleSearch()}
          iconName="Search"
          iconPosition="left"
          className="hidden sm:flex"
        >
          Search
        </Button>

        {/* Mobile Filter Toggle */}
        <Button
          variant="outline"
          onClick={onFilterToggle}
          className="lg:hidden relative"
          iconName="Filter"
          iconPosition="left"
        >
          <span className="hidden sm:inline">Filters</span>
          {activeFiltersCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-primary text-primary-foreground rounded-full h-5 w-5 flex items-center justify-center text-xs font-medium">
              {activeFiltersCount > 9 ? '9+' : activeFiltersCount}
            </span>
          )}
        </Button>
      </div>
      {/* Click outside to close suggestions */}
      {showSuggestions && (
        <div 
          className="fixed inset-0 z-40" 
          onClick={() => setShowSuggestions(false)}
        />
      )}
    </div>
  );
};

export default SearchBar;