# Admin Portal: AI Coding Guide

## Architecture Overview

This is a **React-Admin** portal for managing analysis requests, built with React + TypeScript + Vite. The core pattern is a secure administrative interface that integrates with AWS Cognito for authentication and communicates with a REST API backend.

**Key Components:**
- `src/pages/App.tsx` - Main React-Admin app configuration with single "analyses" resource
- `src/services/authProvider.ts` - AWS Cognito integration for React-Admin auth
- `src/services/dataProvider.ts` - Custom REST provider with JWT token handling and special endpoints
- `src/amplify-config.ts` - AWS Amplify configuration (imported in main.tsx)

## Critical Development Patterns

### Authentication Flow
All API calls automatically include JWT tokens via the custom `httpClient` in `dataProvider.ts`. The auth pattern:
```tsx
// In dataProvider.ts - every API call gets automatic token injection
const session = await Auth.currentSession();
const token = session.getIdToken().getJwtToken();
(options.headers as Headers).set('Authorization', `Bearer ${token}`);
```

### Custom Data Provider Actions
The app overrides `update` and `updateMany` in `dataProvider.ts` for analysis approval/rejection workflows:
- Status changes to 'approved' → calls `/analyses/{id}/approve` endpoint
- Status changes to 'rejected' → calls `/analyses/{id}/reject` endpoint
- Bulk operations use Promise.all for multiple API calls

### Component Organization
- **Pages:** Top-level React-Admin resources (`AnalysisList`, `AnalysisShow`, `LoginPage`)
- **Components:** Reusable UI elements (`BulkApproveButton`, `AnalysisFilter`, `RejectAnalysisButton`)
- **Services:** External integrations (`authProvider`, `dataProvider`)

## Environment Configuration

Required environment variables (via `.env` or deployment):
```bash
VITE_APP_API_URL=http://localhost:3000  # Backend API base URL
VITE_APP_COGNITO_USER_POOL_ID=us-east-1_XXXXX
VITE_APP_COGNITO_CLIENT_ID=XXXXXXXXXXXXXXXXXXXXXX
VITE_APP_COGNITO_REGION=us-east-1
```

## Development Workflow

**Local development:**
```bash
npm run dev        # Start development server
npm run lint       # ESLint with TypeScript rules
npm run build      # TypeScript compilation + Vite build
```

**Key dependencies:**
- `react-admin` - Admin UI framework (core architecture)
- `aws-amplify` + `@aws-amplify/ui-react` - Cognito integration
- `ra-data-simple-rest` - Base REST data provider (extended in `dataProvider.ts`)

## Testing Strategy

Playwright tests in `/tests` directory. The codebase follows React-Admin conventions for component testing and E2E scenarios.

## Integration Points

1. **AWS Cognito:** User authentication with "Administrators" group requirement
2. **REST API Backend:** Analysis management endpoints with custom approve/reject actions
3. **React-Admin:** Standard list/show/edit patterns with custom bulk operations

When adding new features, follow the existing patterns: extend `dataProvider.ts` for new API endpoints, create components in appropriate directories, and maintain React-Admin resource structure.