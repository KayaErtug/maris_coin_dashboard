import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ReferralMilestones = ({ currentReferrals, milestones, onClaimReward }) => {
  const getMilestoneStatus = (milestone) => {
    if (currentReferrals >= milestone?.target) {
      return milestone?.claimed ? 'claimed' : 'claimable';
    }
    return 'locked';
  };

  const getProgressPercentage = (milestone) => {
    return Math.min((currentReferrals / milestone?.target) * 100, 100);
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'claimed':
        return 'CheckCircle';
      case 'claimable':
        return 'Gift';
      default:
        return 'Lock';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'claimed':
        return 'text-success';
      case 'claimable':
        return 'text-warning';
      default:
        return 'text-muted-foreground';
    }
  };

  return (
    <div className="bg-card rounded-xl border border-border p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Referral Milestones</h3>
          <p className="text-sm text-muted-foreground">
            Earn bonus rewards for reaching referral goals
          </p>
        </div>
        <div className="text-right">
          <p className="text-2xl font-bold text-primary">{currentReferrals}</p>
          <p className="text-xs text-muted-foreground">Total Referrals</p>
        </div>
      </div>
      {/* Milestones List */}
      <div className="space-y-4">
        {milestones?.map((milestone, index) => {
          const status = getMilestoneStatus(milestone);
          const progress = getProgressPercentage(milestone);
          
          return (
            <div
              key={milestone?.id}
              className={`relative p-4 rounded-lg border transition-smooth ${
                status === 'claimable' ?'border-warning bg-warning/5'
                  : status === 'claimed' ?'border-success bg-success/5' :'border-border bg-muted/20'
              }`}
            >
              {/* Milestone Header */}
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    status === 'claimable' ?'bg-warning text-warning-foreground'
                      : status === 'claimed' ?'bg-success text-success-foreground' :'bg-muted text-muted-foreground'
                  }`}>
                    <Icon name={getStatusIcon(status)} size={20} />
                  </div>
                  
                  <div>
                    <h4 className="text-sm font-semibold text-foreground">
                      {milestone?.title}
                    </h4>
                    <p className="text-xs text-muted-foreground">
                      Refer {milestone?.target} users
                    </p>
                  </div>
                </div>
                
                {status === 'claimable' && (
                  <Button
                    variant="default"
                    size="sm"
                    onClick={() => onClaimReward?.(milestone)}
                    iconName="Gift"
                    iconPosition="left"
                  >
                    Claim
                  </Button>
                )}
                
                {status === 'claimed' && (
                  <div className="flex items-center space-x-1 text-success text-sm">
                    <Icon name="CheckCircle" size={16} />
                    <span>Claimed</span>
                  </div>
                )}
              </div>
              {/* Progress Bar */}
              <div className="mb-3">
                <div className="flex items-center justify-between text-xs text-muted-foreground mb-1">
                  <span>Progress</span>
                  <span>{currentReferrals}/{milestone?.target}</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div
                    className={`h-2 rounded-full transition-all duration-500 ${
                      status === 'claimed' ?'bg-success'
                        : status === 'claimable' ?'bg-warning' :'bg-primary'
                    }`}
                    style={{ width: `${progress}%` }}
                  ></div>
                </div>
              </div>
              {/* Rewards */}
              <div className="space-y-2">
                <p className="text-xs font-medium text-foreground">Rewards:</p>
                <div className="flex flex-wrap gap-2">
                  {milestone?.rewards?.map((reward, rewardIndex) => (
                    <div
                      key={rewardIndex}
                      className="flex items-center space-x-1 px-2 py-1 bg-background rounded-full text-xs"
                    >
                      <Icon name={reward?.icon} size={12} className="text-primary" />
                      <span className="text-foreground">{reward?.amount} {reward?.type}</span>
                    </div>
                  ))}
                </div>
              </div>
              {/* Achievement Badge */}
              {status === 'claimed' && (
                <div className="absolute top-2 right-2">
                  <div className="w-6 h-6 bg-success rounded-full flex items-center justify-center">
                    <Icon name="Crown" size={12} color="white" />
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
      {/* Next Milestone Preview */}
      <div className="mt-6 pt-4 border-t border-border">
        <div className="text-center">
          <p className="text-sm text-muted-foreground mb-2">
            Next milestone in {milestones?.find(m => currentReferrals < m?.target)?.target - currentReferrals || 0} referrals
          </p>
          <div className="flex items-center justify-center space-x-2">
            <Icon name="Target" size={16} className="text-primary" />
            <span className="text-sm font-medium text-foreground">
              Keep sharing to unlock more rewards!
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReferralMilestones;