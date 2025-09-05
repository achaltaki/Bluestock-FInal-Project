import React from 'react';
import { createRoot } from 'react-dom/client';  // correct for React 18
import { Helmet } from 'react-helmet';
import { GoogleOAuthProvider } from '@react-oauth/google';
import { AuthProvider } from './pages/login/AuthContext';
import '@/index.css';
import App from '@/App';

const container = document.getElementById('root');
const root = createRoot(container);

root.render(
  <React.StrictMode>
    <Helmet
      defaultTitle='Bluestock Fintech'
      titleTemplate='%s | Vite React Tailwind Starter'
    >
      <meta charSet='utf-8' />
      <html lang='id' amp />
    </Helmet>
    <AuthProvider>
      <GoogleOAuthProvider clientId="1078677880138-d0ukve0pk51sidsv5qbjmtck0o31fr69.apps.googleusercontent.com">
        <App />
      </GoogleOAuthProvider>
    </AuthProvider>
  </React.StrictMode>
);
