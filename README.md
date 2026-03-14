# Admin Portal

Internal administration portal for managing code analyses and approving security certificates. Built with React-Admin, TypeScript, and AWS Amplify/Cognito authentication.

## Features

- Cognito authentication (admin-only, sign-up disabled)
- Analysis list view with filtering
- Analysis detail/show view with results
- Approve/reject individual or bulk analyses
- Sends approval to backend API (future: Step Functions Task Token integration)

## Tech Stack

- **Framework**: React-Admin 5
- **Frontend**: React 18 + TypeScript
- **Build Tool**: Vite
- **Authentication**: AWS Amplify / Amazon Cognito
- **REST Client**: `ra-data-simple-rest`
- **Code Quality**: ESLint, Playwright (e2e)

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── AnalysisFilter.tsx
│   └── BulkApproveButton.tsx
├── pages/               # Page components
│   ├── App.tsx          # Main app (Auth + Admin wrapper)
│   ├── AnalysisList.tsx # Analysis list view
│   ├── AnalysisShow.tsx # Analysis detail view
│   └── LoginPage.tsx    # Cognito login page
├── services/            # Backend integration
│   ├── authProvider.ts  # React-Admin auth provider (Cognito)
│   └── dataProvider.ts  # REST data provider with approve/reject
└── amplify-config.ts    # Amplify/Cognito configuration
```

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- AWS Cognito User Pool with an "Administrators" group

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

### Build

```bash
npm run build
```

### Lint

```bash
npm run lint
```

## Environment Variables

Create a `.env` file with:

- `VITE_APP_API_URL` — Backend API URL (default: `http://localhost:3000`)
- Amplify/Cognito settings configured in `src/amplify-config.ts`

## Current Limitations

- **No backend API**: The `dataProvider` calls `localhost:3000` but no backend service exists yet. The admin API (CRUD for analyses + Step Functions integration) is planned.
- **No Step Functions integration**: Approve/reject actions call REST endpoints but don't yet trigger `SendTaskSuccess`/`SendTaskFailure` on Step Functions.

## License

Proprietary
