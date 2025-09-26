import React, { useState, useEffect } from 'react';
import { useAccount } from 'wagmi';
import AppShell from './components/AppShell';
import WelcomeScreen from './components/WelcomeScreen';
import StateSelection from './components/StateSelection';
import CategorySelection from './components/CategorySelection';
import RightsCardsList from './components/RightsCardsList';
import RightsCardDetail from './components/RightsCardDetail';
import ScenarioTool from './components/ScenarioTool';
import SubscriptionModal from './components/SubscriptionModal';
import VerifierRegistration from './components/VerifierRegistration';
import { mockRightsCards, mockCategories, mockScenarios } from './data/mockData';

function App() {
  const { isConnected } = useAccount();
  const [currentScreen, setCurrentScreen] = useState('welcome');
  const [selectedState, setSelectedState] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedCard, setSelectedCard] = useState(null);
  const [selectedScenario, setSelectedScenario] = useState(null);
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [showSubscriptionModal, setShowSubscriptionModal] = useState(false);
  const [offlineCards, setOfflineCards] = useState([]);

  // Initialize app state
  useEffect(() => {
    if (isConnected && currentScreen === 'welcome') {
      setCurrentScreen('state-selection');
    } else if (!isConnected && currentScreen !== 'welcome') {
      setCurrentScreen('welcome');
    }
  }, [isConnected, currentScreen]);

  // Load offline cards from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('rightguard-offline-cards');
    if (saved) {
      setOfflineCards(JSON.parse(saved));
    }
  }, []);

  const handleStateSelect = (state) => {
    setSelectedState(state);
    setCurrentScreen('category-selection');
  };

  const handleCategorySelect = (category) => {
    setSelectedCategory(category);
    setCurrentScreen('rights-cards');
  };

  const handleCardSelect = (card) => {
    setSelectedCard(card);
    setCurrentScreen('card-detail');
  };

  const handleScenarioAccess = (scenario) => {
    if (!isSubscribed) {
      setShowSubscriptionModal(true);
      return;
    }
    setSelectedScenario(scenario);
    setCurrentScreen('scenario-tool');
  };

  const handleBackNavigation = () => {
    switch (currentScreen) {
      case 'state-selection':
        setCurrentScreen('welcome');
        break;
      case 'category-selection':
        setCurrentScreen('state-selection');
        break;
      case 'rights-cards':
        setCurrentScreen('category-selection');
        break;
      case 'card-detail':
        setCurrentScreen('rights-cards');
        break;
      case 'scenario-tool':
        setCurrentScreen('rights-cards');
        break;
      case 'verifier-registration':
        setCurrentScreen('state-selection');
        break;
      default:
        setCurrentScreen('welcome');
    }
  };

  const handleSubscribe = () => {
    setIsSubscribed(true);
    setShowSubscriptionModal(false);
  };

  const saveCardOffline = (card) => {
    const updated = [...offlineCards, card];
    setOfflineCards(updated);
    localStorage.setItem('rightguard-offline-cards', JSON.stringify(updated));
  };

  const renderCurrentScreen = () => {
    switch (currentScreen) {
      case 'welcome':
        return <WelcomeScreen />;
      case 'state-selection':
        return (
          <StateSelection 
            onStateSelect={handleStateSelect}
            onVerifierRegister={() => setCurrentScreen('verifier-registration')}
          />
        );
      case 'category-selection':
        return (
          <CategorySelection 
            state={selectedState}
            categories={mockCategories}
            onCategorySelect={handleCategorySelect}
            onBack={handleBackNavigation}
          />
        );
      case 'rights-cards':
        return (
          <RightsCardsList 
            state={selectedState}
            category={selectedCategory}
            cards={mockRightsCards.filter(card => 
              card.state === selectedState && 
              card.situationCategory === selectedCategory
            )}
            scenarios={mockScenarios.filter(scenario =>
              scenario.category === selectedCategory
            )}
            onCardSelect={handleCardSelect}
            onScenarioAccess={handleScenarioAccess}
            onBack={handleBackNavigation}
            isSubscribed={isSubscribed}
          />
        );
      case 'card-detail':
        return (
          <RightsCardDetail 
            card={selectedCard}
            onBack={handleBackNavigation}
            onSaveOffline={saveCardOffline}
            isOfflineSaved={offlineCards.some(c => c.cardId === selectedCard?.cardId)}
          />
        );
      case 'scenario-tool':
        return (
          <ScenarioTool 
            scenario={selectedScenario}
            onBack={handleBackNavigation}
          />
        );
      case 'verifier-registration':
        return (
          <VerifierRegistration 
            onBack={handleBackNavigation}
          />
        );
      default:
        return <WelcomeScreen />;
    }
  };

  return (
    <AppShell>
      {renderCurrentScreen()}
      {showSubscriptionModal && (
        <SubscriptionModal 
          onSubscribe={handleSubscribe}
          onClose={() => setShowSubscriptionModal(false)}
        />
      )}
    </AppShell>
  );
}

export default App;