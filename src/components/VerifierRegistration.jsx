import React, { useState } from 'react';
import { ArrowLeft, Shield, Check, AlertTriangle } from 'lucide-react';
import Button from './Button';
import Card from './Card';
import { useAccount, useSignMessage } from 'wagmi';

const VerifierRegistration = ({ onBack }) => {
  const { address } = useAccount();
  const { signMessage } = useSignMessage();
  const [formData, setFormData] = useState({
    name: '',
    specialization: '',
    yearsOfPractice: '',
    barNumber: '',
    state: '',
    organization: ''
  });
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [registered, setRegistered] = useState(false);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Create attestation message
      const attestationMessage = `I, ${formData.name}, attest that I am a licensed attorney in ${formData.state} with bar number ${formData.barNumber}. I agree to provide accurate and current legal information on the RightGuard platform and uphold professional standards.`;

      // Sign the message
      const signature = await signMessage({ message: attestationMessage });

      // In a real implementation, this would submit to your backend
      // which would then create an on-chain attestation
      console.log('Verifier registration:', {
        ...formData,
        walletAddress: address,
        attestation: attestationMessage,
        signature
      });

      setRegistered(true);
    } catch (error) {
      console.error('Registration error:', error);
      alert('Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (registered) {
    return (
      <div className="py-8">
        <div className="text-center max-w-md mx-auto">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-success/20 rounded-full mb-6">
            <Check className="h-8 w-8 text-success" />
          </div>
          <h1 className="heading1 text-text-primary mb-4">Registration Successful!</h1>
          <p className="body text-text-secondary mb-6">
            Your verifier application has been submitted. You'll receive confirmation once your credentials are verified on-chain.
          </p>
          <Button variant="primary" onClick={onBack}>
            Continue to App
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="py-8">
      <div className="flex items-center mb-6">
        <Button variant="outline" size="sm" onClick={onBack} className="mr-4">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back
        </Button>
        <div>
          <h1 className="heading1 text-text-primary">Become a Verifier</h1>
          <p className="caption">Join our network of legal experts</p>
        </div>
      </div>

      <Card className="mb-6">
        <div className="flex items-start space-x-4">
          <Shield className="h-6 w-6 text-accent mt-1" />
          <div>
            <h2 className="heading2 text-text-primary mb-2">Verifier Benefits</h2>
            <ul className="space-y-2 text-sm text-text-secondary">
              <li>• Build your professional reputation on-chain</li>
              <li>• Help ensure accurate legal information</li>
              <li>• Connect with users seeking legal guidance</li>
              <li>• Earn verification rewards</li>
            </ul>
          </div>
        </div>
      </Card>

      <form onSubmit={handleSubmit} className="space-y-6">
        <Card>
          <h3 className="heading2 text-text-primary mb-4">Professional Information</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Full Name *
              </label>
              <input
                type="text"
                name="name"
                required
                value={formData.name}
                onChange={handleInputChange}
                className="w-full px-3 py-2 bg-surface border border-gray-600 rounded-lg text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="Enter your full legal name"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Specialization *
              </label>
              <select
                name="specialization"
                required
                value={formData.specialization}
                onChange={handleInputChange}
                className="w-full px-3 py-2 bg-surface border border-gray-600 rounded-lg text-text-primary focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              >
                <option value="">Select specialization</option>
                <option value="Criminal Law">Criminal Law</option>
                <option value="Civil Rights">Civil Rights</option>
                <option value="Employment Law">Employment Law</option>
                <option value="Housing Law">Housing Law</option>
                <option value="Consumer Protection">Consumer Protection</option>
                <option value="Family Law">Family Law</option>
                <option value="General Practice">General Practice</option>
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Years of Practice *
                </label>
                <input
                  type="number"
                  name="yearsOfPractice"
                  required
                  min="1"
                  value={formData.yearsOfPractice}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 bg-surface border border-gray-600 rounded-lg text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  placeholder="Years"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  State Bar *
                </label>
                <input
                  type="text"
                  name="state"
                  required
                  value={formData.state}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 bg-surface border border-gray-600 rounded-lg text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  placeholder="CA, NY, etc."
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Bar Number *
              </label>
              <input
                type="text"
                name="barNumber"
                required
                value={formData.barNumber}
                onChange={handleInputChange}
                className="w-full px-3 py-2 bg-surface border border-gray-600 rounded-lg text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="Your state bar number"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Organization (Optional)
              </label>
              <input
                type="text"
                name="organization"
                value={formData.organization}
                onChange={handleInputChange}
                className="w-full px-3 py-2 bg-surface border border-gray-600 rounded-lg text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="Law firm, legal aid organization, etc."
              />
            </div>
          </div>
        </Card>

        <Card className="bg-warning/10 border border-warning/20">
          <div className="flex items-start space-x-3">
            <AlertTriangle className="h-5 w-5 text-warning mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-sm font-medium text-warning mb-1">Important Notice</p>
              <p className="text-sm text-text-secondary">
                By proceeding, you'll be prompted to sign a digital attestation with your wallet. 
                This creates an immutable, on-chain record of your credentials and agreement to our professional standards.
              </p>
            </div>
          </div>
        </Card>

        <Button 
          type="submit" 
          variant="primary" 
          className="w-full"
          loading={loading}
        >
          Submit Application
        </Button>
      </form>
    </div>
  );
};

export default VerifierRegistration;