import React from 'react';
import { ArrowLeft, Car, Home, Briefcase, Shield, Users, AlertTriangle } from 'lucide-react';
import Button from './Button';
import Card from './Card';

const CategorySelection = ({ state, categories, onCategorySelect, onBack }) => {
  const categoryIcons = {
    'Traffic Stops': Car,
    'Landlord Disputes': Home,
    'Workplace Issues': Briefcase,
    'Police Encounters': Shield,
    'Consumer Rights': Users,
    'Emergency Situations': AlertTriangle,
  };

  return (
    <div className="py-8">
      <div className="flex items-center mb-6">
        <Button variant="outline" size="sm" onClick={onBack} className="mr-4">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back
        </Button>
        <div>
          <h1 className="heading1 text-text-primary">{state}</h1>
          <p className="caption">Select a situation category</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {categories.map((category) => {
          const IconComponent = categoryIcons[category.name] || Shield;
          
          return (
            <Card
              key={category.id}
              interactive
              onClick={() => onCategorySelect(category.name)}
              className="group"
            >
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-primary/20 rounded-lg group-hover:bg-primary/30 transition-colors">
                  <IconComponent className="h-6 w-6 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="heading2 text-text-primary mb-2">{category.name}</h3>
                  <p className="caption mb-3">{category.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-accent">
                      {category.cardCount} rights cards
                    </span>
                    <span className="text-sm text-text-secondary">
                      {category.scenarioCount} scenarios
                    </span>
                  </div>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      <div className="mt-8 p-4 bg-accent/10 border border-accent/20 rounded-lg">
        <div className="flex items-start space-x-3">
          <AlertTriangle className="h-5 w-5 text-accent mt-0.5 flex-shrink-0" />
          <div>
            <p className="text-sm font-medium text-accent mb-1">Legal Disclaimer</p>
            <p className="text-sm text-text-secondary">
              This information is for educational purposes only and does not constitute legal advice. 
              Consult with a qualified attorney for specific legal matters.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CategorySelection;