import '@aws-amplify/ui-react/styles.css';
import './auth-theme.css';

// This component is no longer the primary login interface
// Authentication is handled by the Authenticator wrapper in App.tsx
const LoginPage = () => {
  return (
    <div className="auth-container">
      <div className="auth-header">
        <h1>Admin Portal</h1>
        <p>Redirecting to secure authentication...</p>
      </div>
    </div>
  );
};

export default LoginPage;
