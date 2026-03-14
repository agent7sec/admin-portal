import { Authenticator } from '@aws-amplify/ui-react';
import { Admin, Resource, EditGuesser } from 'react-admin';
import { dataProvider } from '../services/dataProvider';
import { authProvider } from '../services/authProvider';
import { AnalysisList } from './AnalysisList';
import { AnalysisShow } from './AnalysisShow';
import '@aws-amplify/ui-react/styles.css';
import './auth-theme.css';

// Admin app component (authenticated area)
const AdminApp = () => (
  <Admin 
    dataProvider={dataProvider} 
    authProvider={authProvider}
    title="Admin Portal"
  >
    <Resource 
      name="analyses" 
      list={AnalysisList} 
      edit={EditGuesser} 
      show={AnalysisShow} 
    />
  </Admin>
);

// Main app with authentication wrapper
const App = () => (
  <Authenticator.Provider>
    <Authenticator 
      hideSignUp={true}
      socialProviders={[]}
      variation="modal"
      components={{
        Header() {
          return (
            <div className="auth-header">
              <h1>Admin Portal</h1>
              <p>Secure access for authorized administrators</p>
            </div>
          );
        },
        Footer() {
          return (
            <div className="auth-footer">
              <p>&copy; 2025 Admin Portal. All rights reserved.</p>
            </div>
          );
        }
      }}
      formFields={{
        signIn: {
          username: {
            placeholder: 'Enter your username or email',
            label: 'Username / Email',
            isRequired: true,
          },
          password: {
            placeholder: 'Enter your password',
            label: 'Password',
            isRequired: true,
          },
        },
      }}
    >
      {() => (
        <AdminApp />
      )}
    </Authenticator>
  </Authenticator.Provider>
);

export default App;