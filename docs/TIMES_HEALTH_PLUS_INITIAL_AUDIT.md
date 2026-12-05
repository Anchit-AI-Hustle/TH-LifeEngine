# Times Health+ — initial execution and release gates
Date: 2026-12-05. Source: user master execution directive, sections 1–38.
Scope: standalone portfolio demonstration unless official authorisation exists. ET/TOI distribution is excluded. This is an initial source audit, not completion certification.

## Findings verified from source
- Root page currently redirects to /lifeengine. Existing today view has habit, sleep and plan functionality. Do not replace it with a mock.
- package.json has Next.js/React/Supabase/pg/Blob dependencies. React 19 and React DOM 18 are inconsistent; confirm compatible versions and regenerate lockfile with npm before changing. No test script listed in package.json.
- Account-scoped db.getProfile uses signed currentUserId and per-account state key. No cross-account API disclosure demonstrated. Explicit route guards and no-store headers are defense in depth.
- app/api/v1/plans stores accepted plans in process memory, not durable storage; multi-instance persistence and deletion remain unverified.
- lib/storage/jsonStore.ts stores plain JSON at public Blob URLs. Unguessable object names are not private storage. Critical release blocker: move all account and health data to authenticated private storage or an approved encrypted database; migrate and verify existing data, revoke public URLs, audit old versions and backups. Do not delete existing data before verified migration and approval.
- Root layout loaded independently hosted portfolio JS/CSS across health screens. Removed on this branch pending trusted local equivalents. Verify no feature regression.
- Authentication uses mobile + four-digit PIN and signed cookies. Verify ownership verification, abuse resistance, recovery, revocation, stronger auth and minors' consent before production.
- Existing Parwah repo has substantial declared browser/database test suites. Existing LoosenUp repo has Capacitor iOS/Android dependencies and test scripts. Passing tests, cross-product authentication, branding and data integration not established by package inspection alone.

## Traceability (initial section-level baseline; expand each into atomic acceptance tests)
| ID | Directive sections | State | Acceptance gate |
| --- | --- | --- | --- |
| TH-01 | 1–6 | Partial audit | Inventory all routes, issues, PRs, actual brand references and dependencies; evidence per problem |
| TH-02 | 7–10 | Unverified | Desktop and mobile web plus installable native builds; verified brand assets, navigation, consent onboarding |
| TH-03 | 11 | Unverified | Parwah healthcare tasks, records, appointments, medication, prevention, remote caregivers, emergency, insurance organisation; consent-negative tests |
| TH-04 | 12 | Unverified | LoosenUp free coping, private individual routines, opt-in family/caregiver programmes, verified crisis pathways |
| TH-05 | 13 | Unverified | Yoga content and bookings from authorised sources, real completion tracking |
| TH-06 | 14 | Unverified | Run event discovery, training, verified registration/results and recovery |
| TH-07 | 15 | Unverified | Play venue inventory and transactional booking with concurrency tests |
| TH-08 | 16 | Unverified | Nutrition planning and grocery lists for individual and household, appropriate safety |
| TH-09 | 17 | Partial source audit | Consent-aware deterministic LifeEngine recommendations, editable plans, no unnecessary data transfer |
| TH-10 | 18–19 | Unverified | Reviewed CMS, free utility, individual/family/corporate entitlements, verified payment sandbox |
| TH-11 | 20–22 | Unverified | Shared calendar, opt-in notifications, moderation, lifecycle events with no private health targeting |
| TH-12 | 23–24 | Unverified | Role-limited admin, actual analytics and meaningful action definition |
| TH-13 | 25–26 | Partial; release blocked | Private storage, revocation, tenant isolation, safety, approved architecture and Indian regulatory review |
| TH-14 | 27–30 | Unverified | Performance, accessibility, journeys A–N, automated and device tests |
| TH-15 | 31–35 | Partial | CI, authorised deployment, verified commit, cost assessment, documentation, release gates |
| TH-16 | 36 | Scope exclusion | No ET/TOI article widgets, campaigns, or changes to external production |
| TH-17 | 37–38 | Partial | Atomic requirement reconciliation with evidence, blockers, links and no inflated score |

## Next executable sequence
1. Establish complete repository inventory, CI baseline and existing deployment identity. Fix dependency mismatches using actual install and build output, not guesses.
2. Design private storage migration in an isolated synthetic environment; test authenticated access, direct URL rejection, migration rollback, retention and deletion. No real healthcare records in test artifacts.
3. Implement shared identity/entitlements and purpose-specific family permissions. Treat subscription membership separately from consent; default deny; test revocation at APIs, search, summaries and cache.
4. Integrate existing Parwah and LoosenUp through explicitly authorised APIs or deep links. Do not exchange sensitive data until permission and purpose validation pass. Preserve standalone products and brands.
5. Implement remaining verticals in thin end-to-end slices (functional persistence, UI, failure states, admin and tests). Real commercial transactions only with verified integrations. Keep sandbox labelled.
6. Run platform build, security, functional and visual tests. No public healthcare launch until independent clinical/legal review and all critical release gates are passed.

## Verification
Changes are source-level only until CI and runtime evidence are available. No claim of deployed or fully tested status. Actual environment credentials and authorisation for third-party services remain to be established.
