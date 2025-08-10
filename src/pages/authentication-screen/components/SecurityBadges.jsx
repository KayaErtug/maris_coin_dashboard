import React from 'react';
import Icon from '../../../components/AppIcon';

const SecurityBadges = () => {
  const securityFeatures = [
    {
      icon: 'Shield',
      text: 'SSL Secured',
      description: 'End-to-end encryption'
    },
    {
      icon: 'Lock',
      text: 'Web3 Compatible',
      description: 'Blockchain security'
    },
    {
      icon: 'CheckCircle',
      text: 'Verified Platform',
      description: 'Trusted by community'
    }
  ];

  return (
    <div className="mt-8 pt-6 border-t border-border">
      <div className="flex flex-wrap justify-center gap-4">
        {securityFeatures?.map((feature, index) => (
          <div
            key={index}
            className="flex items-center space-x-2 bg-muted/50 rounded-full px-3 py-2"
          >
            <Icon 
              name={feature?.icon} 
              size={16} 
              className="text-success" 
            />
            <div className="text-center">
              <span className="text-xs font-medium text-foreground">
                {feature?.text}
              </span>
            </div>
          </div>
        ))}
      </div>
      <div className="text-center mt-4">
        <p className="text-xs text-muted-foreground">
          Your data is protected with industry-standard security measures
        </p>
      </div>
    </div>
  );
};

export default SecurityBadges;