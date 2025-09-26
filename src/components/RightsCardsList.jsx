import React from 'react';
import { ArrowLeft, FileText, Play, Crown, Lock } from 'lucide-react';
import Button from './Button';
import Card from './Card';

const RightsCardsList = ({ 
  state, 
  category, 
  cards, 
  scenarios,
  onCardSelect, 
  onScenarioAccess,
  onBack,
  isSubscribed 
}) => {
  return (
    <div className="py-8">
      <div className="flex items-center mb-6">
        <Button variant="outline" size="sm" onClick={onBack} className="mr-4">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back
        </Button>
        <div>
          <h1 className="heading1 text-text-primary">{category}</h1>
          <p className="caption">{state}</p>
        </div>
      </div>

      {/* Rights Cards Section */}
      <div className="mb-8">
        <h2 className="heading2 text-text-primary mb-4 flex items-center">
          <FileText className="h-5 w-5 mr-2 text-accent" />
          Rights Cards
        </h2>
        <div className="space-y-4">
          {cards.map((card) => (
            <Card
              key={card.cardId}
              interactive
              onClick={() => onCardSelect(card)}
              className="group"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="heading2 text-text-primary mb-2 group-hover:text-primary transition-colors">
                    {card.title}
                  </h3>
                  <p className="caption mb-3">{card.summary}</p>
                  <div className="flex items-center space-x-4">
                    <span className="text-xs px-2 py-1 bg-success/20 text-success rounded-full">
                      Verified
                    </span>
                    <span className="text-xs text-text-secondary">
                      Updated {card.lastUpdated}
                    </span>
                  </div>
                </div>
                <div className="ml-4">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Scenario Simulations Section */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="heading2 text-text-primary flex items-center">
            <Play className="h-5 w-5 mr-2 text-accent" />
            Interactive Scenarios
          </h2>
          {!isSubscribed && (
            <div className="flex items-center text-accent">
              <Crown className="h-4 w-4 mr-1" />
              <span className="text-sm">Premium</span>
            </div>
          )}
        </div>
        <div className="space-y-4">
          {scenarios.map((scenario) => (
            <Card
              key={scenario.scenarioId}
              interactive={isSubscribed}
              onClick={() => onScenarioAccess(scenario)}
              className={`group relative ${!isSubscribed ? 'opacity-75' : ''}`}
            >
              {!isSubscribed && (
                <div className="absolute top-2 right-2">
                  <Lock className="h-4 w-4 text-accent" />
                </div>
              )}
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="heading2 text-text-primary mb-2 group-hover:text-primary transition-colors">
                    {scenario.title}
                  </h3>
                  <p className="caption mb-3">{scenario.description}</p>
                  <div className="flex items-center space-x-4">
                    <span className="text-xs px-2 py-1 bg-primary/20 text-primary rounded-full">
                      Interactive
                    </span>
                    <span className="text-xs text-text-secondary">
                      {scenario.estimatedTime} min
                    </span>
                  </div>
                </div>
                <div className="ml-4 flex items-center">
                  <Play className="h-5 w-5 text-accent" />
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {!isSubscribed && (
        <Card className="bg-primary/10 border border-primary/20">
          <div className="text-center">
            <Crown className="h-8 w-8 text-primary mx-auto mb-3" />
            <h3 className="heading2 text-text-primary mb-2">Unlock Premium Features</h3>
            <p className="caption mb-4">
              Get access to interactive scenarios, legal consultation referrals, and advanced features
            </p>
            <p className="text-sm text-accent mb-4">$5/month</p>
            <Button variant="primary">Subscribe Now</Button>
          </div>
        </Card>
      )}
    </div>
  );
};

export default RightsCardsList;