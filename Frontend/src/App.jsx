import AppRoutes from './routes/AppRoutes.jsx';
import ToastProvider from './components/common/ToastProvider.jsx';

export default function App() {
  return (
    <>
      <AppRoutes />
      <ToastProvider />
    </>
  );
}
