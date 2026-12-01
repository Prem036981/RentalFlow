import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { cn } from './Button';

export function SlideOut({ isOpen, onClose, title, children, className }) {
  // Prevent body scroll when open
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

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/20 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
        style={{ animation: 'fadeIn 0.2s ease-out forwards' }}
      />
      
      {/* Panel */}
      <div 
        className={cn("relative w-full max-w-md bg-card shadow-2xl flex flex-col transform transition-transform border-l border-border", className)}
        style={{ animation: 'slideIn 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards' }}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-border bg-background/50">
          <h2 className="text-lg font-semibold text-foreground uppercase tracking-wider">{title}</h2>
          <button 
            onClick={onClose}
            className="p-2 -mr-2 text-secondary hover:text-foreground rounded-full hover:bg-background transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto">
          {children}
        </div>
      </div>
      
      <style>{`
        @keyframes slideIn {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
      `}</style>
    </div>
  );
}
