# TaskFlow Frontend

A Next.js web client for authentication, projects, tasks, comments, notifications, dashboards, team management, plans, and subscription billing.

It uses the Task Management API for data and authentication, React Query for server state, and the App Router for public and protected pages.

## Requirements

- Node.js 20 or later
- npm
- A running instance of the Task Management API

## Setup

Install dependencies:

```bash
npm install
```

Create a `.env.local` file in the project root and set the API origin:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

The API URL must include the backend origin but not the `/api` prefix. Do not commit secrets or credentials in `NEXT_PUBLIC_*` variables.

## Run

Start the frontend development server with automatic reload:

```bash
npm run dev
```

Open `http://localhost:3000` in the browser. The default API base URL is `http://localhost:5000`, and Swagger documentation is available at `http://localhost:5000/api-docs` when Swagger is enabled by the backend.

For a production build:

```bash
npm run build
npm start
```

Run lint checks with:

```bash
npm run lint
```

## Application modules

| Module | Route |
| --- | --- |
| Landing page | `/` |
| Login | `/login` |
| Registration | `/register` |
| Dashboard | `/dashboard` |
| Projects | `/projects` |
| Project details | `/projects/[id]` |
| Team | `/team` |
| Plans and billing | `/plans` |
| Settings | `/settings` |

## Authentication and session handling

- Login and registration are available through the public auth pages.
- Access tokens are kept in memory.
- Session restoration and renewal use the backend refresh endpoint and HTTP-only refresh cookie through the centralized Axios client.
- Protected pages wait for session restoration before rendering and redirect unauthenticated users to `/login`.
- App Router route groups `(auth)` and `(dashboard)` organize public and protected pages without changing their URLs.

Ensure `NEXT_PUBLIC_API_URL` matches the backend origin allowed by the backend CORS configuration. If refresh login fails in a local HTTP setup, verify the backend refresh-cookie settings; the frontend never reads or replaces that cookie.

## Projects and tasks

All authenticated users can list projects. Project members can open project details and tasks. Authorized users can create, edit, assign, and manage project work according to their role.

- Project dashboards include a three-column Kanban board for Pending, In Progress, and Completed tasks.
- Project members can drag tasks between statuses when their role permits it.
- Task details support editing, comments, and a single project-member assignee.
- Task comments support one JPG, PNG, or WebP image up to 5 MB.
- Project context can be used to request AI task suggestions.
- `@username` mentions in comments notify assigned users through the notifications API.

Only `SUPER_ADMIN` users can create or delete projects. Regular users see tasks they created, are assigned to, or can access through a project. Task creators and project creators can edit task details, assignees can update status, and `ADMIN` or `SUPER_ADMIN` users have expanded workspace access based on the backend rules.

## Dashboard, team, and notifications

- The dashboard displays workspace totals and visual summaries.
- The users-by-role chart is restricted to `SUPER_ADMIN` users.
- `ADMIN` users can search and view the user directory.
- `SUPER_ADMIN` users can update usernames, emails, roles, and reset passwords.
- The backend does not currently expose admin user creation or deletion, so the frontend does not show those actions.
- The header notification menu lists unread and recent notifications, refreshes periodically, and can mark one or all notifications as read.

## Plans and billing

The `/plans` page is available to `SUPER_ADMIN` users. It lists active plans, the current subscription, payment history, and plan limits.

Paid plan checkout uses Razorpay Checkout:

- The frontend creates an order through `POST /api/payments/create-order`.
- The backend determines the amount from the selected database plan.
- Razorpay Checkout collects the payment.
- The frontend sends the checkout response to `POST /api/payments/verify`.
- The backend verifies the signature and payment capture before activating the subscription.
- Repeated verification is handled as an idempotent operation.
- Subscriptions are one-time purchases and do not auto-renew.

The frontend is also prepared to display current subscription status and recent payment history through `GET /api/subscriptions/me` and `GET /api/payments/history`.

## Project structure

```text
src/
  app/          App Router pages and route groups
  components/   Shared UI and feature components
  hooks/        React Query hooks
  lib/          API clients and shared utilities
  types/        Shared TypeScript types
public/         Static assets
```
