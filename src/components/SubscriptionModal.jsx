import React, { useState } from 'react';
import { X, Crown, Check, CreditCard } from 'lucide-react';
import Button from './Button';
import Card from './Card';
import { usePaymentContext } from '../hooks/usePaymentContext';

const SubscriptionModal = ({ onSubscribe, onClose }) => {
  const [loading, setLoading] = useState(false);
  const { createSession } = usePaymentContext();

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const handleSubscribe = async () => {
    try {
      setLoading(true);
      await createSession();
      onSubscribe();
    } catch (error) {
      console.error('Subscription error:', error);
      alert('Payment failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const features = [
    'Interactive scenario simulations',
    'Legal consultation referrals',
    'Advanced search and filtering',
    'Offline access to all content',
    'Priority customer support',
    'Early access to new features'
  ];

  return (
    <div 
      className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
      onClick={handleBackdropClick}
    >
      <Card className="max-w-md w-full animate-slide-up">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <Crown className="h-6 w-6 text-accent" />
            <h2 className="heading2 text-text-primary">RightGuard Premium</h2>
          </div>
          <Button variant="outline" size="sm" onClick={onClose}>
            <X className="h-4 w-4" />
          </Button>
        </div>

        <div className="text-center mb-6">
          <div className="text-4xl font-bold text-text-primary mb-2">$5</div>
          <div className="text-text-secondary">per month</div>
        </div>

        <div className="space-y-3 mb-6">
          {features.map((feature, index) => (
            <div key={index} className="flex items-center space-x-3">
              <Check className="h-4 w-4 text-success flex-shrink-0" />
              <span className="text-sm text-text-secondary">{feature}</span>
            </div>
          ))}
        </div>

        <div className="space-y-3">
          <Button 
            variant="primary" 
            className="w-full"
            onClick={handleSubscribe}
            loading={loading}
          >
            <CreditCard className="h-4 w-4 mr-2" />
            Subscribe with Wallet
          </Button>
          <Button variant="outline" className="w-full" onClick={onClose}>
            Maybe Later
          </Button>
        </div>

        <p className="text-xs text-text-secondary text-center mt-4">
          Cancel anytime. Payments processed securely on Base Network.
        </p>
      </Card>
    </div>
  );
};

export default SubscriptionModal;