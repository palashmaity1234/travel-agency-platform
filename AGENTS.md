
# TRAVEL AGENCY PLATFORM

## Project Objective
Develop a complete travel agency website and management platform.

## Technology Stack
- Frontend: Angular
- Backend: ASP.NET Core 10 Web API
- Database: PostgreSQL
- ORM: Entity Framework Core
- Styling: SCSS
- API: REST
- Testing: xUnit and Playwright

## Architecture
Use modular monolithic architecture.

Separate:
- Domain
- Application
- Infrastructure
- API
- Frontend

Use dependency injection and DTO-based APIs.

## UI/UX
Follow the approved travel agency reference design.

Primary colour: #073F83
Secondary colour: #173B57
Background: #DDF3FC
White: #FFFFFF

Use elegant serif headings, modern sans-serif
body text, rounded cards and soft shadows.

All pages must be responsive.

## Business Modules
1. Homepage
2. Destination Management
3. Package Management
4. Blog CMS
5. Customer Management
6. Enquiry Management
7. CRM
8. Quotation Management
9. Booking Management
10. Hotel Management
11. Ticket Management
12. Transportation Management
13. Vendor Management
14. Payment Management
15. Financial Management
16. Reporting
17. Notification Management

## Coding Standards
- Use async/await.
- Use nullable reference types.
- Use dependency injection.
- Validate all inputs.
- Use structured logging.
- Implement exception handling.
- Avoid duplicate business logic.
- Use reusable Angular components.

## Database Standards
- PostgreSQL.
- Foreign keys.
- Unique constraints.
- Appropriate indexes.
- UTC timestamps.
- Database migrations.
- Audit fields.

Never delete historical financial or booking records.

## Security
- Role-based access control.
- Secure authentication.
- API validation.
- Rate limiting.
- Secure file storage.
- No hardcoded credentials.

## Agent Rules
Before implementing a feature:
1. Read relevant requirements.
2. Inspect existing code.
3. Prepare an implementation plan.
4. Identify affected files.
5. Implement incrementally.
6. Write tests.
7. Run builds.
8. Report results.

Never modify unrelated modules.

Never deploy to production without human approval.

Never claim tests passed without executing them.

## Completion Criteria
Every feature must have:
- Functional implementation.
- Validation.
- Appropriate tests.
- Successful build.
- Updated documentation.
- Human review.