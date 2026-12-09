# Changelog

All notable changes to Regneflyt are documented in this file.

This changelog was introduced retroactively from the commit histories of the
current repository and its archived predecessor,
[`regneflyt-frontend`](https://github.com/vaags/regneflyt-frontend). Historical
entries are curated summaries and may combine closely related changes. Version
headings do not imply that corresponding Git tags or formal releases existed.
Dates on version headings are when those versions first appeared in
`package.json`; they are not independently verified deployment dates.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [2.59.20] - 2026-12-09

### Changed

- Align Paraglide client locale cookie attributes (`cookieSameSite: 'lax'`,
  `cookieSecure: 'auto'`) with the server hook, and enable the
  `paraglide/no-dynamic-message-access` ESLint rule to guard message
  tree-shaking.

## [2.59.19] - 2026-12-08

### Changed

- Upgrade `@inlang/paraglide-js` to `3.5.0` while preserving the existing
  `message-modules` output configuration.
- Refresh compatible runtime, framework, build, lint, formatting, and test
  dependencies, retaining TypeScript `6.0.3` (pending `typescript-eslint` and
  `svelte-check` TypeScript 7 support) and `@vercel/analytics` `2.3.0-canary`.

### Security

- Upgrade `@sveltejs/kit` to `3.5.2` and refresh tooling dependencies to resolve
  15 of 18 npm audit advisories (including direct SvelteKit advisories and
  transitive `cross-spawn`, `ws`, `zod`, and `fast-uri` issues).

## [2.59.18] - 2026-11-19

### Changed

- Target Node.js 26 LTS (`engines.node: "26"`), updating `@types/node` to
  `26.6.6` and `@sveltejs/adapter-vercel` to `7.0.5` for `nodejs26.x`
  deployment support.

## [2.59.17] - 2026-10-24

### Fixed

- Keep the selected theme when deleting progress, instead of falling back to
  the system theme after the next reload.
- Show an error instead of a success message when browser storage blocks part
  of a progress deletion; in-memory progress is still reset.
- Stop accepting answers once a timed quiz runs out, closing a brief window
  where the next puzzle could appear during wrong-answer feedback before the
  results page loaded.

### Changed

- `npm run verify` now enforces unit-test coverage thresholds across all
  domain, helper, and model modules.

## [2.59.16] - 2026-10-21

### Changed

- Refresh compatible stable build, test, lint, and formatting dependencies,
  retaining TypeScript 6.0.3, Node 24 typings, and the SvelteKit 3-compatible
  Vercel Analytics canary.
- Upgrade Paraglide to 2.29.1 for smaller generated localization payloads and
  improved locale handling; locale-dependent responses now vary by cookie,
  which can reduce shared-cache reuse.

### Security

- Upgrade happy-dom to 21.0.4 to fix ESM compiler code injection and opaque-origin
  iframe isolation in the test environment.

### Fixed

- Keep content-hashed app assets available offline when module requests differ
  from precache requests in their Origin header, while preserving Vary matching
  for documents and other resources.

## [2.59.15] - 2026-10-16

### Changed

- Upgrade the happy-dom test environment to 21.0.3, retaining its safer defaults
  for external stylesheet and iframe loading

## [2.59.14] - 2026-10-16

### Changed

- Upgrade SvelteKit to 3.1.0 for improved deployment recovery and update the
  Vercel adapter to 7.0.1; allow compatible stable releases through caret ranges
  while retaining exact resolved versions in the lockfile

## [2.59.13] - 2026-10-16

### Fixed

- Accept quiz answers only after each puzzle starts timing, preventing invalid
  attempt durations and lost progress during puzzle transitions
- Keep the app and dev tools usable when browser session storage is unavailable
- Preserve deliberate focus changes while the next quiz puzzle becomes ready
- Keep the keypad visually steady during quiz startup and puzzle transitions

## [2.59.12] - 2026-10-06

- Remove a flaky quiz layout e2e test that restated CSS values; focus
  obscuration tests already verify content stays clear of the bottom navigation

## [2.59.11] - 2026-10-06

- Enforce stricter end-to-end test lint rules: named timeouts instead of inline
  values, every test ending in an assertion, and the newest Playwright and
  typescript-eslint safety rules

## [2.59.10] - 2026-10-06

### Fixed

- Keep keyboard focus where the user moved it when a quiz starts, instead of
  pulling it back to the answer field shortly after the first puzzle appears

## [2.59.9] - 2026-10-06

- Update SvelteKit to 3.0.1 and refresh build, test, and lint tooling to their
  latest patch and minor releases; resolve `npm audit` advisories in
  transitive development dependencies

## [2.59.8] - 2026-10-03

- Remove the shallow-navigation focus workaround now that SvelteKit 3 preserves focus on shallow navigation by default

## [2.59.7] - 2026-10-03

- Upgrade to stable SvelteKit 3.0.0 and adapter-vercel 7.0.0

## [2.59.6] - 2026-09-25

- Bump svelte kit version

## [2.59.5] - 2026-09-25

- Refactor css: Nesting instead of BEM. Bump bundle size

## [2.59.3] - 2026-09-18

- Fix css regressions

## [2.59.2] - 2026-09-18

### Fixed

- Smoothly transition light/dark theme colors directly in CSS, without document
  snapshots, while respecting reduced motion.

### Changed

- Complete the vanilla-CSS migration by replacing the generated compatibility
  stylesheet and utility-oriented component markup with semantic tokens, global
  browser/accessibility policy, and scoped component and route styles.
- Preserve and strengthen keyboard-focus, forced-colours, reduced-motion,
  reflow, text-spacing, touch-target, and cross-browser accessibility contracts
  through computed-style and real-control end-to-end validation.

## [2.59.1] - 2026-09-17

### Changed

- Replace the Tailwind build, formatting, and editor toolchain with
  application-owned vanilla CSS while preserving the existing responsive,
  theme, forced-colours, reduced-motion, and WCAG AAA styling contracts.
- Decouple focus-indicator accessibility validation and contributor guidance
  from framework-owned classes and custom properties.

## [2.59.0] - 2026-09-16

### Changed

- Replace the multi-mode offline-analysis review framework with one deterministic
  tuning command that reports dedicated and all-operator progression, paired
  baseline/candidate mechanics, phase behavior, cooldown effects, and quiz
  composition in a versioned JSON artifact without automatic approval or
  regression verdicts.
- Standardize routine analysis on 100-step skill-cohort runs, retain 600-step
  progression as an opt-in stress workflow, and enforce the product's fixed
  0–100 skill scale in tuning snapshots.
- Preserve resolved tuning snapshots and field-level changes in analysis
  artifacts, distinguish gains truncated by the skill ceiling from gains blocked
  by puzzle difficulty, and expose penalties truncated by the skill floor.

## [2.58.6] - 2026-09-13

### Changed

- Run the complete verification gate locally before pushes while keeping Vercel
  deployments limited to smoke tests and lightweight build-artifact validation.
- Measure coverage against the persisted-store implementation and pin the npm
  version used for reproducible installs.

## [2.58.5] - 2026-09-13

## [2.58.4] - 2026-09-13

### Changed

- Upgrade Valibot to 1.5 for faster schema construction and stricter handling of
  unknown object keys.

## [2.58.3] - 2026-09-13

### Changed

- Speed up repeated unit-test runs with persistent Vitest transforms while
  retaining explicit per-file isolation and removing redundant mock cleanup.

## [2.58.2] - 2026-09-13

### Changed

- Centralize repository-wide TypeScript strictness across the application,
  domain, tooling, and service-worker configurations.

## [2.58.1] - 2026-09-13

### Changed

- Upgrade Playwright to 1.63 and use its first-class reduced-motion option for
  deterministic browser tests.
- Align release metadata with direct development on `main`, where every commit
  deploys production and therefore requires a version bump and dated changelog
  section.

## [2.58.0] - 2026-09-12

### Added

- Add a dedicated refresh control for generating another quiz preview.
- Add guided offline-analysis command-line help and argument validation.
- Add production-build end-to-end test support and client-bundle validation.

### Changed

- Define curated changelog and semantic-versioning expectations, and enforce
  synchronized package versions and release headings in the pre-commit hook.
- Reorganize the training model into framework-neutral domain modules with
  stricter architecture boundaries and updated contributor documentation.
- Centralize puzzle completion, streak, scoring, and skill-update rules in the
  quiz domain while keeping focus and animation orchestration in the UI.
- Improve timer cleanup across quizzes, result animations, and countdown
  displays so delayed work is cancelled when views are destroyed.
- Use the native popover API for the copy-link split menu and improve its
  keyboard behavior and viewport-aware positioning.
- Upgrade the SvelteKit, Vercel adapter, Paraglide, Svelte, Vitest, ESLint, and
  browser-test tooling used by the project.
- Preload the shared handwriting font and use stable font-display strategies for
  heading and logo rendering.
- Refine offline-analysis reports, adaptive-model utilities, test workflows, and
  release validation documentation.

### Fixed

- Preserve keyboard focus during shallow navigation and quiz-setting URL
  synchronization.
- Tighten mobile navigation and numpad spacing.
- Prevent legacy client-bundle imports and improve SvelteKit 3 installation
  compatibility.
- Avoid disrupting initial page resources when a service worker activates, and
  make service-worker registration and update handling more robust.
- Correct the displayed application version and system-theme translations.

### Removed

- Remove the unused Speed Insights integration.

## [2.57.2] - 2026-08-28

### Changed

- Hide the unanswered puzzle placeholder while the numeric answer field is
  focused, while preserving pending negative-answer feedback.

## [2.57.1] - 2026-08-28

### Added

- Validate quiz answers against the supported numeric range and provide clearer
  error feedback.

## [2.57.0] - 2026-08-27

### Changed

- Improve the numeric answer input's accessibility and keyboard semantics.
- Preserve the intended numpad focus after submitting an answer with the
  keyboard.
- Disable inappropriate autocomplete for quiz answers.

### Fixed

- Improve dark-mode form-control border contrast.

## [2.56.1] - 2026-08-02

### Changed

- Strengthen accessibility invariants across the interface and regression test
  suite.
- Narrow persisted data schemas to reject unreachable or invalid stored state.

## [2.56.0] - 2026-07-12

### Added

- Add progress codes for saving and restoring learner progress.
- Validate progress-code format and checksums before loading data.

### Changed

- Require confirmation before a loaded progress code replaces existing progress.

## [2.55.2] - 2026-07-05

### Fixed

- Return learners to their previous route when they cancel a quiz.

## [2.55.1] - 2026-07-05

### Changed

- Remove the page-level slide transition from settings navigation.

## [2.55.0] - 2026-07-05

### Changed

- Preserve expanded and collapsed panel state while navigating between routes.

## [2.54.0] - 2026-07-04

### Changed

- Reframe offline analysis around review-only findings and clearer comparison
  reports.
- Simplify adaptive-tuning validation and offline-analysis command-line
  configuration.

### Fixed

- Correct quiz-navigation view transitions and remove obsolete deferred
  navigation behavior.

## [2.53.1] - 2026-06-26

### Changed

- Replace the development simulation route with offline analysis for reviewing
  adaptive-tuning changes.
- Improve offline analysis comparisons and adaptive-difficulty tuning.

## [2.53.0] - 2026-06-18

### Removed

- Remove quiz replay from the quiz, results, and navigation flows.

## [2.52.0] - 2026-06-18

### Removed

- Remove next-focus and focused-practice flows from the quiz experience.
- Remove concept-history tracking and persistent concept-weakness feedback from
  quiz results.

## Historical development

Historical sections summarize development periods for which reliable release
boundaries cannot be established.

### Current repository — 2022-01-19 to 2026-06-17

#### June 2026 — learner feedback and maintenance

##### Added

- Add persistent concept-weakness feedback based on quiz history.
- Add focused practice for identified weaknesses before it was subsequently
  retired with the next-focus flow.

##### Changed

- Simplify the service worker and align project setup with the current
  SvelteKit configuration.
- Add explicit Node.js and npm engine requirements.

#### May 2026 — adaptive progression and analysis tooling

##### Added

- Guarantee a minimum positive skill gain after correct answers.
- Add dynamic difficulty windows for adaptive puzzle selection.
- Add a simulation page, tuning context, persisted developer tools, and
  algorithm-transparency views for inspecting adaptive behavior.
- Add keyboard access and responsive layouts for simulation tooling.

##### Changed

- Smooth the addition difficulty curve and simplify adaptive-tuning parameters.

##### Fixed

- Cap low-skill penalties to prevent hard resets of learner progress.
- Correct reset controls and contrast issues in analysis tooling.

#### April 2026 — navigation, onboarding, and results

##### Added

- Add a consolidated global navigation system and integrate the quiz numpad
  into the application shell.
- Add result cards, an onboarding panel, and a dedicated results route.
- Revise interface translations and add Open Graph metadata.

##### Changed

- Increase numpad touch-target sizes and improve small-viewport quiz and
  results layouts.
- Rework results presentation and preserve quiz skill levels in saved results.
- Refine adaptive quiz handling and learner-progression tuning.

##### Fixed

- Correct update notifications, service-worker error feedback, and quiz replay
  so replaying a quiz does not change skill levels.
- Correct viewport overflow and first-load transition behavior.

##### Removed

- Remove the day-streak feature.

#### March 2026 — adaptive learning foundation

##### Added

- Add adaptive learner profiles, weighted operator selection, and
  difficulty-aware skill updates.
- Add calibration for new learners, operator-specific progression, and shared
  skill state between adaptive and custom quiz modes.
- Add skill-change feedback, a skill dialog, combined skill percentage, and a
  persistent last-completed quiz with results navigation.
- Add localization, a settings route, page titles, panel expansion controls,
  global action navigation, and toast feedback.
- Add repeated-error guidance, puzzle star counts, and a delete-progress action.

##### Changed

- Tune scoring and progression separately for addition, subtraction,
  multiplication, and division.
- Gate negative subtraction answers on adaptive skill and remove the legacy
  negative-answer behavior.
- Replace the high-score display with combined learner skill.
- Improve theme transitions, language changes, preview refresh behavior, and
  results animations.

##### Fixed

- Prevent easy puzzles at high skill levels and correct progression near the
  maximum skill level.
- Correct unrestricted-mode completion, dialog focus restoration, navigation,
  stale theme backgrounds, and split-button overflow.
- Harden persisted and URL-supplied data and remove service-worker telemetry.

##### Removed

- Remove per-puzzle timeout behavior, obsolete score entities, the game-over
  component, and the share dialog.

#### February 2026 — modernization and dark mode

##### Added

- Add dark mode and improve dark-theme text contrast.

##### Changed

- Rework service-worker registration and update behavior.
- Modernize the application dependencies and Tailwind integration.
- Begin revising operator-specific puzzle scoring for multiplication, addition,
  and subtraction.

#### 2024

##### Added

- Add analytics.

##### Changed

- Refine user-facing wording.

#### 2023

##### Added

- Add an option to allow negative answers and always show quiz-duration
  settings.

##### Changed

- Update puzzle previews only when a setting affects the generated puzzle.
- Migrate the application to SvelteKit 2.

##### Fixed

- Exclude zero where random-number generation requires a non-zero value.
- Correct static-asset and service-worker handling.
- Correct maximum-number behavior and prevent negative answers at the lowest
  subtraction difficulty.

#### 2022

##### Added

- Add Web Share API support, high-score displays, and a custom numeric answer
  input.
- Add a get-ready countdown and show incorrect answers in results.

##### Changed

- Improve the addition puzzle algorithm, quiz difficulty tuning, and menu
  defaults.
- Improve semantic panel structure, keyboard behavior, and WCAG AAA contrast.
- Migrate through major SvelteKit updates.

##### Fixed

- Correct scrolling, server-side rendering, validation, service-worker, and
  layout behavior after the framework migration.

#### SvelteKit migration — 2022-01-19

##### Changed

- Move development from the archived
  [`regneflyt-frontend`](https://github.com/vaags/regneflyt-frontend)
  repository to this SvelteKit repository.
- Port the existing quiz, puzzle generation, scoring, settings, sharing, and
  results functionality.
- Restore offline support and deployment configuration after the migration.

### Predecessor application — 2020-07-06 to 2022-01-04

Development before the SvelteKit migration took place in the archived
[`regneflyt-frontend`](https://github.com/vaags/regneflyt-frontend) repository.

#### April 2021–January 2022 — final predecessor maintenance

##### Changed

- Update the predecessor application through Tailwind CSS and Tailwind CSS 3
  migrations.
- Simplify visual styling and add explanatory settings text.

##### Fixed

- Apply final security fixes before the SvelteKit migration.

#### January–March 2021 — difficulty and PWA refinement

##### Added

- Add a difficulty selector and shared difficulty levels for all operators.
- Add operator-specific addition and subtraction ranges.
- Add numeric input hints for mobile keyboards and clearer timeout feedback.
- Add visible focus styling for keyboard navigation.

##### Changed

- Improve puzzle generation and avoid undesirable double-zero combinations.
- Improve shared-quiz previews and compatibility with previously shared
  settings.
- Update asset caching and Workbox integration.

##### Fixed

- Correct service-worker and web-app manifest behavior.
- Correct hidden previews, puzzle submission, layout shifts, and control focus.

#### October–December 2020 — interface and results redesign

##### Added

- Add comparisons showing improvement or regression from the previous round.
- Add new result-card and puzzle-preview layouts, tooltips, and iconography.

##### Changed

- Consolidate settings menus and hide advanced options until needed.
- Improve mobile layouts, progress indicators, fonts, and card presentation.

##### Fixed

- Correct contrast, font rendering, flexbox cards, and mobile layout issues.

#### August–September 2020 — quiz and scoring refinement

##### Added

- Add quiz scoring, high scores, and additional result statistics.
- Add quiz-progress and timing refinements, including configurable puzzle time
  limits.

##### Changed

- Improve default quiz settings, answer validation, and shareable settings
  URLs.
- Improve puzzle generation and operator-specific configuration.

##### Fixed

- Correct quiz timing, result presentation, settings persistence, and
  service-worker behavior.

#### July 2020 — initial application

##### Added

- Create the initial Regneflyt math game with quiz start, cancellation, puzzle,
  and results flows.
- Expand the original addition-only implementation to support subtraction,
  multiplication, and division.
- Add configurable operators, number ranges, randomization, quiz duration, and
  URL-based settings for sharing configured quizzes.
- Add answer validation, automatic submission at a puzzle time limit, and
  result statistics.
- Add conditional unknown puzzle terms and decimal-free division puzzles.
- Add responsive layouts, custom checkboxes and radio controls, application
  metadata, icons, and Norwegian interface wording.

##### Changed

- Improve operator selection and allow multiplication and division to use
  multiple values.
- Debounce URL updates while changing settings.

##### Fixed

- Correct range-slider styling, browser layout conflicts, form structure, and
  puzzle equal-sign rendering.
