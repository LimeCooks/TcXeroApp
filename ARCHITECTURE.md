# Project Architecture

## Product Vision

Build a commercial Microsoft Excel add-in that allows
accountants and financial professionals to access, explore,
transform and import Xero accounting data directly into
Excel workbooks.

The application must not be limited to a fixed catalogue
of developer-created reports and tables.

Its primary differentiator is self-service dataset creation.

Users should be able to create new datasets without
requesting changes from the development team.

## Business Context

The initial client currently uses Rows (rowsapp.com),
an existing Xero Excel integration.

Their primary frustration is that some tables and fields
they require are not exposed by the existing application.

Adding unsupported tables requires contacting the vendor
and requesting development work.

The initial concrete requirement is access to Xero's
Account Transactions report, including all available columns.

The long-term product should address this broader problem
rather than exclusively implementing one report.

## Product Requirements

### Organisation Management

- Authenticate with Xero.
- Connect multiple Xero organisations.
- Select an organisation from inside Excel.
- Manage and revoke connections.
- Enforce user and organisation access permissions.

### Standard Reports

Provide supported Xero reports, potentially including:

- Profit and Loss
- Balance Sheet
- Trial Balance
- Account Transactions
- Aged Receivables
- Aged Payables

Actual availability depends on Xero API support,
permissions and licensing.

### Data Explorer

Allow users to browse available Xero data sources,
their properties and relationships.

Examples include:

- Accounts
- Invoices
- Invoice line items
- Contacts
- Payments
- Bank transactions
- Credit notes
- Purchase orders
- Tracking categories
- Fixed assets

The catalogue should be metadata-driven.

Use Xero's OpenAPI specifications where appropriate,
supplemented by endpoint-specific metadata.

### Custom Dataset Builder

Users should be able to:

- Select a data source.
- Discover available fields.
- Select and reorder columns.
- Rename columns.
- Filter and sort records.
- Expand nested objects and arrays.
- Define what constitutes a dataset row.
- Preview live results.
- Save and edit dataset definitions.
- Duplicate existing datasets.
- Share dataset definitions within their firm.
- Import and export dataset definitions.

The architecture should accommodate:

- Dataset joins
- Calculated columns
- Grouping and aggregation
- Cross-organisation reporting
- Advanced API parameters
- Expert configuration editing

### Excel Integration

- Native Excel task pane.
- Custom ribbon controls.
- Import into an existing or new worksheet.
- Create native Excel tables.
- Preserve appropriate data types.
- Protect existing workbook content.
- Refresh existing imported datasets.
- Refresh all managed datasets in a workbook.
- Persist dataset configuration in the workbook.
- Support large datasets through batched operations.

The architecture should accommodate custom Excel functions
and reusable workbook templates.

## Architectural Principles

1. Excel is the primary application frontend.
2. Xero communication occurs through the backend.
3. Dataset execution is metadata-driven.
4. Built-in and user-created datasets use the same engine.
5. Excel import logic is independent of Xero.
6. Financial data is retrieved on demand unless a justified
   caching or storage requirement exists.
7. The application is read-only with respect to Xero.
8. Multiple accounting firms and users must be supported
   by the architectural design.

## Planned Technology Stack

Frontend:

- React
- TypeScript
- Microsoft Office.js
- Fluent UI
- Microsoft Office Add-in tooling
- Add-in-only XML manifest

Backend:

- Node.js
- Express
- TypeScript
- Native Fetch API
- Xero REST APIs

Persistence:

- PostgreSQL
- Prisma ORM

Infrastructure:

- Docker
- Docker Compose
- HTTPS reverse proxy
- Git-based CI/CD
- Container registry
- Dedicated cloud production infrastructure

Repository:

- TypeScript monorepo
- npm workspaces

These are planned technology choices. Inspect the repository
to determine which components have been implemented.

Do not replace established technologies without discussing
the reason and migration implications.

## Target Repository Structure

```text
apps/
  excel-addin/
    src/
    manifest.xml
    package.json
  api/
    src/
      auth/
      xero/
      catalogue/
      datasets/
      organisations/
      middleware/
    prisma/
    package.json

packages/
  shared/
    src/
      types/
      schemas/
  tooling/
    eslint.config.mjs
    package.json

infrastructure/

docs/

AGENTS.md
ARCHITECTURE.md
ROADMAP.md
README.md
package.json
package-lock.json
.gitignore
.env.example
```

Adapt this structure to the actual generated Office project
without breaking its supported tooling.
The tooling workspace holds repository lint configuration and dependencies separately from the Office add-in tooling.

## System Architecture

```text
Microsoft Excel
  -> React Task Pane
      -> Office.js -> Excel Workbook
      -> HTTPS -> Backend API
                    -> Authentication
                    -> Organisation Management
                    -> Xero API Client
                    -> Data Source Catalogue
                    -> Dataset Execution Engine
                    -> PostgreSQL
                    -> Xero API
```

