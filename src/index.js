import React from 'react';
import ReactDOM from 'react-dom/client';
import './assets/styles/main.scss'; // ✅ Your global styles
import App from './App';

// ✅ Import Auth0Provider
import { Auth0Provider } from '@auth0/auth0-react';

// ✅ Replace these with your actual Auth0 settings from the Auth0 dashboard
const domain = "dev-nt8e78uqbjz8zoo4.us.auth0.com";
const clientId = "YsXHLLMWfF5xmfSeFaMKAXcxetsx5Sbu";

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Auth0Provider
      domain={domain}
      clientId={clientId}
      authorizationParams={{
        redirect_uri: window.location.origin,
      }}
    >
      <App />
    </Auth0Provider>
  </React.StrictMode>
);

// Note: Your main.jsx is => Index.jsx
//  (Deprecated)==> import { createRoot } from 'react-dom/client'; <==(Deprecated) 
// Deprecation notice: ReactDOM.render is no longer supported in React 18.
// "reactDOM.render" is obsolete. Instead we use now "ReactDOOM.createRoot".
