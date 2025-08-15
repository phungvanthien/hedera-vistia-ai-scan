'use client';
import React from "react";
import { X, Heart, Wallet, Send, ExternalLink } from "lucide-react";

const SYSTEM_CONTRACT_ID = "0.0.9599681";

interface DonateModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function DonateModal({ isOpen, onClose }: DonateModalProps) {
  const handleDonate = () => {
    // Open HashPack or redirect to donation instructions
    window.open('https://hashpack.app', '_blank');
  };

  const copyAddress = async () => {
    try {
      await navigator.clipboard.writeText(SYSTEM_CONTRACT_ID);
      alert('Address copied to clipboard!');
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl shadow-2xl max-w-md w-full mx-4 overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-indigo-500 to-purple-600 p-6 text-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Heart className="w-6 h-6" />
              <div>
                <h2 className="text-xl font-bold">Support VistiaScanAI</h2>
                <p className="text-indigo-100 text-sm">Help us keep the project running</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-white hover:bg-opacity-20 rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          <div className="text-center">
            <p className="text-gray-600 mb-4">
              Your donation helps us maintain and improve VistiaScanAI's blockchain analysis capabilities.
            </p>
          </div>

          {/* Donation Info */}
          <div className="bg-gray-50 p-4 rounded-lg">
            <h3 className="font-semibold text-gray-900 mb-3">How to Donate</h3>
            <div className="space-y-3 text-sm text-gray-600">
              <div className="flex items-start gap-2">
                <span className="bg-indigo-100 text-indigo-600 rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold mt-0.5">1</span>
                <span>Install HashPack wallet from <a href="https://hashpack.app" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline">hashpack.app</a></span>
              </div>
              <div className="flex items-start gap-2">
                <span className="bg-indigo-100 text-indigo-600 rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold mt-0.5">2</span>
                <span>Add HBAR to your wallet</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="bg-indigo-100 text-indigo-600 rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold mt-0.5">3</span>
                <span>Send HBAR to our address below</span>
              </div>
            </div>
          </div>

          {/* Donation Address */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Donation Address
            </label>
            <div className="flex gap-2">
              <div className="flex-1 bg-gray-50 p-3 rounded-lg font-mono text-sm">
                {SYSTEM_CONTRACT_ID}
              </div>
              <button
                onClick={copyAddress}
                className="px-4 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                title="Copy address"
              >
                Copy
              </button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-3">
            <button
              onClick={handleDonate}
              className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white rounded-lg font-semibold transition-colors"
            >
              <Wallet className="w-4 h-4" />
              Get HashPack Wallet
              <ExternalLink className="w-4 h-4" />
            </button>
            
            <button
              onClick={() => window.open('https://hashscan.io/mainnet/account/0.0.9599681', '_blank')}
              className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
            >
              <Send className="w-4 h-4" />
              View on HashScan
              <ExternalLink className="w-4 h-4" />
            </button>
          </div>

          {/* Info */}
          <div className="text-center text-sm text-gray-500 bg-blue-50 p-4 rounded-lg">
            <p className="font-medium text-blue-800 mb-1">Thank you for your support! 💜</p>
            <p className="text-blue-700">All donations help us maintain and improve VistiaScanAI</p>
          </div>
        </div>
      </div>
    </div>
  );
}
