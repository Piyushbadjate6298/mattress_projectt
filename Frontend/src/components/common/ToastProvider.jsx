import { Toaster } from 'react-hot-toast';

export default function ToastProvider() {
  return (
    <Toaster
      position="top-right"
      toastOptions={{
        duration: 3000,
        style: {
          borderRadius: '8px',
          border: '1px solid #E2E8F0',
          color: '#0F172A',
          fontWeight: 600
        },
        success: {
          iconTheme: {
            primary: '#10B981',
            secondary: '#FFFFFF'
          }
        }
      }}
    />
  );
}
