'use client';

import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import IdeaIntakeForm from './IdeaIntakeForm';

interface IdeaIntakeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const IdeaIntakeModal: React.FC<IdeaIntakeModalProps> = ({ isOpen, onClose }) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      return () => document.removeEventListener('keydown', handleEscape);
    }
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/80 backdrop-blur-sm transition-opacity duration-300"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal */}
      <div className="flex items-start justify-center min-h-full p-4 pt-16 pb-20">
        <div 
          className="relative w-full max-w-4xl bg-gradient-to-b from-gray-800/90 to-gray-900/90 backdrop-blur-md rounded-2xl border border-gray-700/50 shadow-2xl"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-700/50">
            <div>
              <h2 id="modal-title" className="font-serif text-2xl font-bold text-[#F5F5F7]">
                Share Your <span className="text-[#FED66D]">Vision</span>
              </h2>
              <p className="text-[#F5F5F7]/70 mt-1">
                Tell us about your idea and we'll transform it into a working prototype
              </p>
            </div>
            <button
              onClick={onClose}
              className="w-10 h-10 rounded-full bg-gray-800/50 flex items-center justify-center text-[#F5F5F7]/60 hover:text-[#F5F5F7] hover:bg-gray-700/50 transition-colors duration-300"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Content */}
          <div className="p-6">
            <IdeaIntakeForm />
          </div>
        </div>
      </div>
    </div>
  );
};

export default IdeaIntakeModal;