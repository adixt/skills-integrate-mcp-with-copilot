# Activity Management Feature Roadmap

This checklist summarizes the major feature work identified from comparing our current repository to the `ActivityPass` project.

## New issues to create

- [ ] **Add persistent database-backed activity storage**
  - Replace in-memory `activities` dictionary with a persistent storage model.
  - Add a real database or ORM-backed layer so activity data survives restarts.
  - Support fields like title, description, schedule, capacity, and participants.

- [ ] **Add user authentication and role-based access control**
  - Implement login/auth for users.
  - Add roles for student, staff, and admin.
  - Restrict activity creation/editing to staff/admin only.
  - Protect signup/unregister so only authenticated students can manage their enrollments.

- [ ] **Add student profile management and activity endpoints**
  - Add endpoints for fetching and updating student profile data.
  - Add student-specific activity listing and application endpoints.
  - Track participation history in the backend.

- [ ] **Add staff/admin activity creation and management UI**
  - Add admin/staff pages or API paths for creating and editing activities.
  - Add activity detail views with capacity, requirements, and schedule fields.
  - Add endpoints to list students and activities with administrative stats.

- [ ] **Add eligibility rules, scheduling checks, and capacity enforcement**
  - Add signup validation based on eligibility and capacity.
  - Enforce max participants and prevent overbooking.
  - Add optional schedule conflict detection and registration windows.

- [ ] **Upgrade frontend to modern UI with bilingual support**
  - Migrate UI to React + TypeScript and modern styling.
  - Add responsive design and improved user experience.
  - Add English and Chinese language support if desired.

- [ ] **Add deployment and setup automation**
  - Add a bootstrapping script for local setup.
  - Add `.env` configuration support and documentation.
  - Add deployment tooling or documentation for production usage.
