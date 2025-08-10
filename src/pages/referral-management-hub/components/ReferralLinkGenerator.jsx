import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ReferralLinkGenerator = ({ referralCode, onShare }) => {
  const [copied, setCopied] = useState(false);
  const [showQR, setShowQR] = useState(false);
  
  const referralLink = `https://mariscoin.app/join?ref=${referralCode}`;
  
  const handleCopyLink = async () => {
    try {
      await navigator.clipboard?.writeText(referralLink);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy link:', err);
    }
  };

  const handleSocialShare = (platform) => {
    const message = `🚀 Join me on Maris Coin and earn exclusive tokens before the May 2026 launch! Use my referral link to get started: ${referralLink}`;
    
    const shareUrls = {
      twitter: `https://twitter.com/intent/tweet?text=${encodeURIComponent(message)}`,
      telegram: `https://t.me/share/url?url=${encodeURIComponent(referralLink)}&text=${encodeURIComponent('Join Maris Coin with my referral link!')}`,
      whatsapp: `https://wa.me/?text=${encodeURIComponent(message)}`,
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(referralLink)}`
    };

    if (shareUrls?.[platform]) {
      window.open(shareUrls?.[platform], '_blank', 'width=600,height=400');
      onShare?.(platform);
    }
  };

  return (
    <div className="bg-card rounded-xl border border-border p-6 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-foreground">Your Referral Link</h3>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setShowQR(!showQR)}
          className="w-8 h-8"
        >
          <Icon name="QrCode" size={16} />
        </Button>
      </div>

      {/* Referral Link Display */}
      <div className="flex items-center space-x-2 p-3 bg-muted rounded-lg">
        <div className="flex-1 min-w-0">
          <p className="text-sm font-mono text-foreground truncate">
            {referralLink}
          </p>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={handleCopyLink}
          iconName={copied ? "Check" : "Copy"}
          iconPosition="left"
          className="shrink-0"
        >
          {copied ? 'Copied!' : 'Copy'}
        </Button>
      </div>

      {/* QR Code Display */}
      {showQR && (
        <div className="flex justify-center p-4 bg-white rounded-lg border">
          <div className="w-32 h-32 bg-gray-200 rounded-lg flex items-center justify-center">
            <div className="text-center">
              <Icon name="QrCode" size={48} className="text-gray-400 mx-auto mb-2" />
              <p className="text-xs text-gray-500">QR Code</p>
            </div>
          </div>
        </div>
      )}

      {/* Social Sharing Buttons */}
      <div className="space-y-3">
        <h4 className="text-sm font-medium text-foreground">Share on Social Media</h4>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => handleSocialShare('twitter')}
            iconName="Twitter"
            iconPosition="left"
            className="justify-start"
          >
            Twitter
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => handleSocialShare('telegram')}
            iconName="Send"
            iconPosition="left"
            className="justify-start"
          >
            Telegram
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => handleSocialShare('whatsapp')}
            iconName="MessageCircle"
            iconPosition="left"
            className="justify-start"
          >
            WhatsApp
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => handleSocialShare('facebook')}
            iconName="Facebook"
            iconPosition="left"
            className="justify-start"
          >
            Facebook
          </Button>
        </div>
      </div>

      {/* Referral Code Display */}
      <div className="pt-4 border-t border-border">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-foreground">Your Referral Code</p>
            <p className="text-xs text-muted-foreground">Share this code directly with friends</p>
          </div>
          <div className="text-right">
            <p className="text-lg font-bold font-mono text-primary">{referralCode}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReferralLinkGenerator;