
# Development Roadmap

## Current Status

The developer has:

- Generated a Microsoft Excel Office Add-in project
  using React and TypeScript.
- Successfully launched the add-in inside Excel.
- Received a proposed project-wide .gitignore.
- Established the intended product architecture.

The remainder of the application has not been confirmed
as implemented.

Inspect the repository to verify the current state.

## Milestone 1 - Repository Foundation

- [x] Generate Office Add-in project
- [x] Launch add-in inside Excel
- [ ] Verify Git configuration and .gitignore
- [ ] Establish npm workspace structure
- [ ] Establish frontend and backend boundaries
- [ ] Initialize TypeScript backend
- [ ] Configure shared TypeScript package
- [ ] Configure local PostgreSQL
- [ ] Configure environment validation
- [ ] Configure frontend-to-backend HTTPS development routing
- [ ] Establish linting and formatting conventions
- [ ] Establish unit testing infrastructure
- [ ] Establish CI validation pipeline
- [ ] Document local development workflow

## Milestone 2 - Authentication and Organisations

- [ ] Design application identity and authorization
- [ ] Establish firm and user data models
- [ ] Register Xero developer application
- [ ] Establish credential encryption strategy
- [ ] Implement application sessions
- [ ] Implement Xero OAuth authorization flow
- [ ] Implement Office authentication dialog
- [ ] Implement OAuth callback
- [ ] Implement secure token persistence
- [ ] Implement token refresh and rotation
- [ ] Retrieve connected organisations
- [ ] Enforce organisation-level access controls
- [ ] Implement organisation selection UI
- [ ] Implement connection management

## Milestone 3 - Application Shell

- [ ] Replace generated Microsoft sample UI
- [ ] Establish application layout
- [ ] Establish Fluent UI theme
- [ ] Establish navigation
- [ ] Establish connection status
- [ ] Establish organisation selector
- [ ] Establish dataset library page
- [ ] Establish dataset builder page
- [ ] Establish settings page
- [ ] Implement consistent loading and error states

## Milestone 4 - Generic Xero Data Engine

- [ ] Establish Xero API client
- [ ] Implement rate-limit handling
- [ ] Implement pagination strategies
- [ ] Implement API error handling
- [ ] Design data source schema
- [ ] Design dataset definition schema
- [ ] Design normalized dataset result schema
- [ ] Establish approved API operation catalogue
- [ ] Evaluate OpenAPI catalogue generation
- [ ] Implement field extraction
- [ ] Implement filtering and sorting
- [ ] Register Chart of Accounts as a supported source
- [ ] Register additional standard data sources

Chart of Accounts is a genuine supported product feature,
not a disposable prototype.

All sources must use the same dataset execution architecture.

## Milestone 5 - Excel Integration

- [ ] Establish reusable Office.js service layer
- [ ] Implement destination selection
- [ ] Implement worksheet creation
- [ ] Implement native Excel table creation
- [ ] Implement data formatting
- [ ] Implement workbook content protection
- [ ] Implement formula injection prevention
- [ ] Implement batched imports
- [ ] Implement import metadata
- [ ] Implement individual table refresh
- [ ] Implement workbook-wide refresh

## Milestone 6 - Self-Service Dataset Builder

- [ ] Implement dynamic source selection
- [ ] Implement dynamic field discovery
- [ ] Implement column selection and ordering
- [ ] Implement custom column labels
- [ ] Implement filters
- [ ] Implement sorting
- [ ] Implement nested object expansion
- [ ] Implement array expansion and row granularity
- [ ] Implement live dataset previews
- [ ] Implement saved dataset definitions
- [ ] Implement dataset duplication
- [ ] Implement definition versioning
- [ ] Implement firm-wide sharing
- [ ] Implement definition import and export
- [ ] Implement expert configuration mode

## Milestone 7 - Account Transactions

External API discovery should begin immediately rather
than waiting for this implementation milestone.

- [ ] Obtain client's native Xero report export
- [ ] Obtain equivalent Rows report export
- [ ] Identify every required column
- [ ] Map required columns against Xero API fields
- [ ] Confirm Account Data API entitlement
- [ ] Investigate bespoke integration fee exemption
- [ ] Confirm security assessment requirements
- [ ] Resolve missing field retrieval strategies
- [ ] Register Account Transactions data source
- [ ] Implement required endpoint-specific adapters
- [ ] Validate financial totals against native Xero reports
- [ ] Validate cash and accrual behaviour
- [ ] Validate required tracking and currency fields

This milestone has unresolved external dependencies.

## Milestone 8 - Advanced Dataset Engine

- [ ] Design supported dataset relationships
- [ ] Implement validated joins
- [ ] Implement calculated columns
- [ ] Implement grouping and aggregation
- [ ] Implement financial accuracy safeguards
- [ ] Implement multi-organisation queries
- [ ] Implement reusable reporting templates

## Milestone 9 - Production Readiness

- [ ] Complete application threat model
- [ ] Complete firm and tenant isolation testing
- [ ] Complete integration testing
- [ ] Complete Excel compatibility testing
- [ ] Complete financial accuracy testing
- [ ] Establish production container builds
- [ ] Establish cloud infrastructure
- [ ] Establish staging environment
- [ ] Establish production environment
- [ ] Establish database backup and recovery
- [ ] Establish monitoring and logging
- [ ] Establish deployment pipeline
- [ ] Establish production add-in manifest
- [ ] Validate private Microsoft 365 distribution
- [ ] Confirm Xero licensing compliance
- [ ] Complete client acceptance testing

## Future Product Capabilities

- Custom Excel functions
- Consolidated financial reporting
- Advanced reporting templates
- Scheduled refresh
- Additional accounting integrations
- Shared community dataset definitions

## Progress Tracking Rules

Only mark tasks complete when implemented and validated.

Record important architectural decisions in ARCHITECTURE.md.

Do not silently change milestone scope.

Keep this roadmap aligned with the actual repository.

## Current Next Step

Inspect the generated Office Add-in project.

Explain its existing structure and tooling to the developer.

Guide the developer through establishing the intended
monorepo and application foundation without replacing
working components unnecessarily.

Do not automatically implement the roadmap.