The frontend and backend should use a consistent,
same-origin HTTPS deployment where practical.

## Authentication

Use Xero OAuth 2.0 Authorization Code flow with a
confidential server-side application.

Use the Office Dialog API for authentication interactions
where appropriate.

Requirements:

- OAuth state validation
- Secure application sessions
- Encrypted token storage
- Refresh token rotation
- Serialized token refresh
- Scope management
- Organisation authorization
- Connection revocation
- Firm-level isolation

Xero authorization and application user authentication
are separate concerns.

The final application identity provider and session
architecture require an explicit design decision.

## Generic Dataset Engine

Do not implement a dedicated frontend and backend route
for every Xero table.

Introduce reusable concepts:

DataSource:

- Identifier
- Display name
- API operation
- Required permissions
- Supported parameters
- Response collection path
- Available fields
- Field types
- Pagination strategy
- Relationships
- Supported transformations

DatasetDefinition:

- Identifier
- Name
- Source identifier
- Selected columns
- Filters
- Sorting
- Row granularity
- Relationships
- Calculated fields
- Parameters
- Definition version

DatasetResult:

- Column metadata
- Normalized rows
- Execution metadata
- Warnings
- Pagination or continuation information

The backend resolves source identifiers against an
approved catalogue of read-only API operations.

Never allow arbitrary user-supplied URLs to be executed
using server-side Xero credentials.

## Proposed API Surface

```text
GET    /api/auth/status
GET    /api/auth/xero/connect
GET    /api/auth/xero/callback
POST   /api/auth/logout

GET    /api/organisations

GET    /api/catalogue
GET    /api/catalogue/:sourceId

GET    /api/datasets
POST   /api/datasets
PUT    /api/datasets/:id
DELETE /api/datasets/:id
POST   /api/datasets/execute
```

This is an initial API design, not an implemented contract.

## Excel Import Engine

The Excel integration should consume normalized dataset
results without requiring knowledge of Xero-specific
response structures.

Maintain a separate Office.js integration layer.

Handle:

- Destination validation
- Existing cell and table protection
- Unique table names
- Excel data types
- Currency and date formatting
- Formula injection prevention
- Large dataset batching
- Dataset identity
- Safe table refresh and resizing

## Financial Data Accuracy

Pay particular attention to:

- Cash versus accrual accounting
- Financial year boundaries
- Currency conversion
- Tax treatment
- Tracking categories
- Debit and credit conventions
- Nested record expansion
- Join cardinality
- Double-counting risks

Do not claim parity with native Xero reports without
validating the output against equivalent Xero exports.

## Persistence

PostgreSQL is intended to store:

- Firms
- Users
- Roles and permissions
- Organisation mappings
- Encrypted OAuth credentials
- Dataset definitions
- Dataset versions
- Application configuration
- Audit metadata

Avoid persisting raw accounting data unless a justified
requirement and approved security design exist.

A synchronized financial data warehouse is not currently
part of the intended architecture.

## Deployment

Development:

- Local Excel installation
- Sideloaded development manifest
- HTTPS frontend development server
- Local Node.js backend
- Local PostgreSQL container

Staging:

- Isolated hosted environment
- Separate database and Xero application
- Test organisations and controlled access

Production:

- Dedicated cloud infrastructure
- Production HTTPS endpoint
- Isolated database
- Encrypted backups
- Monitoring and audit logging
- Controlled deployments
- Private Microsoft 365 add-in distribution

Avoid exposing the database or internal services publicly.

## CI/CD

Validation:

- Dependency installation
- Lint
- Type checking
- Unit tests
- Build validation
- Manifest validation
- Secret scanning
- Dependency security scanning

Release:

- Versioned container images
- Container registry
- Database migration controls
- Staging deployment
- Approved production deployment
- Rollback strategy

Do not introduce unnecessary infrastructure complexity.

## Known External Dependency Risks

The free Xero developer tier supports many standard
accounting APIs.

The client's specific Account Transactions requirement
may depend on the newer Account Data API or restricted
journal data.

Premium API entitlement, security assessment requirements
and applicable licensing must be confirmed directly
with Xero.

Investigate whether the initial client's bespoke accounting
practice integration qualifies for developer fee exemptions.

Do not assume that an exemption grants premium API access.

The exact columns required by the client have not yet
been established.

## Official References

Microsoft Office Add-ins:
https://learn.microsoft.com/en-us/office/dev/add-ins/

Excel JavaScript API:
https://learn.microsoft.com/en-us/office/dev/add-ins/excel/

Xero Developer Portal:
https://developer.xero.com/

Xero OpenAPI Specifications:
https://github.com/XeroAPI/Xero-OpenAPI

Xero OAuth:
https://developer.xero.com/documentation/guides/oauth2/overview
