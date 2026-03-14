# Implementation Roadmap: Secure Login Page

## Phase 1: Core Enhancement (Week 1-2)

### Task 1.1: Install Dependencies
```bash
npm install @aws-amplify/ui-react @aws-amplify/ui-react-styles
```

### Task 1.2: Create Enhanced Amplify Configuration
**File**: `src/amplify-config.ts`
```typescript
import { Amplify } from 'aws-amplify';

const amplifyConfig = {
  Auth: {
    Cognito: {
      userPoolId: import.meta.env.VITE_APP_COGNITO_USER_POOL_ID,
      userPoolClientId: import.meta.env.VITE_APP_COGNITO_CLIENT_ID,
      region: import.meta.env.VITE_APP_COGNITO_REGION,
      signUpVerificationMethod: 'email',
      loginWith: {
        email: true,
        username: false,
      },
      mfa: {
        status: 'optional',
        totp: true
      }
    }
  }
};
```

### Task 1.3: Replace LoginPage with Amplify UI
**File**: `src/pages/LoginPage.tsx`
```tsx
import { Authenticator } from '@aws-amplify/ui-react';
import '@aws-amplify/ui-react/styles.css';
import './auth-theme.css';

export default function LoginPage() {
  return (
    <div className="auth-container">
      <Authenticator
        variation="modal"
        hideSignUp={true}
        components={{
          Header() {
            return (
              <div className="auth-header">
                <h1>Admin Portal</h1>
                <p>Secure access for authorized administrators</p>
              </div>
            );
          }
        }}
      >
        {({ signOut, user }) => (
          <div>
            <p>Welcome {user?.signInDetails?.loginId}</p>
            <button onClick={signOut}>Sign out</button>
          </div>
        )}
      </Authenticator>
    </div>
  );
}
```

### Task 1.4: Create Custom Auth Theme
**File**: `src/pages/auth-theme.css`
```css
/* Admin Portal Authentication Theme */
.auth-container {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.auth-header {
  text-align: center;
  margin-bottom: 2rem;
}

.auth-header h1 {
  color: #1a202c;
  font-size: 2rem;
  font-weight: 700;
  margin-bottom: 0.5rem;
}

.auth-header p {
  color: #4a5568;
  font-size: 0.875rem;
}

/* Customize Amplify UI components */
[data-amplify-authenticator] {
  --amplify-colors-brand-primary-80: #667eea;
  --amplify-colors-brand-primary-90: #5a67d8;
  --amplify-space-large: 2rem;
  --amplify-radii-large: 0.5rem;
}
```

### Task 1.5: Update Auth Provider for Amplify Integration
**File**: `src/services/authProvider.ts`
```typescript
import { getCurrentUser, signIn, signOut } from 'aws-amplify/auth';
import { AuthProvider } from 'react-admin';

export const authProvider: AuthProvider = {
  login: async ({ username, password }) => {
    try {
      await signIn({ username, password });
      return Promise.resolve();
    } catch (error: any) {
      // Enhanced error handling
      const errorMessage = getErrorMessage(error);
      throw new Error(errorMessage);
    }
  },
  
  logout: async () => {
    try {
      await signOut();
      return Promise.resolve();
    } catch (error) {
      return Promise.reject(error);
    }
  },
  
  checkAuth: async () => {
    try {
      const user = await getCurrentUser();
      return Promise.resolve();
    } catch {
      return Promise.reject();
    }
  },
  
  getPermissions: async () => {
    try {
      const user = await getCurrentUser();
      // Check administrator group membership
      const groups = user.signInUserSession?.accessToken?.payload['cognito:groups'];
      if (groups?.includes('Administrators')) {
        return Promise.resolve('admin');
      }
      return Promise.reject('Unauthorized');
    } catch {
      return Promise.reject('Unauthorized');
    }
  },
  
  getIdentity: async () => {
    try {
      const user = await getCurrentUser();
      return Promise.resolve({
        id: user.username,
        fullName: user.signInDetails?.loginId || user.username,
        avatar: undefined,
      });
    } catch (error) {
      return Promise.reject('Could not get user identity');
    }
  },
};

function getErrorMessage(error: any): string {
  switch (error.name) {
    case 'UserNotConfirmedException':
      return 'Please check your email for a confirmation link.';
    case 'UserNotFoundException':
    case 'NotAuthorizedException':
      return 'Invalid username or password.';
    case 'TooManyFailedAttemptsException':
      return 'Too many failed attempts. Please try again later.';
    case 'PasswordResetRequiredException':
      return 'Password reset required. Please check your email.';
    default:
      return error.message || 'Login failed. Please try again.';
  }
}
```

