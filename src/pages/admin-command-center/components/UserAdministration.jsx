import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const UserAdministration = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  const roleOptions = [
    { value: 'all', label: 'All Roles' },
    { value: 'admin', label: 'Administrator' },
    { value: 'editor', label: 'Editor' },
    { value: 'author', label: 'Author' },
    { value: 'subscriber', label: 'Subscriber' }
  ];

  const statusOptions = [
    { value: 'all', label: 'All Status' },
    { value: 'active', label: 'Active' },
    { value: 'inactive', label: 'Inactive' },
    { value: 'suspended', label: 'Suspended' }
  ];

  const users = [
    {
      id: 1,
      name: "Sarah Johnson",
      email: "sarah.johnson@cnbc.com",
      role: "Editor",
      status: "Active",
      lastLogin: "2025-09-22 13:45",
      articles: 127,
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=150"
    },
    {
      id: 2,
      name: "Michael Chen",
      email: "michael.chen@cnbc.com",
      role: "Author",
      status: "Active",
      lastLogin: "2025-09-22 11:20",
      articles: 89,
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150"
    },
    {
      id: 3,
      name: "David Rodriguez",
      email: "david.rodriguez@cnbc.com",
      role: "Author",
      status: "Active",
      lastLogin: "2025-09-21 16:30",
      articles: 156,
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150"
    },
    {
      id: 4,
      name: "Emma Thompson",
      email: "emma.thompson@cnbc.com",
      role: "Editor",
      status: "Active",
      lastLogin: "2025-09-22 09:15",
      articles: 203,
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150"
    },
    {
      id: 5,
      name: "James Wilson",
      email: "james.wilson@cnbc.com",
      role: "Administrator",
      status: "Active",
      lastLogin: "2025-09-22 14:00",
      articles: 45,
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150"
    },
    {
      id: 6,
      name: "Lisa Anderson",
      email: "lisa.anderson@cnbc.com",
      role: "Author",
      status: "Inactive",
      lastLogin: "2025-09-18 10:45",
      articles: 67,
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150"
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'Active': return 'text-success bg-success/10 border-success/20';
      case 'Inactive': return 'text-warning bg-warning/10 border-warning/20';
      case 'Suspended': return 'text-error bg-error/10 border-error/20';
      default: return 'text-muted-foreground bg-muted border-border';
    }
  };

  const getRoleColor = (role) => {
    switch (role) {
      case 'Administrator': return 'text-accent bg-accent/10 border-accent/20';
      case 'Editor': return 'text-primary bg-primary/10 border-primary/20';
      case 'Author': return 'text-secondary bg-secondary/10 border-secondary/20';
      case 'Subscriber': return 'text-muted-foreground bg-muted border-border';
      default: return 'text-muted-foreground bg-muted border-border';
    }
  };

  const userStats = [
    { label: 'Total Users', value: '1,247', icon: 'Users', color: 'text-primary' },
    { label: 'Active Today', value: '89', icon: 'UserCheck', color: 'text-success' },
    { label: 'New This Week', value: '23', icon: 'UserPlus', color: 'text-accent' },
    { label: 'Suspended', value: '5', icon: 'UserX', color: 'text-error' }
  ];

  return (
    <div className="space-y-6">
      {/* Header & Stats */}
      <div className="bg-card rounded-lg border border-border p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-success/10 rounded-lg flex items-center justify-center">
              <Icon name="Users" size={20} className="text-success" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-foreground">User Administration</h2>
              <p className="text-sm text-muted-foreground">Manage users, roles, and permissions</p>
            </div>
          </div>
          <Button variant="default" iconName="UserPlus" iconPosition="left">
            Add User
          </Button>
        </div>

        {/* User Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {userStats?.map((stat, index) => (
            <div key={index} className="p-4 bg-muted/30 rounded-lg">
              <div className="flex items-center space-x-3">
                <Icon name={stat?.icon} size={20} className={stat?.color} />
                <div>
                  <div className="text-2xl font-bold text-foreground">{stat?.value}</div>
                  <div className="text-sm text-muted-foreground">{stat?.label}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <Input
              type="search"
              placeholder="Search users by name or email..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e?.target?.value)}
            />
          </div>
          <div className="w-full sm:w-40">
            <Select
              options={roleOptions}
              value={roleFilter}
              onChange={setRoleFilter}
              placeholder="Filter by role"
            />
          </div>
          <div className="w-full sm:w-40">
            <Select
              options={statusOptions}
              value={statusFilter}
              onChange={setStatusFilter}
              placeholder="Filter by status"
            />
          </div>
        </div>
      </div>
      {/* Users Table */}
      <div className="bg-card rounded-lg border border-border">
        <div className="p-6 border-b border-border">
          <h3 className="text-lg font-semibold text-foreground">User Directory</h3>
        </div>
        
        <div className="overflow-x-auto">
          <div className="min-w-full">
            {/* Table Header */}
            <div className="grid grid-cols-12 gap-4 p-4 bg-muted/30 border-b border-border text-sm font-medium text-muted-foreground">
              <div className="col-span-4">User</div>
              <div className="col-span-2">Role</div>
              <div className="col-span-2">Status</div>
              <div className="col-span-2">Last Login</div>
              <div className="col-span-1">Articles</div>
              <div className="col-span-1">Actions</div>
            </div>

            {/* Table Body */}
            <div className="divide-y divide-border">
              {users?.map((user) => (
                <div key={user?.id} className="grid grid-cols-12 gap-4 p-4 hover:bg-muted/30 transition-colors duration-200">
                  <div className="col-span-4 flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-full overflow-hidden bg-muted flex-shrink-0">
                      <img 
                        src={user?.avatar} 
                        alt={user?.name}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.target.src = '/assets/images/no_image.png';
                        }}
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="font-medium text-foreground truncate">{user?.name}</div>
                      <div className="text-sm text-muted-foreground truncate">{user?.email}</div>
                    </div>
                  </div>
                  
                  <div className="col-span-2 flex items-center">
                    <span className={`text-xs px-2 py-1 rounded-full border ${getRoleColor(user?.role)}`}>
                      {user?.role}
                    </span>
                  </div>
                  
                  <div className="col-span-2 flex items-center">
                    <span className={`text-xs px-2 py-1 rounded-full border ${getStatusColor(user?.status)}`}>
                      {user?.status}
                    </span>
                  </div>
                  
                  <div className="col-span-2 flex items-center">
                    <span className="text-sm text-muted-foreground font-mono">{user?.lastLogin}</span>
                  </div>
                  
                  <div className="col-span-1 flex items-center">
                    <span className="text-sm font-medium text-foreground">{user?.articles}</span>
                  </div>
                  
                  <div className="col-span-1 flex items-center space-x-1">
                    <Button variant="ghost" size="sm" iconName="Edit" />
                    <Button variant="ghost" size="sm" iconName="MoreHorizontal" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Pagination */}
        <div className="p-4 border-t border-border">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">
              Showing 1-6 of 1,247 users
            </span>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm" iconName="ChevronLeft" disabled>
                Previous
              </Button>
              <Button variant="outline" size="sm">1</Button>
              <Button variant="outline" size="sm">2</Button>
              <Button variant="outline" size="sm">3</Button>
              <Button variant="outline" size="sm" iconName="ChevronRight">
                Next
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserAdministration;