# Times Health+ — master directive addendum
Effective 2026-12-05. This is the mandatory device-specific acquisition override. It supersedes conflicting acquisition instructions in every previous product specification. All unrelated requirements remain in force. Read alongside TIMES_HEALTH_SOURCE_INTEGRITY.md.

## Desktop
No app acquisition rendering, footer or navigation links, download badges, QR codes, sticky or floating prompts, pop-ups, Health Orbit or acquisition animation initialization, acquisition assets or analytics. Desktop is a full independent wellness experience. Replace promotional space with discovery, participation, verified content, My Wellbeing and real activities. Do not rely on CSS hiding.

## Mobile website
Only eligible mobile browsers with an independently verified, compatible official store release may show one compact contextual Health Orbit. It must be dismissible, persist dismissal, respect reduced-motion, never cover My Wellbeing or bottom navigation, never interrupt an active activity, and link directly to the verified platform-specific store listing. Choose page-specific yoga, running, training, nutrition, calm, family care or recovery visuals without using sensitive data. The default is no promotion if release or eligibility is uncertain. Current unsigned IPA, debug APK and Web Clip are developer previews and cannot satisfy the official-release gate. Existing legacy installation landing routes redirect to the full website; direct historical developer artifacts are not acquisition destinations.

## Installed iOS, Android and standalone/PWA
No acquisition promotions. Prioritise activation, relevant actions, progress, achievements, family care, calm, community and content. Detect installed context using Capacitor bridge, explicit wrapper marker, standalone display mode, iOS standalone property and conservative browser signals. Current wrappers are previews; real native device verification remains required.

## Tablets and eligibility
Conservative default: no tablet promotion. Evaluate mobile layout, touch and coarse pointer, OS and browser, embedded webview or native markers, standalone, dismissal, official release, page/anchor, activity state and foreground visibility. Neither viewport nor UA alone is sufficient. SSR and pre-hydration must render no promotion. Load the Orbit module only after the centralized eligibility function returns a verified release. Do not emit acquisition tracking on ineligible devices.

## Design across platforms
Keep the single My Wellbeing tracker and next-action hub near the top. Make authentic programme and race imagery central; distinguish editorial photographs from conceptual illustrations. Use responsive, restrained layered spatial depth, perspective, time-based choreography and contextual motion for yoga, running, training, fitness, nutrition, family and mental wellbeing. 4D/5D describe time-based and responsive visual effects, not literal extra-dimensional rendering. Motion must never block a real task, must stop offscreen, and must respect reduced-motion preferences. Preserve all source integrity, functional, accessibility and security requirements. Do not pretend signed native application builds or secure backend features exist when they do not.

## Acceptance
Verify every consumer and executive route for desktop, narrow desktop, iPhone browser, Android browser, tablet, native iOS/Android simulation and standalone context. Fail for any unverified acquisition link, duplicate promotion, bottom acquisition tab, unnecessary Orbit initialization, obstructed controls or horizontal overflow. Capture screenshots and browser recordings; test future eligible scenarios using synthetic release fixtures, never expose those fixtures in production. Physical device tests and actual store listings are separate release gates. Complete CI, visual review and interaction testing before marking transformation complete.

## Release policy
acquisitionPolicy.ts is the reviewed source of truth for the official release manifest. It is intentionally empty. Before enabling any release, verify the publisher identity, application identifier, store listing, regional availability and installability, document evidence and review date, update the release manifest and extend positive browser tests against the approved release. No new account or paid release is assumed. Never bypass the isolated legacy health-data backend to satisfy this directive.

## Naming override
The single consumer-facing daily tracker and next-action experience is named **My Wellbeing**. Technical descriptions use **daily action hub**. This supersedes the former assistant name in all prior prompts, Mermaid diagrams, UI, navigation, case studies and tests. Never introduce a second tracker.
