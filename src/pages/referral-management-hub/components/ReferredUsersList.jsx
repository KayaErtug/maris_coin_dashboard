import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const ReferredUsersList = ({ users, onUserClick }) => {
  const [sortBy, setSortBy] = useState('joinDate');
  const [filterBy, setFilterBy] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const sortOptions = [
    { value: 'joinDate', label: 'Join Date' },
    { value: 'tokensEarned', label: 'Tokens Earned' },
    { value: 'name', label: 'Name' },
    { value: 'level', label: 'Referral Level' }
  ];

  const filterOptions = [
    { value: 'all', label: 'All Users' },
    { value: 'active', label: 'Active Users' },
    { value: 'inactive', label: 'Inactive Users' },
    { value: 'level1', label: 'Level 1 Only' },
    { value: 'level2+', label: 'Level 2+' }
  ];

  const filteredAndSortedUsers = users?.filter(user => {
      if (searchTerm && !user?.name?.toLowerCase()?.includes(searchTerm?.toLowerCase())) {
        return false;
      }
      
      switch (filterBy) {
        case 'active':
          return user?.isActive;
        case 'inactive':
          return !user?.isActive;
        case 'level1':
          return user?.level === 1;
        case 'level2+':
          return user?.level > 1;
        default:
          return true;
      }
    })?.sort((a, b) => {
      switch (sortBy) {
        case 'joinDate':
          return new Date(b.joinDate) - new Date(a.joinDate);
        case 'tokensEarned':
          return b?.tokensEarned - a?.tokensEarned;
        case 'name':
          return a?.name?.localeCompare(b?.name);
        case 'level':
          return a?.level - b?.level;
        default:
          return 0;
      }
    });

  const formatDate = (dateString) => {
    return new Date(dateString)?.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const getStatusColor = (isActive) => {
    return isActive ? 'text-success' : 'text-muted-foreground';
  };

  return (
    <div className="bg-card rounded-xl border border-border p-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Referred Users</h3>
          <p className="text-sm text-muted-foreground">
            {filteredAndSortedUsers?.length} of {users?.length} users
          </p>
        </div>
        
        {/* Search and Filters */}
        <div className="flex flex-col sm:flex-row gap-2">
          <div className="relative">
            <Icon 
              name="Search" 
              size={16} 
              className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" 
            />
            <input
              type="text"
              placeholder="Search users..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e?.target?.value)}
              className="pl-9 pr-3 py-2 text-sm border border-border rounded-lg bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>
          
          <Select
            options={sortOptions}
            value={sortBy}
            onChange={setSortBy}
            placeholder="Sort by"
            className="w-32"
          />
          
          <Select
            options={filterOptions}
            value={filterBy}
            onChange={setFilterBy}
            placeholder="Filter"
            className="w-32"
          />
        </div>
      </div>
      {/* Users List */}
      <div className="space-y-3 max-h-96 overflow-y-auto">
        {filteredAndSortedUsers?.length > 0 ? (
          filteredAndSortedUsers?.map((user) => (
            <div
              key={user?.id}
              onClick={() => onUserClick?.(user)}
              className="flex items-center space-x-4 p-4 rounded-lg border border-border hover:border-primary/50 hover:bg-muted/50 cursor-pointer transition-smooth"
            >
              {/* Avatar */}
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center shrink-0">
                <span className="text-white text-sm font-medium">
                  {user?.name?.charAt(0)}
                </span>
              </div>
              
              {/* User Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-2 mb-1">
                  <p className="text-sm font-medium text-foreground truncate">
                    {user?.name}
                  </p>
                  <div className={`flex items-center space-x-1 ${getStatusColor(user?.isActive)}`}>
                    <div className={`w-2 h-2 rounded-full ${user?.isActive ? 'bg-success' : 'bg-muted-foreground'}`}></div>
                    <span className="text-xs">
                      {user?.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                  <span>Level {user?.level}</span>
                  <span>•</span>
                  <span>Joined {formatDate(user?.joinDate)}</span>
                  <span>•</span>
                  <span>{user?.referralsCount} referrals</span>
                </div>
              </div>
              
              {/* Earnings */}
              <div className="text-right shrink-0">
                <p className="text-sm font-semibold text-foreground">
                  {user?.tokensEarned?.toLocaleString()} tokens
                </p>
                <p className="text-xs text-muted-foreground">
                  ${user?.estimatedValue?.toFixed(2)} est.
                </p>
              </div>
              
              {/* Action */}
              <Button
                variant="ghost"
                size="icon"
                className="w-8 h-8 shrink-0"
              >
                <Icon name="ChevronRight" size={16} />
              </Button>
            </div>
          ))
        ) : (
          <div className="text-center py-8">
            <Icon name="Users" size={48} className="text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">No users found</p>
            <p className="text-sm text-muted-foreground mt-1">
              Try adjusting your search or filter criteria
            </p>
          </div>
        )}
      </div>
      {/* Summary Footer */}
      {filteredAndSortedUsers?.length > 0 && (
        <div className="mt-6 pt-4 border-t border-border">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
            <div>
              <p className="text-lg font-semibold text-foreground">
                {filteredAndSortedUsers?.reduce((sum, user) => sum + user?.tokensEarned, 0)?.toLocaleString()}
              </p>
              <p className="text-xs text-muted-foreground">Total Tokens</p>
            </div>
            <div>
              <p className="text-lg font-semibold text-foreground">
                ${filteredAndSortedUsers?.reduce((sum, user) => sum + user?.estimatedValue, 0)?.toFixed(2)}
              </p>
              <p className="text-xs text-muted-foreground">Est. Value</p>
            </div>
            <div>
              <p className="text-lg font-semibold text-foreground">
                {filteredAndSortedUsers?.filter(user => user?.isActive)?.length}
              </p>
              <p className="text-xs text-muted-foreground">Active Users</p>
            </div>
            <div>
              <p className="text-lg font-semibold text-foreground">
                {filteredAndSortedUsers?.reduce((sum, user) => sum + user?.referralsCount, 0)}
              </p>
              <p className="text-xs text-muted-foreground">Sub-referrals</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ReferredUsersList;