import React, { createContext, useContext, useState, useCallback } from 'react';
import { X, CheckCircle2, AlertCircle, Info } from 'lucide-react';
import { cn } from '../components/common/Button';

const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const toast = useCallback(({ title, message, type = 'success', duration = 3000 }) => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, title, message, type }]);
    
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, duration);
  }, []);

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <ToastContext.Provider value={{ toast }}>
      {children}
      <div className="fixed bottom-4 right-4 z-[100] flex flex-col gap-2">
        {toasts.map((t) => (
          <div 
            key={t.id}
            className="bg-card border border-border shadow-lg rounded-lg p-4 flex gap-3 min-w-[300px]"
            style={{ animation: 'slideUp 0.3s ease-out forwards' }}
          >
            {t.type === 'success' && <CheckCircle2 className="h-5 w-5 text-green-600 shrink-0" />}
            {t.type === 'error' && <AlertCircle className="h-5 w-5 text-red-600 shrink-0" />}
            {t.type === 'info' && <Info className="h-5 w-5 text-primary shrink-0" />}
            
            <div className="flex-1">
              {t.title && <h4 className="text-sm font-semibold text-foreground">{t.title}</h4>}
              {t.message && <p className="text-sm text-secondary mt-0.5">{t.message}</p>}
            </div>
            
            <button onClick={() => removeToast(t.id)} className="text-secondary hover:text-foreground shrink-0">
              <X className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>
      <style>{`
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(20px) scale(0.95); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
      `}</style>
    </ToastContext.Provider>
  );
}

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) throw new Error('useToast must be used within ToastProvider');
  return context;
};
