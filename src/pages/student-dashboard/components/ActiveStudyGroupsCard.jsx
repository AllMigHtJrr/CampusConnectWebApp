import React from 'react';

import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ActiveStudyGroupsCard = () => {
  const studyGroups = [
    {
      id: 1,
      name: "Data Structures Study Circle",
      subject: "CS301 - Data Structures",
      memberCount: 12,
      recentActivity: "2 hours ago",
      isActive: true,
      unreadMessages: 3,
      avatar: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=100&h=100&fit=crop&crop=center"
    },
    {
      id: 2,
      name: "Database Project Team",
      subject: "CS302 - DBMS",
      memberCount: 8,
      recentActivity: "5 hours ago",
      isActive: true,
      unreadMessages: 0,
      avatar: "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?w=100&h=100&fit=crop&crop=center"
    },
    {
      id: 3,
      name: "Software Engineering Discussion",
      subject: "CS303 - Software Eng",
      memberCount: 15,
      recentActivity: "1 day ago",
      isActive: false,
      unreadMessages: 1,
      avatar: "https://images.pixabay.com/photo/2015/07/17/22/43/student-849825_1280.jpg?w=100&h=100&fit=crop&crop=center"
    },
    {
      id: 4,
      name: "Algorithms Practice Group",
      subject: "CS301 - Algorithms",
      memberCount: 20,
      recentActivity: "3 days ago",
      isActive: false,
      unreadMessages: 0,
      avatar: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=100&h=100&fit=crop&crop=center"
    }
  ];

  const getActivityColor = (isActive) => {
    return isActive ? 'text-success' : 'text-muted-foreground';
  };

  const getActivityIcon = (isActive) => {
    return isActive ? 'Circle' : 'Clock';
  };

  const formatMemberCount = (count) => {
    return `${count} member${count !== 1 ? 's' : ''}`;
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Icon name="Users" size={20} className="text-accent" />
          <h2 className="text-lg font-semibold text-card-foreground">Study Groups</h2>
        </div>
        <Button variant="ghost" size="sm" className="text-accent hover:text-accent">
          View All
          <Icon name="ArrowRight" size={16} className="ml-1" />
        </Button>
      </div>
      <div className="space-y-3">
        {studyGroups?.slice(0, 4)?.map((group) => (
          <div
            key={group?.id}
            className="p-3 rounded-lg border border-border hover:bg-muted/30 transition-colors duration-150 cursor-pointer"
          >
            <div className="flex items-start gap-3">
              <div className="relative flex-shrink-0">
                <div className="w-10 h-10 bg-muted rounded-full overflow-hidden">
                  <img 
                    src={group?.avatar} 
                    alt={group?.name}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.src = '/assets/images/no_image.png';
                    }}
                  />
                </div>
                <div className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-card ${
                  group?.isActive ? 'bg-success' : 'bg-muted-foreground'
                }`} />
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2 mb-1">
                  <div>
                    <h3 className="text-sm font-medium text-card-foreground leading-tight">
                      {group?.name}
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      {group?.subject}
                    </p>
                  </div>
                  {group?.unreadMessages > 0 && (
                    <span className="bg-accent text-accent-foreground text-xs rounded-full px-2 py-0.5 font-medium">
                      {group?.unreadMessages}
                    </span>
                  )}
                </div>
                
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <Icon name="Users" size={12} />
                      <span>{formatMemberCount(group?.memberCount)}</span>
                    </div>
                    <div className={`flex items-center gap-1 ${getActivityColor(group?.isActive)}`}>
                      <Icon name={getActivityIcon(group?.isActive)} size={12} />
                      <span>{group?.recentActivity}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      {studyGroups?.length === 0 && (
        <div className="text-center py-8">
          <Icon name="Users" size={32} className="text-muted-foreground mx-auto mb-2" />
          <p className="text-sm text-muted-foreground mb-3">No study groups joined yet</p>
          <Button variant="outline" size="sm">
            <Icon name="Plus" size={16} className="mr-1" />
            Create Group
          </Button>
        </div>
      )}
      <div className="mt-4 pt-4 border-t border-border">
        <div className="flex items-center justify-between">
          <Button variant="outline" size="sm" className="flex-1 mr-2">
            <Icon name="Plus" size={16} className="mr-1" />
            Create Group
          </Button>
          <Button variant="ghost" size="sm" className="flex-1 ml-2">
            <Icon name="Search" size={16} className="mr-1" />
            Browse Groups
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ActiveStudyGroupsCard;