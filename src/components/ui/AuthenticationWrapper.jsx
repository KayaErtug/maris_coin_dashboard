import React, { useState, useEffect } from 'react';
import Icon from '../AppIcon';
import Button from './Button';
import Input from './Input';

const AuthenticationWrapper = ({ onAuthenticated, isLoading = false }) => {
  const [authMethod, setAuthMethod] = useState('email'); // 'email', 'wallet', 'social'
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    name: ''
  });
  const [isSignUp, setIsSignUp] = useState(false);
  const [errors, setErrors] = useState({});
  const [isConnecting, setIsConnecting] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e?.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors?.[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (authMethod === 'email') {
      if (!formData?.email) {
        newErrors.email = 'Email is required';
      } else if (!/\S+@\S+\.\S+/?.test(formData?.email)) {
        newErrors.email = 'Please enter a valid email';
      }
      
      if (!formData?.password) {
        newErrors.password = 'Password is required';
      } else if (formData?.password?.length < 6) {
        newErrors.password = 'Password must be at least 6 characters';
      }
      
      if (isSignUp) {
        if (!formData?.name) {
          newErrors.name = 'Name is required';
        }
        
        if (formData?.password !== formData?.confirmPassword) {
          newErrors.confirmPassword = 'Passwords do not match';
        }
      }
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleEmailAuth = async (e) => {
    e?.preventDefault();
    
    if (!validateForm()) return;
    
    setIsConnecting(true);
    
    // Simulate authentication
    setTimeout(() => {
      onAuthenticated({
        method: 'email',
        user: {
          name: formData?.name || formData?.email?.split('@')?.[0],
          email: formData?.email,
          avatar: null
        }
      });
      setIsConnecting(false);
    }, 2000);
  };

  const handleWalletConnect = async (walletType) => {
    setIsConnecting(true);
    
    // Simulate wallet connection
    setTimeout(() => {
      onAuthenticated({
        method: 'wallet',
        walletType,
        user: {
          name: `${walletType} User`,
          email: null,
          wallet: '0x1234...5678',
          avatar: null
        }
      });
      setIsConnecting(false);
    }, 2000);
  };

  const handleSocialAuth = async (provider) => {
    setIsConnecting(true);
    
    // Simulate social authentication
    setTimeout(() => {
      onAuthenticated({
        method: 'social',
        provider,
        user: {
          name: `${provider} User`,
          email: `user@${provider?.toLowerCase()}.com`,
          avatar: null
        }
      });
      setIsConnecting(false);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo and Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center">
              <Icon name="Coins" size={24} color="white" />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Maris Coin
            </span>
          </div>
          <h1 className="text-2xl font-bold text-foreground mb-2">
            Welcome to the Future
          </h1>
          <p className="text-muted-foreground">
            Join the exclusive Maris Coin airdrop launching May 2026
          </p>
        </div>

        {/* Authentication Card */}
        <div className="bg-card rounded-xl border border-border shadow-elevation-2 p-6">
          {/* Auth Method Tabs */}
          <div className="flex space-x-1 bg-muted rounded-lg p-1 mb-6">
            <button
              onClick={() => setAuthMethod('email')}
              className={`flex-1 py-2 px-3 rounded-md text-sm font-medium transition-smooth ${
                authMethod === 'email' ?'bg-background text-foreground shadow-sm' :'text-muted-foreground hover:text-foreground'
              }`}
            >
              Email
            </button>
            <button
              onClick={() => setAuthMethod('wallet')}
              className={`flex-1 py-2 px-3 rounded-md text-sm font-medium transition-smooth ${
                authMethod === 'wallet'
                  ? 'bg-background text-foreground shadow-sm' :'text-muted-foreground hover:text-foreground'
              }`}
            >
              Wallet
            </button>
            <button
              onClick={() => setAuthMethod('social')}
              className={`flex-1 py-2 px-3 rounded-md text-sm font-medium transition-smooth ${
                authMethod === 'social' ?'bg-background text-foreground shadow-sm' :'text-muted-foreground hover:text-foreground'
              }`}
            >
              Social
            </button>
          </div>

          {/* Email Authentication */}
          {authMethod === 'email' && (
            <form onSubmit={handleEmailAuth} className="space-y-4">
              {isSignUp && (
                <Input
                  label="Full Name"
                  type="text"
                  name="name"
                  value={formData?.name}
                  onChange={handleInputChange}
                  placeholder="Enter your full name"
                  error={errors?.name}
                  required
                />
              )}
              
              <Input
                label="Email Address"
                type="email"
                name="email"
                value={formData?.email}
                onChange={handleInputChange}
                placeholder="Enter your email"
                error={errors?.email}
                required
              />
              
              <Input
                label="Password"
                type="password"
                name="password"
                value={formData?.password}
                onChange={handleInputChange}
                placeholder="Enter your password"
                error={errors?.password}
                required
              />
              
              {isSignUp && (
                <Input
                  label="Confirm Password"
                  type="password"
                  name="confirmPassword"
                  value={formData?.confirmPassword}
                  onChange={handleInputChange}
                  placeholder="Confirm your password"
                  error={errors?.confirmPassword}
                  required
                />
              )}
              
              <Button
                type="submit"
                variant="default"
                fullWidth
                loading={isConnecting}
                className="mt-6"
              >
                {isSignUp ? 'Create Account' : 'Sign In'}
              </Button>
              
              <div className="text-center">
                <button
                  type="button"
                  onClick={() => setIsSignUp(!isSignUp)}
                  className="text-sm text-primary hover:underline"
                >
                  {isSignUp ? 'Already have an account? Sign in' : 'Need an account? Sign up'}
                </button>
              </div>
            </form>
          )}

          {/* Wallet Authentication */}
          {authMethod === 'wallet' && (
            <div className="space-y-3">
              <Button
                onClick={() => handleWalletConnect('MetaMask')}
                variant="outline"
                fullWidth
                loading={isConnecting}
                iconName="Wallet"
                iconPosition="left"
              >
                Connect MetaMask
              </Button>
              
              <Button
                onClick={() => handleWalletConnect('WalletConnect')}
                variant="outline"
                fullWidth
                loading={isConnecting}
                iconName="Link"
                iconPosition="left"
              >
                WalletConnect
              </Button>
              
              <Button
                onClick={() => handleWalletConnect('Coinbase')}
                variant="outline"
                fullWidth
                loading={isConnecting}
                iconName="Coins"
                iconPosition="left"
              >
                Coinbase Wallet
              </Button>
            </div>
          )}

          {/* Social Authentication */}
          {authMethod === 'social' && (
            <div className="space-y-3">
              <Button
                onClick={() => handleSocialAuth('Google')}
                variant="outline"
                fullWidth
                loading={isConnecting}
                iconName="Chrome"
                iconPosition="left"
              >
                Continue with Google
              </Button>
              
              <Button
                onClick={() => handleSocialAuth('Twitter')}
                variant="outline"
                fullWidth
                loading={isConnecting}
                iconName="Twitter"
                iconPosition="left"
              >
                Continue with Twitter
              </Button>
              
              <Button
                onClick={() => handleSocialAuth('Discord')}
                variant="outline"
                fullWidth
                loading={isConnecting}
                iconName="MessageCircle"
                iconPosition="left"
              >
                Continue with Discord
              </Button>
            </div>
          )}

          {/* Terms and Privacy */}
          <div className="mt-6 pt-6 border-t border-border">
            <p className="text-xs text-muted-foreground text-center">
              By continuing, you agree to our{' '}
              <a href="#" className="text-primary hover:underline">Terms of Service</a>
              {' '}and{' '}
              <a href="#" className="text-primary hover:underline">Privacy Policy</a>
            </p>
          </div>
        </div>

        {/* Launch Info */}
        <div className="mt-6 text-center">
          <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-full px-4 py-2">
            <Icon name="Rocket" size={16} className="text-primary" />
            <span className="text-sm font-medium text-foreground">
              Token Launch: May 2026
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthenticationWrapper;