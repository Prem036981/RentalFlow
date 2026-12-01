import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { cn } from './Button';

export function Modal({ isOpen, onClose, title, children, className }) {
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
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/40 backdrop-blur-[2px] transition-opacity animate-in fade-in duration-200"
        style={{ animation: 'fadeIn 0.2s ease-out forwards' }}
        onClick={onClose}
      />
      
      {/* Modal Dialog */}
      <div 
        className={cn(
          "relative bg-card w-full max-w-lg rounded-xl shadow-2xl border border-border flex flex-col max-h-full overflow-hidden",
          className
        )}
        style={{ animation: 'zoomIn 0.2s cubic-bezier(0.16, 1, 0.3, 1) forwards' }}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-border bg-background/50 shrink-0">
          <h2 className="text-lg font-semibold text-foreground tracking-wide">{title}</h2>
          <button 
            onClick={onClose}
            className="p-1.5 -mr-1.5 text-secondary hover:text-foreground hover:bg-background rounded-full transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="p-6 overflow-y-auto">
          {children}
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes zoomIn {
          from { opacity: 0; transform: scale(0.95) translateY(10px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }
      `}</style>
    </div>
  );
}
