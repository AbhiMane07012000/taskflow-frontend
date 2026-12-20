This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Authentication

- Sign in at `/login` or create an account at `/register`.
- Dashboard routes wait for session restoration and redirect unauthenticated users to sign in.
- Access tokens are kept in memory. Session restoration and renewal use the backend's HTTP-only `jid` cookie through the centralized Axios client.
- Set `NEXT_PUBLIC_API_URL` to the backend origin (for local development, `http://localhost:5000`).

The backend currently sets the refresh cookie with `secure: true`. Verify that your browser accepts it in your local HTTP setup; if refresh fails after login, the backend cookie configuration or local HTTPS setup needs attention. The frontend does not read or replace the refresh cookie.

App Router route groups `(auth)` and `(dashboard)` organize public and protected pages without changing their URLs. Place future protected sections under `(dashboard)` so they inherit the shared authentication guard and workspace shell.

The dashboard only renders the “Users by role” chart for `SUPER_ADMIN`. The backend dashboard endpoint still returns role counts to all authenticated users, so this UI condition is not a backend security boundary.

All authenticated users can list projects. Project members can open and view project details and tasks; `ADMIN`, `SUPER_ADMIN`, and project creators can view and edit project details, assign/remove members, and request AI task suggestions. Only `SUPER_ADMIN` can create or delete projects. AI suggestions render as Markdown. Assignments are saved even if the optional email notification fails, and the UI reports that warning.

Project details include a three-column task board where authorized users can drag tasks between statuses. Selecting a task opens a details dialog for its description, status, editing, and single project-member assignee; there is no separate `/tasks` page. Task comments support one JPG, PNG, or WebP image up to 5 MB. `ADMIN` and `SUPER_ADMIN` can assign only project members, and must remove the current assignee before assigning another. Regular users see tasks they created, are assigned to, or can access through a project. Task creators and project creators can edit task details; assignees can update status; `ADMIN` and `SUPER_ADMIN` have workspace-wide task access. Task creation is available to admin roles; `SUPER_ADMIN` must also own or belong to the selected project. Only `SUPER_ADMIN` can delete tasks. Task priority and date fields are not exposed because the task API does not currently accept them.

The Team page uses the existing user directory API: `ADMIN` can search and view users, while `SUPER_ADMIN` can update usernames, emails, and `USER`/`ADMIN` roles or reset passwords. The backend has no admin user-create or delete endpoint, so those actions are not exposed.

The header notification menu lists the signed-in user's notifications, shows an unread count, refreshes periodically, and supports marking one or all notifications as read. Task comment `@username` mentions notify assigned users.

The Plans page lists active plans and can create a payment order for paid plans. The current backend does not expose payment verification or a current-subscription endpoint, so orders do not activate a subscription and the UI explicitly says so.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
