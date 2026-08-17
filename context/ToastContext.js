'use client';

import { createContext, useContext, useState, useCallback } from 'react';

const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const showToast = useCallback(function (message, type) {
    const id = Date.now() + Math.random();
    const toastType = type || 'success';
    setToasts(function (prev) {
      return [...prev, { id: id, message: message, type: toastType }];
    });
    setTimeout(function () {
      setToasts(function (prev) {
        return prev.filter(function (t) {
          return t.id !== id;
        });
      });
    }, 3000);
  }, []);

  return (
    <ToastContext.Provider value={{ showToast: showToast }}>
      {children}
      <div id="toast-container" style={{ position: 'fixed', top: 20, right: 20, zIndex: 9999 }}>
        {toasts.map(function (t) {
          return (
            <div
              key={t.id}
              id="toast"
              className={'toast-item toast-' + t.type}
              style={{ marginBottom: 10 }}
            >
              {t.message}
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used inside ToastProvider');
  return ctx;
}