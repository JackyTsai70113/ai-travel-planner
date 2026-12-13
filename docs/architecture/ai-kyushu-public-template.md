# AI Kyushu 公開行程網站公版

The default public trip UI uses the owner-authored `ai_kyushu` app as a visual reference: a dark navy navigation shell, indigo primary actions, concise trip and day summaries, compact date tabs, a focused daily header, route context, and a readable activity timeline. Responsive behavior stays in `web/src/responsive.css`.

The reference app's trip data is not imported. Its itinerary model contains trip-specific free-text fields and user tools that do not replace this repository's Canonical Trip. The website continues to project the validated public bundle and keeps Research, Planning, Optimization, Validation, and Rendering boundaries intact.

## Canonical Trip to public page

1. Trip metadata and dates feed the trip title, overview, and day tabs.
2. Scheduled day items feed the ordered timeline.
3. Validated transport legs feed route context and map actions; unknown routing stays unknown.
4. Place media and source links feed day and meal imagery only when the public bundle contains usable, attributable media.
5. Conditions, meals, reservations, and alternatives populate their existing dedicated sections.

The theme is `ai-kyushu-public` and is the default when a theme ID is absent or unknown. Public content still uses the repository's existing disclosure, attribution, responsive layout, and validation rules.
