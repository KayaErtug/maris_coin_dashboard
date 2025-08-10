import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ReferralTreeVisualization = ({ treeData, onNodeClick }) => {
  const [expandedLevels, setExpandedLevels] = useState(new Set([0, 1]));
  const [selectedNode, setSelectedNode] = useState(null);

  const toggleLevel = (level) => {
    const newExpanded = new Set(expandedLevels);
    if (newExpanded?.has(level)) {
      newExpanded?.delete(level);
    } else {
      newExpanded?.add(level);
    }
    setExpandedLevels(newExpanded);
  };

  const handleNodeClick = (node) => {
    setSelectedNode(node);
    onNodeClick?.(node);
  };

  const renderNode = (node, level = 0, isLast = false, parentConnector = '') => {
    const isExpanded = expandedLevels?.has(level);
    const hasChildren = node?.children && node?.children?.length > 0;
    const isSelected = selectedNode?.id === node?.id;

    return (
      <div key={node?.id} className="relative">
        {/* Node */}
        <div className="flex items-center space-x-2 mb-2">
          {/* Level Connector */}
          {level > 0 && (
            <div className="flex items-center">
              <div className="w-6 h-px bg-border"></div>
            </div>
          )}
          
          {/* Expand/Collapse Button */}
          {hasChildren && (
            <Button
              variant="ghost"
              size="icon"
              onClick={() => toggleLevel(level + 1)}
              className="w-6 h-6 shrink-0"
            >
              <Icon 
                name={isExpanded ? "ChevronDown" : "ChevronRight"} 
                size={12} 
              />
            </Button>
          )}
          
          {/* Node Content */}
          <div
            onClick={() => handleNodeClick(node)}
            className={`flex items-center space-x-3 p-3 rounded-lg border cursor-pointer transition-smooth ${
              isSelected
                ? 'border-primary bg-primary/5' :'border-border bg-card hover:border-primary/50 hover:bg-muted/50'
            }`}
          >
            {/* Avatar */}
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center shrink-0">
              <span className="text-white text-xs font-medium">
                {node?.name?.charAt(0)}
              </span>
            </div>
            
            {/* User Info */}
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground truncate">
                {node?.name}
              </p>
              <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                <span>Level {level + 1}</span>
                <span>•</span>
                <span>{node?.tokensEarned} tokens</span>
                {node?.isActive && (
                  <>
                    <span>•</span>
                    <div className="flex items-center space-x-1">
                      <div className="w-2 h-2 bg-success rounded-full"></div>
                      <span>Active</span>
                    </div>
                  </>
                )}
              </div>
            </div>
            
            {/* Stats */}
            <div className="text-right shrink-0">
              {hasChildren && (
                <p className="text-xs text-muted-foreground">
                  {node?.children?.length} referral{node?.children?.length !== 1 ? 's' : ''}
                </p>
              )}
            </div>
          </div>
        </div>
        {/* Children */}
        {hasChildren && isExpanded && (
          <div className="ml-8 border-l border-border pl-4">
            {node?.children?.map((child, index) => 
              renderNode(child, level + 1, index === node?.children?.length - 1)
            )}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="bg-card rounded-xl border border-border p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Referral Network Tree</h3>
          <p className="text-sm text-muted-foreground">
            Explore your multi-level referral structure
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setExpandedLevels(new Set([0, 1, 2, 3]))}
            iconName="Maximize2"
            iconPosition="left"
          >
            Expand All
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setExpandedLevels(new Set([0]))}
            iconName="Minimize2"
            iconPosition="left"
          >
            Collapse
          </Button>
        </div>
      </div>

      {/* Tree Visualization */}
      <div className="space-y-2 max-h-96 overflow-y-auto">
        {treeData ? renderNode(treeData) : (
          <div className="text-center py-8">
            <Icon name="Users" size={48} className="text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">No referrals yet</p>
            <p className="text-sm text-muted-foreground mt-1">
              Start sharing your referral link to build your network
            </p>
          </div>
        )}
      </div>

      {/* Legend */}
      <div className="mt-6 pt-4 border-t border-border">
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-1">
              <div className="w-2 h-2 bg-success rounded-full"></div>
              <span>Active User</span>
            </div>
            <div className="flex items-center space-x-1">
              <div className="w-2 h-2 bg-primary rounded-full"></div>
              <span>Selected</span>
            </div>
          </div>
          <span>Click nodes to view details</span>
        </div>
      </div>
    </div>
  );
};

export default ReferralTreeVisualization;