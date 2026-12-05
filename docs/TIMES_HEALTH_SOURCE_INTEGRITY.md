# Source integrity and first-party screen contract
Verified source snapshot: 2026-12-05 (IST).

## Authoritative catalogues
- Bengaluru 2026: 20 December 2026, 3K/5K/10K/21K, https://timeshealthplus.com/times-events/marathon/bengaluru/2026
- Mumbai 2027: 14 February 2027, 3K/5K/10K/21K, https://timeshealthplus.com/times-events/marathon/mumbai/2027
- Delhi 2027: 28 March 2027, 3K/5K/10K/21K, https://timeshealthplus.com/times-events/marathon/delhi/2027
- Hyderabad 2026: completed 25 October 2026; ET event coverage https://m.economictimes.com/news/india/times-internet-half-marathon-hyderabad-celebrating-a-successful-race-and-the-people-behind-it/articleshow/135354745.cms; date corroborated by https://mytimes.run/race/times-internet-hyderabad-half-marathon-2026-hyderabad-2026-10-25. Not an upcoming event.
- Delhi 2026: completed 29 March 2026; https://timeshealthplus.com/times-events/marathon/delhi/2026. Do not reuse its 2K category or venue for Delhi 2027.
- Yoga: five programmes and instructor names from https://timeshealthplus.com/TH/plans.
- Diet: https://timeshealthplus.com/TH/diet-plans.
- Labs: https://www.1mg.com/labs; checkups: https://www.apolloclinic.com/health-checkup-packages; doctor discovery: https://www.apollohospitals.com/book-doctor-appointment/india; benefits: https://www.timesprime.com/categories/health. External services, no partnership or shared inventory established.

## Rules
1. Source catalogue is shared by homepage and native detail routes. Record source and verification date per changing data item. Do not infer event dates, availability, pricing, benefits, sponsors, venue, reporting time, eligibility, or live class schedule. The official yoga page labels displayed batch times PST; do not present as IST without confirmation.
2. Upcoming race cards must match city/year/date/category and route; past events separated. Do not use previous event photographs as current city-specific promotional assets. Obtain exact official images before claiming fidelity.
3. First-party screens mean application-owned routes and components, not iframes or external full-page redirects. An external booking or registration link is a clearly marked provider handoff, not an integrated checkout.
4. No fabricated medical data, doctor profiles, confirmed appointments, price quotes, payment success, race bibs, family consent, or treatment plans.
5. Reverify snapshots before a presentation and on source change. Automated browser regressions validate internal consistency, not live source freshness.

## Remaining first-party requirements
- Secure sign-up/sign-in, account recovery, profile, durable My Health dashboard, private records, consent and deletion, transactional data store.
- Port remaining 15 LoosenUp games and full adapted Parwah workflows; validate feature fidelity. Existing three local games and care planner do not establish complete migration.
- Secure authorised yoga class/attendance/subscription, race registration/payment/result, nutrition, provider availability/booking and entitlement APIs. Do not expose legacy backend until storage and consent security reviewed.
- Separate genuinely native Android/iOS UI implementations and signed/device-verified packages; current Capacitor wrappers use the web UI.
- Source asset audit, clinical review, privacy/terms, commercial/legal review, full end-to-end release acceptance.

## Consumer engagement design rule (2026-12-05)
The homepage must have one unified daily tracker and action hub, not two independent widgets. Progress, the next unfinished action, direct access to activities, and service search belong together. Never duplicate the recommended action in a separate card or require a user to discover a service before acting. Keep the daily hub compact, above the flagship cards. Preserve real self-reported progress; never fabricate activity or imply cross-device sync without accounts. Evaluate changes by time-to-action, action completion, repeat usage, D1/D7/D30 retention, and accessibility, not number of widgets. These are target measurement criteria, not measured uplift.

## Content and image audit — 5 December 2026
- Race listings: rechecked all three organiser pages. Dates: Bengaluru 20 Dec 2026; Mumbai 14 Feb 2027; Delhi 28 Mar 2027. 3K untimed; 5K/10K/21K timed. No unverified event venue, live price or availability imported. Past dates checked with event pages and independent race results/coverage.
- Yoga: official programme list and instructors matched; exact five source image IDs 121644504, 121644509, 121644507, 121644506, 121644505. Source references verified from https://timeshealthplus.com/TH/plans. Browser decode still required, because direct source image fetch could not be inspected with the public search tool. Do not claim an image review merely from a source URL.
- Run photograph: actual Delhi 2026 10K editorial coverage, https://timesofindia.indiatimes.com/india/experience-meets-performance-in-3039-age-group-10k-mens-category/articleshow/130642868.cms. Label it as past-event imagery, never as a future edition photograph.
- Diet stories: original https://timeshealthplus.com/TH/diet-plans; individual self-reported experiences, not guaranteed outcomes. Yoga attendance/streak: member's public LinkedIn post. Running stories: TOI CXO Run article, 9 Apr 2026.
- External providers: Tata 1mg labs, Apollo Clinic checkups, Apollo Hospitals doctor search, Apollo 24|7 pharmacy and Times Prime health offers were checked against provider listings. Links are handoffs, not evidence of integrated bookings, price or availability. Other health service artwork is illustrative SVG, not clinical or provider photography.
- Consumer copy: no source-verification timestamps or ambiguous audit CTAs in primary page content; retain relevant safety and independence disclosures. Race past-edition CTAs must describe their destinations. Explore labels must not promise removed checklists. The screenshot countdown bug was caused by automatic placement into a 24px icon column; explicit full-width card rows replace it. QA must assert countdown text fits, not merely check page width. Added 440px iPhone-size coverage and all-page image decoding.
- Outstanding: visual human review and image-use permission for production, actual Safari/device test, provider availability and source freshness, all native feature ports, accounts, transactions, data privacy and commercial review. This is an independent concept, not an authorised Times product.

## Mandatory acquisition override
See [master directive addendum](TIMES_HEALTH_MASTER_DIRECTIVE.md). It supersedes earlier installation CTA requirements. The current release manifest is empty because only preview packages exist. Do not re-enable promotions before official publisher and installation verification.
