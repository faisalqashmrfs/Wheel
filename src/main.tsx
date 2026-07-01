import { StrictMode, useEffect, useState, type JSX } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom';
import FormPage from './pages/FormPage';
import FinalPage from './pages/FinalPage';
import Loader from './components/Loader';
import AOS from 'aos';
import 'aos/dist/aos.css';
import MainPage from './pages/MainPage';

const ProtectedRoute = ({ children }: { children: JSX.Element }) => {
  const sessionId = localStorage.getItem("token");
  return sessionId ? children : <Navigate to="/" />;
};

const routers = createBrowserRouter([
  {
    path: '/',
    element: <FormPage />,
  },
  {
    path: '/spin',
    element: (
      <ProtectedRoute>
        <MainPage />
      </ProtectedRoute>
    ),
  },
  {
    path: '/final',
    element: (
      <ProtectedRoute>
        <FinalPage />
      </ProtectedRoute>
    ),
  }
]);

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    AOS.init({
      duration: 1000,
    });
    AOS.refresh(); 
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  return isLoading ? <Loader /> : <RouterProvider router={routers} />;
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
