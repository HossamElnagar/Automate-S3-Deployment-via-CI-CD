# Automated S3 React Deployment

A React 19 dashboard deployed automatically from GitHub Actions to Amazon S3. The repository demonstrates a complete static-site CI/CD path: source code is checked out, Node.js dependencies are installed, Vite creates an optimized production build, AWS credentials are configured, and the `dist/` directory is synchronized with an S3 bucket.

## Purpose

This project is designed to:

- Demonstrate a practical GitHub Actions CI/CD pipeline for a React application.
- Automate repeated S3 deployments and remove files that are no longer in the build output.
- Provide a dashboard-style frontend for users, projects, developers, status, and form/table interactions.
- Separate reusable UI components, dashboard layout components, pages, context, styles, and static assets.
- Enable a static React build to be hosted from an Amazon S3 bucket.

## Features

- React dashboard layout with a navbar, sidebar, main content area, and footer.
- Client-side routes for status, users, projects, and developers.
- Nested routes for each management page and an add-item form.
- Reusable table, form, status, card, and dashboard layout components.
- Bootstrap and Font Awesome styling integration.
- Browser routing with React Router.
- One-click GitHub Actions deployment through manual workflow dispatch.
- S3 synchronization with the `--delete` option to keep bucket content aligned with the latest build.

## Technology Stack

| Technology | Purpose |
|---|---|
| React 19 | Component-based user interface and state management |
| React Router DOM 6 | Browser navigation and nested dashboard routes |
| Vite 8 | Development server and optimized production bundling |
| JavaScript (JSX) | Application implementation |
| CSS / CSS Modules | Global styles and component-scoped styling |
| Bootstrap 5 | Responsive layout and reusable UI styles |
| Font Awesome 7 | Interface icons and visual indicators |
| ESLint | JavaScript and React code quality checks |
| GitHub Actions | CI/CD workflow orchestration |
| Amazon S3 | Static website/build artifact hosting |
| AWS CLI | Synchronizing build output with S3 |

## Why These Tools

- **React** keeps the dashboard modular through reusable pages and components.
- **React Router** provides direct URLs such as `/users`, `/projects`, and `/developers` without requiring a separate server route for every page.
- **Vite** starts local development quickly and produces a compact static `dist/` directory for S3 deployment.
- **Bootstrap** provides responsive layout utilities and established form/table styles, allowing the project to focus on structure rather than rebuilding common UI primitives.
- **Font Awesome** supplies consistent dashboard icons without embedding multiple separate image assets.
- **ESLint** catches unsupported syntax and common React mistakes before changes are merged or deployed.
- **GitHub Actions** runs the deployment consistently on an isolated runner and keeps deployment configuration alongside the source code.
- **Amazon S3** is well suited to hosting the Vite-generated static bundle, while avoiding the need to operate an application server for this frontend.
- **AWS CLI `s3 sync`** uploads changed files efficiently and removes outdated objects from the bucket with `--delete`.

## Architecture

```text
Browser
  |
  v
index.html -> src/main.jsx
                    |
                    v
                  App.jsx
                    |
                    v
          pages/Dashborad/Dashboard.jsx
                    |
      +-------------+-------------+
      |                           |
      v                           v
Navbar / Sidebar / Footer   React Router routes
                                    |
                     +--------------+----------------+
                     |              |                |
                     v              v                v
                  Users        Projects        Developers
                     |              |                |
                     v              v                v
                Table / Add     Table / Add     Table / Add
```

The application starts in `index.html`, which loads `src/main.jsx`. `main.jsx` mounts the React application, wraps it in `BrowserRouter`, and imports global Bootstrap, Font Awesome, and CSS resources.

`App.jsx` renders the `Dashboard` page. `Dashboard.jsx` composes the shared navbar, sidebar, footer, and nested React Router routes. Page routes are responsible for their content, while reusable UI components handle tables and forms.

For CI/CD, GitHub Actions checks out the repository, installs dependencies, runs `npm run build`, authenticates with AWS using repository secrets, and synchronizes `dist/` to `s3://hossam-deploy-react-app` in the `us-east-1` region.

```text
GitHub repository
       |
       | Manual workflow dispatch
       v
GitHub Actions Ubuntu runner
       |
       +-- Checkout repository
       +-- Setup Node.js 20
       +-- npm install
       +-- npm run build
       +-- Configure AWS credentials
       |
       v
  Vite dist/ directory
       |
       | aws s3 sync dist/ s3://hossam-deploy-react-app --delete
       v
Amazon S3 static website bucket
```

## Project Structure

