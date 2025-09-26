import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Shield, Lock, Users, Smartphone } from 'lucide-react';
import Card from './Card';

const WelcomeScreen = () => {
  return (
    <div className="flex-1 flex flex-col items-center justify-center py-8">
      <div className="text-center mb-8">
        <div className="flex items-center justify-center mb-4">
          <Shield className="h-16 w-16 text-primary mr-2" />
          <h1 className="display text-text-primary">RightGuard</h1>
        </div>
        <p className="body text-text-secondary max-w-md mx-auto">
          Your rights, simplified and verifiable, in your pocket.
        </p>
      </div>

      <div className="w-full max-w-md mb-8">
        <Card className="text-center">
          <h2 className="heading2 text-text-primary mb-4">Get Started</h2>
          <p className="caption mb-6">
            Connect your wallet to access personalized legal rights information for your state.
          </p>
          <ConnectButton />
        </Card>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-2xl">
        <Card className="text-center">
          <Lock className="h-8 w-8 text-accent mx-auto mb-3" />
          <h3 className="heading2 text-text-primary mb-2">Verified</h3>
          <p className="caption">
            All content verified by legal experts and stored on-chain
          </p>
        </Card>

        <Card className="text-center">
          <Smartphone className="h-8 w-8 text-accent mx-auto mb-3" />
          <h3 className="heading2 text-text-primary mb-2">Mobile-First</h3>
          <p className="caption">
            Optimized for quick access when you need it most
          </p>
        </Card>

        <Card className="text-center">
          <Users className="h-8 w-8 text-accent mx-auto mb-3" />
          <h3 className="heading2 text-text-primary mb-2">Expert Network</h3>
          <p className="caption">
            Content from verified attorneys and legal organizations
          </p>
        </Card>

        <Card className="text-center">
          <Shield className="h-8 w-8 text-accent mx-auto mb-3" />
          <h3 className="heading2 text-text-primary mb-2">Your Rights</h3>
          <p className="caption">
            Know your rights in any situation, anytime, anywhere
          </p>
        </Card>
      </div>
    </div>
  );
};

export default WelcomeScreen;