### Task 1.6: Update App Component for Authentication Wrapper
**File**: `src/pages/App.tsx`
```tsx
import { Authenticator } from '@aws-amplify/ui-react';
import { Admin, Resource, EditGuesser } from 'react-admin';
import { dataProvider } from '../services/dataProvider';
import { authProvider } from '../services/authProvider';
import { AnalysisList } from './AnalysisList';
import { AnalysisShow } from './AnalysisShow';
import '@aws-amplify/ui-react/styles.css';
import './auth-theme.css';

const AdminApp = () => (
  <Admin dataProvider={dataProvider} authProvider={authProvider}>
    <Resource name="analyses" list={AnalysisList} edit={EditGuesser} show={AnalysisShow} />
  </Admin>
);

const App = () => (
  <Authenticator hideSignUp={true}>
    {({ signOut, user }) => (
      <AdminApp />
    )}
  </Authenticator>
);

export default App;
```

## Phase 2: Security Enhancements (Week 3-4)

### Task 2.1: Enable MFA in Cognito User Pool
**AWS Console Configuration:**
1. Navigate to Cognito User Pool
2. Go to Sign-in experience → Multi-factor authentication
3. Set MFA enforcement to "Optional" 
4. Enable "Authenticator apps" (TOTP)
5. Configure trusted device settings

### Task 2.2: Add MFA Setup Component
**File**: `src/components/MFASetup.tsx`
```tsx
import { useState } from 'react';
import { setupTOTP, verifyTOTPSetup } from 'aws-amplify/auth';
import QRCode from 'qrcode.react';

export const MFASetup = () => {
  const [setupUri, setSetupUri] = useState<string>('');
  const [code, setCode] = useState('');

  const handleSetupMFA = async () => {
    try {
      const totpSetupDetails = await setupTOTP();
      setSetupUri(totpSetupDetails.getSetupUri('AdminPortal'));
    } catch (error) {
      console.error('Error setting up MFA:', error);
    }
  };

  const handleVerifyCode = async () => {
    try {
      await verifyTOTPSetup({ code });
      alert('MFA setup successful!');
    } catch (error) {
      console.error('Error verifying code:', error);
    }
  };

  return (
    <div className="mfa-setup">
      <h3>Set up Multi-Factor Authentication</h3>
      <button onClick={handleSetupMFA}>Setup MFA</button>
      {setupUri && (
        <div>
          <QRCode value={setupUri} />
          <input 
            type="text" 
            placeholder="Enter verification code"
            value={code}
            onChange={(e) => setCode(e.target.value)}
          />
          <button onClick={handleVerifyCode}>Verify</button>
        </div>
      )}
    </div>
  );
};
```

### Task 2.3: Implement Password Policy Enforcement
**Update Cognito User Pool settings via AWS CLI:**
```bash
aws cognito-idp update-user-pool \
  --user-pool-id us-east-1_XXXXX \
  --policies PasswordPolicy='{
    MinimumLength=12,
    RequireUppercase=true,
    RequireLowercase=true,
    RequireNumbers=true,
    RequireSymbols=true
  }'
```