```text
.
├── .github/
│   └── workflows/
│       └── deploy.yml          # Manual GitHub Actions S3 deployment workflow
├── public/
│   ├── favicon.svg             # Browser favicon
│   └── icons.svg               # Public SVG icons
├── src/
│   ├── assets/                 # Images and framework assets imported by components
│   ├── components/
│   │   ├── Dashborad/          # Dashboard layout components
│   │   │   ├── Navbar/         # Top navigation and admin/notification UI
│   │   │   ├── Sidebar/        # Dashboard navigation links
│   │   │   ├── Status/         # Status display
│   │   │   └── Footer/         # Dashboard footer
│   │   └── ui/                 # Reusable dashboard UI
│   │       ├── CardStatus/     # Status card component
│   │       ├── FormDashboard/  # Add/edit form
│   │       └── TableDashboard/ # Management table
│   ├── context/
│   │   └── NotificationContext.jsx
│   ├── pages/
│   │   └── Dashborad/
│   │       ├── Dashboard.jsx   # Dashboard shell and route definitions
│   │       ├── HomeDashboard.jsx
│   │       ├── Users.jsx
│   │       ├── Projects.jsx
│   │       └── Developers.jsx
│   ├── App.jsx                 # Root application component
│   ├── App.css                 # Application-level styles
│   ├── index.css               # Global variables and base styles
│   └── main.jsx                # React entry point
├── eslint.config.js            # ESLint configuration
├── index.html                  # Vite HTML entry point
├── package.json                # Scripts and dependencies
├── package-lock.json           # Reproducible npm dependency versions
└── vite.config.js              # React/Vite configuration
```

## Routing

| Route | Page | Purpose |
|---|---|---|
| `/` | `HomeDashboard` | Dashboard status/home content |
| `/users` | `Users` | User-management table |
| `/users/add` | `FormDashboard` | Add-user form |
| `/projects` | `Projects` | Project-management table |
| `/projects/add` | `FormDashboard` | Add-project form |
| `/developers` | `Developers` | Developer-management table |
| `/developers/add` | `FormDashboard` | Add-developer form |

## Local Development

### Requirements

- Node.js 20 or a compatible recent npm-enabled version
- npm

### Installation and run

```bash
git clone https://github.com/HossamElnagar/Automate-S3-Deployment-via-CI-CD.git
cd Automate-S3-Deployment-via-CI-CD
npm install
npm run dev
```

Vite will print the local development URL, usually `http://localhost:5173`.

### Available commands

```bash
npm run dev      # Start the Vite development server
npm run build    # Create the production bundle in dist/
npm run preview  # Preview the production build locally
npm run lint     # Run ESLint
```

## Deployment to Amazon S3

The deployment workflow is defined in `.github/workflows/deploy.yml`.

### 1. Create or select an S3 bucket

The workflow currently syncs to:

```text
s3://hossam-deploy-react-app
```

The bucket must exist, be writable by the configured AWS identity, and be configured for static website hosting or CloudFront delivery if public browser access is required.

### 2. Add GitHub Actions secrets

In **Repository Settings → Secrets and variables → Actions**, add:

- `AWS_ACCESS_KEY_ID`
- `AWS_SECRET_ACCESS_KEY`

Use a least-privilege AWS IAM identity that can list and synchronize objects to the target bucket. Avoid storing AWS credentials in source code or committing them to Git.

### 3. Run the workflow

Open **Actions → Deploy React App to S3 → Run workflow**. The workflow is triggered with `workflow_dispatch`, so it currently runs only when manually started.

The workflow:

1. Uses Node.js 20.
2. Runs `npm install`.
3. Builds the application with `npm run build`.
4. Configures AWS credentials and the `us-east-1` region.
5. Runs `aws s3 sync dist/ s3://hossam-deploy-react-app --delete`.

> The workflow can fail if the IAM identity lacks permissions, the bucket does not exist, or repository secrets are missing or incorrect.

## AWS and SPA Notes

Because React Router handles navigation in the browser, an S3 static website setup should also route unmatched paths to `index.html` for direct access to nested routes. Configure the appropriate S3 website or CloudFront behavior for single-page application routing if those routes are accessed directly.

To invalidate a CDN cache after deployment, add an AWS CloudFront invalidation step if CloudFront is used in front of the bucket.

## Current Implementation Notes

- `TableDashboard` uses static placeholder rows and does not currently fetch or persist data.
- `FormDashboard` is a frontend demonstration form; submission is not connected to an API or database.
- `NotificationContext.jsx` provides context state, but notification behavior is still minimal.
- Sidebar entries for CMS and Live Chat do not currently have route destinations.
- The CSS and component structure are suitable for continued dashboard expansion.
- The workflow uses `npm install` rather than `npm ci`; CI reproducibility can be improved by using `npm ci` with the committed lockfile.

## Security Recommendations

- Scope AWS deployment credentials to the exact S3 bucket.
- Prefer GitHub OIDC with an IAM role instead of long-lived access keys when the workflow and AWS account support it.
- Store AWS secrets in GitHub Actions Secrets, never in workflow files or source code.
- Enable least-privilege bucket policies and block unintended public access unless public static website hosting is explicitly required.
- Add CloudFront, HTTPS, caching, and cache invalidation for production hosting when appropriate.

## License

No license has been specified in this repository. Add a `LICENSE` file if the project is intended for distribution or reuse.
