import React, { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import Button from './Button';
import Card from './Card';

const QRCodeModal = ({ data, title, onClose }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const generateQR = async () => {
      try {
        const QRCode = await import('qrcode');
        if (canvasRef.current) {
          await QRCode.toCanvas(canvasRef.current, data, {
            width: 256,
            margin: 2,
            color: {
              dark: '#FFFFFF',
              light: '#1E293B'
            }
          });
        }
      } catch (error) {
        console.error('Error generating QR code:', error);
      }
    };

    generateQR();
  }, [data]);

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div 
      className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
      onClick={handleBackdropClick}
    >
      <Card className="max-w-sm w-full animate-fade-in">
        <div className="flex items-center justify-between mb-4">
          <h2 className="heading2 text-text-primary">QR Code</h2>
          <Button variant="outline" size="sm" onClick={onClose}>
            <X className="h-4 w-4" />
          </Button>
        </div>
        
        <div className="text-center">
          <div className="bg-surface p-4 rounded-lg mb-4 inline-block">
            <canvas ref={canvasRef} className="max-w-full" />
          </div>
          <p className="caption mb-4">{title}</p>
          <p className="text-xs text-text-secondary">
            Scan this QR code to quickly access this rights card
          </p>
        </div>
      </Card>
    </div>
  );
};

export default QRCodeModal;