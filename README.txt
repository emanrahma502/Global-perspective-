THE GLOBAL PERSPECTIVE — APP STARTER

WHAT THIS IS
A mobile-friendly installable PWA interface prototype for the club:
- invitation-code entry screen
- purpose and activities
- announcements board
- sample members directory
- quarterly vice-president election information
- president-only demo desk for drafting announcements

IMPORTANT SECURITY LIMITATION
This is a FRONT-END DEMO, not a secure membership system.
The two demo codes are visible in app.js and can be discovered by anyone.
The president demo area is NOT protected against a technically capable user.
Announcements are stored only in the current browser and do not sync to other members.
Do not use real student names, contact details, passwords, private notices or actual election votes.
Do not use this demo to control real membership or run a real election.

DEMO CODES
Member: GLOBE-DEMO
President preview: PRESIDENT-DEMO

PUBLISH WITH GITHUB PAGES
1. Upload index.html, style.css, app.js, manifest.webmanifest and sw.js to the ROOT of your existing repository.
2. Keep index.html all lowercase.
3. GitHub repository → Settings → Pages → Deploy from a branch → main → /(root).
4. Wait for deployment, then open your Pages URL.
5. On a supported phone browser, use the browser menu and choose Install app / Add to Home screen.

WHAT IS NEEDED FOR THE REAL PRIVATE APP
Before real student use, connect a secure backend such as Supabase:
- server-side invitation-code validation and one-time/limited-use codes
- individual member accounts and secure sessions
- president role stored and checked on the server, never in front-end code
- database-backed announcements and member roles
- audited election setup and one-person-one-vote rules, with secret ballots
- minimal data collection and appropriate adult/school safeguarding approval

The current prototype is deliberately not a real login system.
