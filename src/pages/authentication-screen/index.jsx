import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthenticationCard from './components/AuthenticationCard';
import BrandHeader from './components/BrandHeader';
import BackgroundGraphics from './components/BackgroundGraphics';
import SecurityBadges from './components/SecurityBadges';
import TermsAndPrivacy from './components/TermsAndPrivacy';

const AuthenticationScreen = () => {
  const navigate = useNavigate();
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    // Check if user is already authenticated
    const authData = localStorage.getItem('maris-auth');
    if (authData) {
      navigate('/dashboard-overview');
    }
  }, [navigate]);

  const handleAuthenticated = (authData) => {
    // Store authentication data
    localStorage.setItem('maris-auth', JSON.stringify(authData));
    localStorage.setItem('maris-user', JSON.stringify(authData?.user));
    
    setIsAuthenticated(true);
    
    // Redirect to dashboard with smooth transition
    setTimeout(() => {
      navigate('/dashboard-overview');
    }, 500);
  };

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Background Graphics */}
      <BackgroundGraphics />
      
      {/* Main Content */}
      <div className="relative z-10 min-h-screen flex flex-col justify-center p-4 sm:p-6 lg:p-8">
        <div className="w-full max-w-md mx-auto">
          {/* Brand Header */}
          <BrandHeader />
          
          {/* Authentication Card */}
          <div className="relative">
            <AuthenticationCard onAuthenticated={handleAuthenticated} />
            
            {/* Terms and Privacy */}
            <TermsAndPrivacy />
            
            {/* Security Badges */}
            <SecurityBadges />
          </div>
          
          {/* Additional Info */}
          <div className="mt-8 text-center">
            <div className="bg-gradient-to-r from-primary/5 to-secondary/5 rounded-xl p-4 border border-border/50">
              <h3 className="text-sm font-semibold text-foreground mb-2">
                Early Access Benefits
              </h3>
              <ul className="text-xs text-muted-foreground space-y-1">
                <li>• Exclusive airdrop tokens</li>
                <li>• Referral bonus rewards</li>
                <li>• Priority access to features</li>
                <li>• Community governance rights</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      
      {/* Success Animation Overlay */}
      {isAuthenticated && (
        <div className="fixed inset-0 bg-background/80 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-card rounded-2xl p-8 shadow-elevation-2 text-center animate-fade-in">
            <div className="w-16 h-16 bg-gradient-to-br from-success to-primary rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">
              Welcome to Maris Coin!
            </h3>
            <p className="text-sm text-muted-foreground">
              Redirecting to your dashboard...
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default AuthenticationScreen;