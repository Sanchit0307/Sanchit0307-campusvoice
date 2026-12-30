# CampusVoice

**CampusVoice** is a student-driven campus ideas and feedback platform that gives students a structured way to propose improvements, discover ideas from their peers, and support initiatives through community upvotes.

🌐 **Live application:** https://sanchit0307-campusvoice.vercel.app/

---

## Overview

CampusVoice connects students and campus leadership through a shared ideas portal. Students can submit proposals, explore community suggestions, and follow the progress of ideas. Authentication, role-aware experiences, and moderation workflows help keep participation organized.

## Features

- **Idea discovery:** Browse campus proposals and explore ideas by category, status, and search.
- **Idea submission:** Submit campus improvement proposals with descriptions and categories.
- **Community upvoting:** Support ideas and remove votes when preferences change.
- **AI category suggestions:** Get category recommendations for submitted ideas using the Gemini API through a server-side Vercel Function.
- **Google authentication:** Sign in with Google through Firebase Authentication.
- **Student dashboard and profiles:** Review personal activity, submitted ideas, and profile information.
- **Idea lifecycle tracking:** Follow proposals through statuses such as Submitted, Under Review, Accepted, In Progress, and Implemented.
- **Moderation tools:** Role-aware workflows for reviewing and managing proposals.
- **Notifications and onboarding:** In-app guidance and notifications for supported application events.
- **Responsive interface:** Layouts designed for desktop and mobile, with light and dark theme support.

Feature access may depend on authentication state, user role, and the configured Firebase security rules.

## Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React 19 |
| Build tool | Vite 8 |
| Language | JavaScript (ES modules) |
| Routing | React Router 7 |
| Styling | CSS |
| Authentication | Firebase Authentication |
| Database | Cloud Firestore |
| AI assistance | Google Gemini API |
| Serverless API | Vercel Functions |
| Hosting | Vercel |
| Testing | Vitest, Testing Library, Firebase Rules Unit Testing |
| Linting | Oxlint |

## Getting Started

### Prerequisites

- Node.js (use a currently supported LTS release)
- npm
- A Firebase project with Authentication and Cloud Firestore configured
- A Gemini API key if you want to use AI category suggestions locally

### 1. Clone the repository

```bash
git clone https://github.com/Sanchit0307/Sanchit0307-campusvoice.git
cd Sanchit0307-campusvoice
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env.local` file in the project root. Add your Firebase web app configuration:

```dotenv
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
VITE_FIREBASE_MEASUREMENT_ID=
```

The Gemini API key must remain server-side:

```dotenv
GEMINI_API_KEY=
```

Do not prefix `GEMINI_API_KEY` with `VITE_`. Vite exposes variables prefixed with `VITE_` to browser code, so never put private keys or server-side secrets in them.

### 4. Configure Firebase

1. Create a Firebase project and register a web application.
2. Enable Google as a sign-in provider in **Authentication → Sign-in method**.
3. Add your local development hostname and deployed hostname to **Authentication → Settings → Authorized domains**.
4. Set up Cloud Firestore.
5. Review `firestore.rules` and `firestore.indexes.json` before deploying to your Firebase project.

Use your own Firebase project credentials when running a separate instance. Do not copy another deployment's private configuration.

### 5. Run the application

Start the Vite frontend:

```bash
npm run dev
```

To run the Vercel API function locally as well, use:

```bash
npm run dev:api
```

The Vercel development command runs the app with its serverless API routes. Ensure your local environment variables are configured first.

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the Vite development server |
| `npm run dev:api` | Start the app using Vercel's local development environment |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run Oxlint |
| `npm test` | Run the Vitest test suite once |
| `npm run test:watch` | Run Vitest in watch mode |
| `npm run test:rules` | Run Firestore security rules tests |

Before opening a pull request, run the lint, test, and build commands relevant to your changes.

## Project Structure

```text
.
├── api/                  # Vercel serverless API routes
├── public/               # Static assets
├── src/
│   ├── components/       # Reusable UI components
│   ├── pages/            # Application pages
│   └── ...               # Application logic, services, and utilities
├── tests/                # Automated tests
├── firestore.rules       # Firestore security rules
├── firestore.indexes.json
├── firebase.json         # Firebase CLI configuration
├── index.html
├── package.json
├── vercel.json           # Vercel routing and response headers
└── vite.config.js
```

## Deployment

The production application is hosted on Vercel:

**https://sanchit0307-campusvoice.vercel.app/**

To deploy your own instance:

1. Import the repository into Vercel.
2. Select the Vite framework preset.
3. Use `npm run build` as the build command and `dist` as the output directory.
4. Configure the required `VITE_FIREBASE_*` variables and the server-side `GEMINI_API_KEY` in Vercel Environment Variables.
5. Add the deployment hostname to Firebase Authentication's authorized domains.
6. Deploy and test authentication, Firestore operations, AI suggestions, and client-side route refreshes.

The repository includes Vercel configuration for client-side routing and HTTP response headers. Review the current configuration before changing deployment behavior.

## Security Notes

- Never commit `.env.local`, service-account files, private keys, or credentials.
- Treat all `VITE_*` variables as public because they are bundled into the client.
- Keep `GEMINI_API_KEY` server-side and access it only from the Vercel API route.
- Enforce authorization and data validation with Firestore Security Rules; frontend checks alone are not security controls.
- Review Firestore rules and indexes whenever data access or user roles change.
- Do not weaken security settings merely to bypass a local or deployment error.

## Contributing

Contributions and improvements are welcome.

1. Check existing issues or open an issue describing the proposed change.
2. Create a focused branch from the appropriate base branch.
3. Keep changes scoped and add or update tests when needed.
4. Run linting, tests, and a production build.
5. Open a pull request with a clear summary, screenshots where useful, and verification details.

Please avoid unrelated changes and never include secrets or personal data in commits.

---

**CampusVoice — Student ideas. Shared voices. Better campuses.**
