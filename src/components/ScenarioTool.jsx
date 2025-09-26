import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle, AlertTriangle } from 'lucide-react';
import Button from './Button';
import Card from './Card';

const ScenarioTool = ({ scenario, onBack }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [choices, setChoices] = useState([]);
  const [showResults, setShowResults] = useState(false);

  const handleChoice = (choice) => {
    const newChoices = [...choices, choice];
    setChoices(newChoices);

    if (currentStep < scenario.steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setShowResults(true);
    }
  };

  const getCurrentStep = () => scenario.steps[currentStep];
  
  const getOutcome = () => {
    // Simple outcome calculation based on choices
    const positiveChoices = choices.filter(choice => choice.isPositive).length;
    const ratio = positiveChoices / choices.length;
    
    if (ratio >= 0.7) return scenario.outcomes.positive;
    if (ratio >= 0.4) return scenario.outcomes.neutral;
    return scenario.outcomes.negative;
  };

  const resetScenario = () => {
    setCurrentStep(0);
    setChoices([]);
    setShowResults(false);
  };

  if (showResults) {
    const outcome = getOutcome();
    
    return (
      <div className="py-8">
        <div className="flex items-center mb-6">
          <Button variant="outline" size="sm" onClick={onBack} className="mr-4">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <h1 className="heading1 text-text-primary">Scenario Results</h1>
        </div>

        <Card className="mb-6">
          <div className="text-center">
            <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full mb-4 ${
              outcome.type === 'positive' ? 'bg-success/20' : 
              outcome.type === 'neutral' ? 'bg-warning/20' : 'bg-danger/20'
            }`}>
              {outcome.type === 'positive' ? (
                <CheckCircle className="h-8 w-8 text-success" />
              ) : (
                <AlertTriangle className="h-8 w-8 text-warning" />
              )}
            </div>
            <h2 className="heading2 text-text-primary mb-4">{outcome.title}</h2>
            <p className="body text-text-secondary mb-6">{outcome.description}</p>
          </div>
        </Card>

        <div className="space-y-4 mb-6">
          <h3 className="heading2 text-text-primary">Recommended Next Steps:</h3>
          {outcome.nextSteps.map((step, index) => (
            <Card key={index}>
              <div className="flex items-start space-x-3">
                <span className="flex-shrink-0 w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center text-sm font-medium">
                  {index + 1}
                </span>
                <p className="body text-text-secondary">{step}</p>
              </div>
            </Card>
          ))}
        </div>

        <div className="flex space-x-4">
          <Button variant="primary" onClick={resetScenario}>
            Try Again
          </Button>
          <Button variant="outline" onClick={onBack}>
            Back to Rights Cards
          </Button>
        </div>
      </div>
    );
  }

  const step = getCurrentStep();

  return (
    <div className="py-8">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center">
          <Button variant="outline" size="sm" onClick={onBack} className="mr-4">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <div>
            <h1 className="heading1 text-text-primary">{scenario.title}</h1>
            <p className="caption">Step {currentStep + 1} of {scenario.steps.length}</p>
          </div>
        </div>
        <div className="text-right">
          <div className="w-24 bg-surface rounded-full h-2">
            <div 
              className="bg-primary h-2 rounded-full transition-all duration-300"
              style={{ width: `${((currentStep + 1) / scenario.steps.length) * 100}%` }}
            />
          </div>
        </div>
      </div>

      <Card className="mb-6">
        <h2 className="heading2 text-text-primary mb-4">{step.title}</h2>
        <p className="body text-text-secondary mb-6">{step.description}</p>
        
        {step.context && (
          <div className="p-4 bg-accent/10 border border-accent/20 rounded-lg mb-6">
            <p className="text-sm text-text-secondary">{step.context}</p>
          </div>
        )}
      </Card>

      <div className="space-y-4">
        <h3 className="heading2 text-text-primary">What would you do?</h3>
        {step.choices.map((choice, index) => (
          <Card
            key={index}
            interactive
            onClick={() => handleChoice(choice)}
            className="group"
          >
            <div className="flex items-center justify-between">
              <p className="body text-text-primary group-hover:text-primary transition-colors">
                {choice.text}
              </p>
              <ArrowRight className="h-5 w-5 text-accent opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          </Card>
        ))}
      </div>

      <div className="mt-8 p-4 bg-primary/10 border border-primary/20 rounded-lg">
        <p className="text-sm text-text-secondary">
          💡 <strong>Tip:</strong> Consider the legal implications of each choice. 
          This simulation helps you understand potential outcomes in real situations.
        </p>
      </div>
    </div>
  );
};

export default ScenarioTool;