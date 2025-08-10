import React, { useState } from 'react';

import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import { Checkbox } from '../../../components/ui/Checkbox';

const AuthenticationCard = ({ onAuthenticated }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    fullName: '',
    referralCode: '',
    agreeToTerms: false
  });
  const [errors, setErrors] = useState({});

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e?.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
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
    
    if (!formData?.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/?.test(formData?.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    
    if (!formData?.password) {
      newErrors.password = 'Password is required';
    } else if (formData?.password?.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    
    if (!isLogin) {
      if (!formData?.fullName) {
        newErrors.fullName = 'Full name is required';
      }
      
      if (!formData?.confirmPassword) {
        newErrors.confirmPassword = 'Please confirm your password';
      } else if (formData?.password !== formData?.confirmPassword) {
        newErrors.confirmPassword = 'Passwords do not match';
      }
      
      if (!formData?.agreeToTerms) {
        newErrors.agreeToTerms = 'You must agree to the terms and conditions';
      }
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleEmailAuth = async (e) => {
    e?.preventDefault();
    
    if (!validateForm()) return;
    
    setIsLoading(true);
    
    // Mock authentication with credentials validation
    setTimeout(() => {
      const mockCredentials = {
        email: 'demo@mariscoin.com',
        password: 'demo123'
      };
      
      if (isLogin && (formData?.email !== mockCredentials?.email || formData?.password !== mockCredentials?.password)) {
        setErrors({ 
          email: 'Invalid email or password. Use demo@mariscoin.com / demo123' 
        });
        setIsLoading(false);
        return;
      }
      
      onAuthenticated({
        method: 'email',
        user: {
          name: formData?.fullName || formData?.email?.split('@')?.[0],
          email: formData?.email,
          avatar: null,
          joinedDate: new Date()?.toISOString()
        }
      });
      setIsLoading(false);
    }, 2000);
  };

  const handleSocialAuth = async (provider) => {
    setIsLoading(true);
    
    setTimeout(() => {
      onAuthenticated({
        method: 'social',
        provider,
        user: {
          name: `${provider} User`,
          email: `user@${provider?.toLowerCase()}.com`,
          avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${provider}`,
          joinedDate: new Date()?.toISOString()
        }
      });
      setIsLoading(false);
    }, 2000);
  };

  const handleWalletConnect = async () => {
    setIsLoading(true);
    
    setTimeout(() => {
      onAuthenticated({
        method: 'wallet',
        user: {
          name: 'MetaMask User',
          email: null,
          wallet: '0x1234...5678',
          avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=wallet`,
          joinedDate: new Date()?.toISOString()
        }
      });
      setIsLoading(false);
    }, 2000);
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="bg-card rounded-2xl border border-border shadow-elevation-2 overflow-hidden">
        {/* Tab Navigation */}
        <div className="flex bg-muted">
          <button
            onClick={() => setIsLogin(true)}
            className={`flex-1 py-4 px-6 text-sm font-medium transition-smooth ${
              isLogin
                ? 'bg-card text-foreground shadow-sm'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            Login
          </button>
          <button
            onClick={() => setIsLogin(false)}
            className={`flex-1 py-4 px-6 text-sm font-medium transition-smooth ${
              !isLogin
                ? 'bg-card text-foreground shadow-sm'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            Register
          </button>
        </div>

        {/* Form Content */}
        <div className="p-6">
          <form onSubmit={handleEmailAuth} className="space-y-4">
            {!isLogin && (
              <Input
                label="Full Name"
                type="text"
                name="fullName"
                value={formData?.fullName}
                onChange={handleInputChange}
                placeholder="Enter your full name"
                error={errors?.fullName}
                required
              />
            )}
            
            <Input
              label="Email Address"
              type="email"
              name="email"
              value={formData?.email}
              onChange={handleInputChange}
              placeholder="Enter your email address"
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
            
            {!isLogin && (
              <>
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
                
                <Input
                  label="Referral Code (Optional)"
                  type="text"
                  name="referralCode"
                  value={formData?.referralCode}
                  onChange={handleInputChange}
                  placeholder="Enter referral code if you have one"
                  description="Get bonus tokens with a valid referral code"
                />
                
                <Checkbox
                  label="I agree to the Terms of Service and Privacy Policy"
                  name="agreeToTerms"
                  checked={formData?.agreeToTerms}
                  onChange={handleInputChange}
                  error={errors?.agreeToTerms}
                  required
                />
              </>
            )}
            
            <Button
              type="submit"
              variant="default"
              fullWidth
              loading={isLoading}
              className="mt-6"
            >
              {isLogin ? 'Sign In' : 'Create Account'}
            </Button>
          </form>

          {isLogin && (
            <div className="text-center mt-4">
              <button className="text-sm text-primary hover:underline">
                Forgot your password?
              </button>
            </div>
          )}

          {/* Divider */}
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border"></div>
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-card px-2 text-muted-foreground">Or continue with</span>
            </div>
          </div>

          {/* Social Authentication */}
          <div className="space-y-3">
            <Button
              onClick={() => handleSocialAuth('Google')}
              variant="outline"
              fullWidth
              loading={isLoading}
              iconName="Chrome"
              iconPosition="left"
            >
              Continue with Google
            </Button>
            
            <Button
              onClick={handleWalletConnect}
              variant="outline"
              fullWidth
              loading={isLoading}
              iconName="Wallet"
              iconPosition="left"
            >
              Connect MetaMask
            </Button>
            
            <Button
              onClick={() => handleSocialAuth('Telegram')}
              variant="outline"
              fullWidth
              loading={isLoading}
              iconName="MessageCircle"
              iconPosition="left"
            >
              Continue with Telegram
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthenticationCard;