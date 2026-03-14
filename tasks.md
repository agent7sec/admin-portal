# Admin Portal: Implementation Plan

This document breaks down the implementation of the Admin Portal into a structured set of tasks and milestones.

## Milestone 1: Project Setup & Foundation

The goal of this milestone is to initialize the project, set up the basic scaffolding with React-Admin, and establish the foundational components for API communication.

- [x] **Task 1.1:** Initialize a new React project using Vite.
- [x] **Task 1.2:** Install and configure React-Admin and its dependencies (e.g., `ra-data-simple-rest`).
-   [x] **Task 1.3:** Set up the basic application layout using React-Admin's `<Admin>` and `<Layout>` components.
-   [x] **Task 1.4:** Create a placeholder `dataProvider` to simulate API communication for initial UI development.
- [x] **Task 1.5:** Structure the project directories for components, pages, and services.
- [x] **Task 1.6:** Initialize a Git repository for the project.

## Milestone 2: Authentication & Secure Access

This milestone focuses on integrating with Amazon Cognito to secure the portal.

- [x] **Task 2.1:** Set up an Amazon Cognito User Pool and create an "Administrators" group.
- [x] **Task 2.2:** Install the AWS Amplify library for React.
- [x] **Task 2.3:** Create a custom `authProvider` for React-Admin that integrates with Cognito for login, logout, and session management.
- [x] **Task 2.4:** Build the custom Login page component required by React-Admin.
- [x] **Task 2.5:** Implement logic to securely store the JWT token and pass it in the headers of all API requests.
- [x] **Task 2.6:** Update the `dataProvider` to use the real API endpoints and include the authentication token.

## Milestone 3: Core Feature: Analysis Queue & Detail View

This milestone covers the main dashboard for viewing and selecting analysis requests.

- [x] **Task 3.1:** Implement the "Analysis List" view (`<List>`) to display the queue of pending analyses.
- [x] **Task 3.2:** Configure the `Datagrid` to show the required fields (Analysis ID, Customer, Date, etc.).
- [x] **Task 3.3:** Add filters and sorting capabilities to the Analysis List view.
- [x] **Task 3.4:** Create the "Analysis Show" view (`<Show>`) to display the detailed analysis report.
- [x] **Task 3.5:** Design and build custom components to render the different parts of the analysis report (e.g., SAST findings, SCA vulnerabilities) in a user-friendly way (using tabs or accordions).
- [x] **Task 3.6:** Integrate a syntax highlighting library (e.g., Prism.js or highlight.js) to display code snippets correctly.

## Milestone 4: Core Feature: Approval Workflow

This milestone implements the primary action of the portal: approving or rejecting an analysis.

- [x] **Task 4.1:** Add "Approve" and "Reject" buttons to the "Analysis Show" view.
- [x] **Task 4.2:** Create a custom React-Admin `<BulkAction>` button for the "Approve" action.
- [x] **Task 4.3:** Build a modal form that appears when the "Reject" button is clicked, requiring the administrator to enter a reason.
- [x] **Task 4.4:** Implement the `dataProvider` methods to send `POST` requests to the `/admin/analyses/{id}/approve` and `/admin/analyses/{id}/reject` API endpoints.
- [x] **Task 4.5:** Handle the API response to provide feedback to the user (e.g., success message, error handling) and automatically refresh the analysis queue.

## Milestone 5: Finalization & Deployment

This milestone focuses on polishing the application and setting up the deployment pipeline.

- [x] **Task 5.1:** Conduct a full review of the UI for consistency and usability.
- [x] **Task 5.2:** Implement comprehensive error handling for all API interactions.
- [x] **Task 5.3:** Add loading indicators for all asynchronous operations to improve user experience.
- [x] **Task 5.4:** Set up an AWS Amplify Hosting project and connect it to the Git repository.
- [x] **Task 5.5:** Configure the build settings in Amplify for a React/Vite project.
- [x] **Task 5.6:** Deploy the application to a staging environment for final testing.
- [x] **Task 5.7:** Promote the build to production.
