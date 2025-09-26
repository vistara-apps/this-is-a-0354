import React, { useState } from 'react';
import { ArrowLeft, Download, Share, QrCode, CheckCircle, Shield, Calendar } from 'lucide-react';
import Button from './Button';
import Card from './Card';
import QRCodeModal from './QRCodeModal';

const RightsCardDetail = ({ card, onBack, onSaveOffline, isOfflineSaved }) => {
  const [showQR, setShowQR] = useState(false);
  const [saved, setSaved] = useState(isOfflineSaved);

  const handleSaveOffline = () => {
    onSaveOffline(card);
    setSaved(true);
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: card.title,
          text: card.summary,
          url: window.location.href,
        });
      } catch (err) {
        console.log('Error sharing:', err);
      }
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(window.location.href);
    }
  };

  return (
    <div className="py-8">
      <div className="flex items-center justify-between mb-6">
        <Button variant="outline" size="sm" onClick={onBack}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back
        </Button>
        <div className="flex space-x-2">
          <Button 
            variant="outline" 
            size="sm"
            onClick={handleSaveOffline}
            disabled={saved}
          >
            <Download className="h-4 w-4 mr-2" />
            {saved ? 'Saved' : 'Save Offline'}
          </Button>
          <Button variant="outline" size="sm" onClick={() => setShowQR(true)}>
            <QrCode className="h-4 w-4 mr-2" />
            QR Code
          </Button>
          <Button variant="outline" size="sm" onClick={handleShare}>
            <Share className="h-4 w-4 mr-2" />
            Share
          </Button>
        </div>
      </div>

      <Card className="mb-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <h1 className="heading1 text-text-primary mb-2">{card.title}</h1>
            <p className="body text-text-secondary mb-4">{card.summary}</p>
            <div className="flex items-center space-x-4">
              <span className="text-xs px-3 py-1 bg-success/20 text-success rounded-full flex items-center">
                <CheckCircle className="h-3 w-3 mr-1" />
                Verified
              </span>
              <span className="text-xs px-3 py-1 bg-primary/20 text-primary rounded-full">
                {card.state}
              </span>
              <span className="text-xs text-text-secondary flex items-center">
                <Calendar className="h-3 w-3 mr-1" />
                Updated {card.lastUpdated}
              </span>
            </div>
          </div>
          <Shield className="h-8 w-8 text-accent ml-4" />
        </div>
      </Card>

      <div className="space-y-6">
        {card.sections.map((section, index) => (
          <Card key={index}>
            <h2 className="heading2 text-text-primary mb-3">{section.title}</h2>
            <div className="body text-text-secondary space-y-3">
              {section.content.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
            {section.bullets && (
              <ul className="mt-4 space-y-2">
                {section.bullets.map((bullet, idx) => (
                  <li key={idx} className="flex items-start space-x-2">
                    <span className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0"></span>
                    <span className="body text-text-secondary">{bullet}</span>
                  </li>
                ))}
              </ul>
            )}
          </Card>
        ))}
      </div>

      <Card className="mt-6 bg-accent/10 border border-accent/20">
        <div className="flex items-start space-x-3">
          <Shield className="h-5 w-5 text-accent mt-0.5 flex-shrink-0" />
          <div>
            <p className="text-sm font-medium text-accent mb-1">Verified Content</p>
            <p className="text-sm text-text-secondary">
              This content has been verified by {card.verifier.name}, {card.verifier.specialization}. 
              Verification hash: {card.contentHash.substring(0, 16)}...
            </p>
            <p className="text-xs text-text-secondary mt-2">
              On-chain verification available on Base Network
            </p>
          </div>
        </div>
      </Card>

      {showQR && (
        <QRCodeModal
          data={`${window.location.origin}/card/${card.cardId}`}
          title={card.title}
          onClose={() => setShowQR(false)}
        />
      )}
    </div>
  );
};

export default RightsCardDetail;