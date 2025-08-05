import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const BreadcrumbNavigation = ({ 
  currentPath = [],
  onNavigate = () => {},
  onClearPath = () => {}
}) => {
  const breadcrumbItems = [
    { label: 'All Materials', path: [] },
    ...currentPath?.map((item, index) => ({
      label: item?.name,
      path: currentPath?.slice(0, index + 1)
    }))
  ];

  return (
    <div className="flex items-center gap-2 p-4 bg-card border border-border rounded-lg">
      <Icon name="FolderOpen" size={16} className="text-muted-foreground" />
      <nav className="flex items-center gap-2 flex-1 min-w-0">
        {breadcrumbItems?.map((item, index) => (
          <React.Fragment key={index}>
            {index > 0 && (
              <Icon name="ChevronRight" size={14} className="text-muted-foreground" />
            )}
            <button
              onClick={() => onNavigate(item?.path)}
              className={`
                text-sm font-medium transition-colors duration-150 truncate
                ${index === breadcrumbItems?.length - 1
                  ? 'text-card-foreground cursor-default'
                  : 'text-accent hover:text-accent/80 cursor-pointer'
                }
              `}
              disabled={index === breadcrumbItems?.length - 1}
            >
              {item?.label}
            </button>
          </React.Fragment>
        ))}
      </nav>
      {currentPath?.length > 0 && (
        <Button
          variant="ghost"
          size="sm"
          onClick={onClearPath}
          className="text-xs"
        >
          <Icon name="X" size={14} className="mr-1" />
          Clear
        </Button>
      )}
    </div>
  );
};

export default BreadcrumbNavigation;