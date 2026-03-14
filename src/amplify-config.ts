import { Amplify } from 'aws-amplify';

// Enhanced Amplify configuration for admin portal authentication
const amplifyConfig = {
  Auth: {
    Cognito: {
      userPoolId: import.meta.env.VITE_APP_COGNITO_USER_POOL_ID || 'us-east-1_XXXXX',
      userPoolClientId: import.meta.env.VITE_APP_COGNITO_CLIENT_ID || 'XXXXXXXXXXXXXXXXXXXXXX',
      region: import.meta.env.VITE_APP_COGNITO_REGION || 'us-east-1',
      loginWith: {
        email: true,
        username: true,
      }
    }
  }
};

Amplify.configure(amplifyConfig);

export default amplifyConfig;