### Task 2.4: Add Account Recovery Flow
**File**: `src/components/ForgotPassword.tsx`
```tsx
import { useState } from 'react';
import { resetPassword, confirmResetPassword } from 'aws-amplify/auth';

export const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [step, setStep] = useState<'request' | 'confirm'>('request');

  const handleResetRequest = async () => {
    try {
      await resetPassword({ username: email });
      setStep('confirm');
    } catch (error) {
      console.error('Error requesting password reset:', error);
    }
  };

  const handleConfirmReset = async () => {
    try {
      await confirmResetPassword({
        username: email,
        confirmationCode: code,
        newPassword: newPassword
      });
      alert('Password reset successful!');
    } catch (error) {
      console.error('Error confirming password reset:', error);
    }
  };

  return (
    <div className="forgot-password">
      {step === 'request' ? (
        <div>
          <h3>Reset Password</h3>
          <input 
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <button onClick={handleResetRequest}>Send Reset Code</button>
        </div>
      ) : (
        <div>
          <h3>Enter Reset Code</h3>
          <input 
            type="text"
            placeholder="Confirmation code"
            value={code}
            onChange={(e) => setCode(e.target.value)}
          />
          <input 
            type="password"
            placeholder="New password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
          />
          <button onClick={handleConfirmReset}>Reset Password</button>
        </div>
      )}
    </div>
  );
};
```

## Phase 3: Monitoring & Compliance (Week 5-6)

### Task 3.1: Set up CloudWatch Monitoring
**Create CloudWatch Dashboard:**
```json
{
  "widgets": [
    {
      "type": "metric",
      "properties": {
        "metrics": [
          ["AWS/Cognito", "SignInSuccesses", "UserPool", "us-east-1_XXXXX"],
          [".", "SignInThrottles", ".", "."],
          [".", "SignInFails", ".", "."]
        ],
        "period": 300,
        "stat": "Sum",
        "region": "us-east-1",
        "title": "Authentication Metrics"
      }
    }
  ]
}
```

### Task 3.2: Configure CloudTrail Logging
```bash
aws cloudtrail create-trail \
  --name admin-portal-auth-trail \
  --s3-bucket-name your-cloudtrail-bucket \
  --include-global-service-events \
  --is-multi-region-trail \
  --enable-log-file-validation
```

### Task 3.3: Set up Security Alerts
**CloudWatch Alarm for Failed Logins:**
```bash
aws cloudwatch put-metric-alarm \
  --alarm-name "High-Failed-Logins" \
  --alarm-description "Alert on high number of failed logins" \
  --metric-name SignInFails \
  --namespace AWS/Cognito \
  --statistic Sum \
  --period 300 \
  --threshold 10 \
  --comparison-operator GreaterThanThreshold
```

## Testing Strategy

### Unit Tests
```typescript
// Test auth provider functions
describe('authProvider', () => {
  test('should handle successful login', async () => {
    // Mock successful signIn
    // Test login flow
  });

  test('should handle MFA challenge', async () => {
    // Mock MFA required response
    // Test MFA flow
  });
});
```

### Integration Tests (Playwright)
```typescript
// Test complete authentication flow
test('admin can login and access dashboard', async ({ page }) => {
  await page.goto('/');
  await page.fill('[data-testid="username"]', 'admin@example.com');
  await page.fill('[data-testid="password"]', 'SecurePassword123!');
  await page.click('[data-testid="sign-in"]');
  await expect(page.locator('[data-testid="dashboard"]')).toBeVisible();
});
```

### Security Tests
- Penetration testing of auth endpoints
- Vulnerability scanning
- Session management validation
- Token expiration testing

## Deployment Checklist

### Pre-deployment
- [ ] Environment variables configured
- [ ] Cognito User Pool settings updated
- [ ] SSL certificates in place
- [ ] CloudWatch monitoring configured
- [ ] Security testing completed

### Deployment
- [ ] Deploy to staging environment
- [ ] Run end-to-end tests
- [ ] Security audit
- [ ] Performance testing
- [ ] User acceptance testing

### Post-deployment
- [ ] Monitor authentication metrics
- [ ] Verify CloudTrail logging
- [ ] Check CloudWatch alarms
- [ ] Document admin procedures
- [ ] Train support team

This roadmap provides a comprehensive, step-by-step approach to implementing a secure, production-ready login page using AWS best practices.