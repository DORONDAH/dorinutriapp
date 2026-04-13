import React, { useEffect } from 'react';
import { Html5QrcodeScanner } from 'html5-qrcode';

interface BarcodeScannerProps {
  onScan: (barcode: string) => void;
  onClose: () => void;
}

const BarcodeScanner: React.FC<BarcodeScannerProps> = ({ onScan, onClose }) => {
  useEffect(() => {
    const scanner = new Html5QrcodeScanner(
      'reader',
      { fps: 10, qrbox: { width: 250, height: 150 } },
      /* verbose= */ false
    );

    scanner.render(
      (decodedText) => {
        scanner.clear();
        onScan(decodedText);
      },
      (error) => {
        // quiet fail for scanning errors
      }
    );

    return () => {
      scanner.clear().catch(console.error);
    };
  }, [onScan]);

  return (
    <div className="fixed inset-0 bg-black z-[60] flex flex-col">
      <div className="p-4 flex justify-between items-center text-white">
        <h3 className="font-bold">Scan Barcode</h3>
        <button onClick={onClose} className="text-2xl">&times;</button>
      </div>
      <div id="reader" className="flex-1 bg-black"></div>
      <div className="p-8 text-center text-gray-400 text-sm">
        Point your camera at the barcode on the food package
      </div>
    </div>
  );
};

export default BarcodeScanner;
