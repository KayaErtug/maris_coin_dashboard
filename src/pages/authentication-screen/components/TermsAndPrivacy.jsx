import React from 'react';

const TermsAndPrivacy = () => {
  return (
    <div className="mt-6 pt-6 border-t border-border">
      <p className="text-xs text-muted-foreground text-center leading-relaxed">
        By continuing, you agree to our{' '}
        <button className="text-primary hover:underline font-medium">
          Terms of Service
        </button>
        {' '}and{' '}
        <button className="text-primary hover:underline font-medium">
          Privacy Policy
        </button>
        . We protect your data and respect your privacy.
      </p>
      
      <div className="mt-3 text-center">
        <p className="text-xs text-muted-foreground">
          Questions? Contact us at{' '}
          <button className="text-primary hover:underline font-medium">
            support@mariscoin.com
          </button>
        </p>
      </div>
    </div>
  );
};

export default TermsAndPrivacy;