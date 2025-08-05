import React from 'react';
import Icon from '../../../components/AppIcon';

const StatsOverviewCard = () => {
  const stats = [
    {
      id: 1,
      label: "Courses Enrolled",
      value: "6",
      change: "+1 this semester",
      icon: "BookOpen",
      color: "text-accent",
      bgColor: "bg-accent/10"
    },
    {
      id: 2,
      label: "Study Groups",
      value: "4",
      change: "+2 this month",
      icon: "Users",
      color: "text-success",
      bgColor: "bg-success/10"
    },
    {
      id: 3,
      label: "Assignments Due",
      value: "3",
      change: "This week",
      icon: "FileText",
      color: "text-warning",
      bgColor: "bg-warning/10"
    },
    {
      id: 4,
      label: "Attendance Rate",
      value: "94%",
      change: "+2% this month",
      icon: "TrendingUp",
      color: "text-success",
      bgColor: "bg-success/10"
    }
  ];

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center gap-2 mb-4">
        <Icon name="BarChart3" size={20} className="text-accent" />
        <h2 className="text-lg font-semibold text-card-foreground">Academic Overview</h2>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats?.map((stat) => (
          <div key={stat?.id} className={`p-4 rounded-lg ${stat?.bgColor} border border-border/50`}>
            <div className="flex items-center justify-between mb-2">
              <div className={`p-2 rounded-lg bg-background/50`}>
                <Icon name={stat?.icon} size={16} className={stat?.color} />
              </div>
            </div>
            
            <div>
              <p className="text-2xl font-bold text-card-foreground mb-1">
                {stat?.value}
              </p>
              <p className="text-xs font-medium text-muted-foreground mb-1">
                {stat?.label}
              </p>
              <p className={`text-xs ${stat?.color}`}>
                {stat?.change}
              </p>
            </div>
          </div>
        ))}
      </div>
      {/* Progress Indicators */}
      <div className="mt-6 pt-4 border-t border-border">
        <div className="space-y-3">
          <div>
            <div className="flex items-center justify-between text-xs mb-1">
              <span className="text-muted-foreground">Semester Progress</span>
              <span className="text-card-foreground font-medium">68%</span>
            </div>
            <div className="w-full bg-muted rounded-full h-2">
              <div className="bg-accent h-2 rounded-full" style={{ width: '68%' }} />
            </div>
          </div>
          
          <div>
            <div className="flex items-center justify-between text-xs mb-1">
              <span className="text-muted-foreground">Assignment Completion</span>
              <span className="text-card-foreground font-medium">85%</span>
            </div>
            <div className="w-full bg-muted rounded-full h-2">
              <div className="bg-success h-2 rounded-full" style={{ width: '85%' }} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatsOverviewCard;