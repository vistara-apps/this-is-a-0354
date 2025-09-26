import React, { useState } from 'react';
import { Search, MapPin, UserCheck } from 'lucide-react';
import Button from './Button';
import Card from './Card';

const StateSelection = ({ onStateSelect, onVerifierRegister }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const states = [
    'Alabama', 'Alaska', 'Arizona', 'Arkansas', 'California', 'Colorado',
    'Connecticut', 'Delaware', 'Florida', 'Georgia', 'Hawaii', 'Idaho',
    'Illinois', 'Indiana', 'Iowa', 'Kansas', 'Kentucky', 'Louisiana',
    'Maine', 'Maryland', 'Massachusetts', 'Michigan', 'Minnesota',
    'Mississippi', 'Missouri', 'Montana', 'Nebraska', 'Nevada',
    'New Hampshire', 'New Jersey', 'New Mexico', 'New York',
    'North Carolina', 'North Dakota', 'Ohio', 'Oklahoma', 'Oregon',
    'Pennsylvania', 'Rhode Island', 'South Carolina', 'South Dakota',
    'Tennessee', 'Texas', 'Utah', 'Vermont', 'Virginia', 'Washington',
    'West Virginia', 'Wisconsin', 'Wyoming'
  ];

  const filteredStates = states.filter(state =>
    state.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const popularStates = ['California', 'Texas', 'Florida', 'New York', 'Illinois', 'Pennsylvania'];

  return (
    <div className="py-8">
      <div className="text-center mb-8">
        <h1 className="heading1 text-text-primary mb-2">Select Your State</h1>
        <p className="body text-text-secondary">
          Choose your state to access relevant legal rights information
        </p>
      </div>

      <div className="mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-text-secondary" />
          <input
            type="text"
            placeholder="Search states..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-surface border border-gray-600 rounded-lg text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          />
        </div>
      </div>

      {!searchTerm && (
        <div className="mb-8">
          <h2 className="heading2 text-text-primary mb-4">Popular States</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {popularStates.map((state) => (
              <Card
                key={state}
                interactive
                onClick={() => onStateSelect(state)}
                className="text-center"
              >
                <MapPin className="h-6 w-6 text-accent mx-auto mb-2" />
                <p className="body text-text-primary">{state}</p>
              </Card>
            ))}
          </div>
        </div>
      )}

      <div className="mb-8">
        <h2 className="heading2 text-text-primary mb-4">
          {searchTerm ? 'Search Results' : 'All States'}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 max-h-96 overflow-y-auto">
          {filteredStates.map((state) => (
            <Card
              key={state}
              interactive
              onClick={() => onStateSelect(state)}
              className="text-center"
            >
              <MapPin className="h-5 w-5 text-accent mx-auto mb-2" />
              <p className="body text-text-primary">{state}</p>
            </Card>
          ))}
        </div>
      </div>

      <div className="text-center">
        <Card className="inline-block">
          <div className="flex items-center space-x-3">
            <UserCheck className="h-6 w-6 text-accent" />
            <div className="text-left">
              <p className="body text-text-primary">Legal Professional?</p>
              <p className="caption">Join our verifier network</p>
            </div>
            <Button variant="outline" size="sm" onClick={onVerifierRegister}>
              Register
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default StateSelection;