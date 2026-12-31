# WK Workouts — Store legal pages

Static pages and copy for the Google Play (and App Store) listing of the **WK Workouts** app.

**Pages to publish** — each in every language of `lang.js` (below):
- `index.html` — landing page linking everything below
- `company.html` — company/legal-identity information (business name, NIP, REGON, address) —
  this is the "organization ownership" page for Google Play Console
- `privacy-policy.html` — Privacy Policy
- `terms-of-service.html` — Terms of Use, the name the app links them by (its file keeps the old name, which every
  link in use names)
- `delete-account.html` — Delete your account & data: how to delete an account, or part of its data
- `support.html` — Support / contact page
- `lang.js` — the site's languages, and the one script of every page (below)
- `styles.css` — shared styling (theme-aware, mobile-first)

**Reference docs** for the stores' consoles are not here: they are workouts-frontend's `store-listing/` — the
descriptions under each store's `metadata/`, the Play Data safety answers in `google-play/data-safety.md` and Apple's
App Privacy label in `app-store/app-privacy.md`. They follow these pages.

**Tools (do NOT publish — `tools/`, kept out of the upload by `.assetsignore`):**
- `tools/check-site.mjs` — `node tools/check-site.mjs` checks every page against `lang.js` and the
  language rule case by case; `--fix` writes each page's `hreflang` alternates. Run it after every
  change. Node alone, no dependency. It also fails on a long dash (the em dash, or the horizontal bar and the two- and
  three-em dashes that stand in for it) anywhere in a page, `lang.js` or `styles.css`, a comment included: every
  language writes the en dash between spaces, " – " (workouts-frontend `docs/translation-guide.md` §6, NAV-50).

**Drafts (do NOT publish — `drafts/`, kept out of the upload by `.assetsignore`):**
- `drafts/watches.md` — what the watch apps add to the privacy policy, the account-deletion page and
  the Terms (EN + PL). The Apple Watch's part is on the pages, in every language, since 27 October
  2026 (workouts-frontend `docs/languages-plan.md`, LANG-43), and Wear OS's and Garmin's since
  7 December 2026 (`docs/roadmap/ecosystem-plan.md`, ECO-28), where the pages are the text's one
  source; what is left is Amazfit's, published with that watch's launch, in every language of the
  site, by the change that deletes the draft.
- `drafts/lang-21/<code>.md` — each language's briefing from its draft: what it chose, what it
  adapted, the labels it was unsure of and the questions it had for a lawyer. Its language was
  published on 27 October 2026 without a lawyer's review (`docs/languages-plan.md`, LANG-D10), and the
  briefing is kept as the record of those choices and questions, should a lawyer ever read the text.

The pages use only relative links, so they work under any domain or subpath without edits.

**This repo is the only source of the legal texts.** They are published at `https://wkworkouts.com`,
the app's own domain, since SOC-30 (workouts-frontend `docs/roadmap/social-plan.md`), and nothing else
holds a copy. Their address until then, `https://wkubasik.pl`, answers every path with a permanent
redirect to its twin there – `https://wkubasik.pl/privacy-policy.html?lang=pl` to
`https://wkworkouts.com/privacy-policy.html?lang=pl` – so an older app, a store's field and an e-mail
already sent still land (`worker.js`, below):

- The app links to them (`billing.legal` in `workouts-frontend/src/environments/`): the paywall and
  the Settings hub open `…/terms-of-service.html?lang=<the app's language>` and
  `…/privacy-policy.html?lang=…`, the app's code as its list writes it (`en`, `pl`, `de`, `es-419`,
  `fr`, `it`, `pt-BR`, `uk`). A release build links a language only once its texts are published
  here, and English's until then.
- The backend answers the URLs older builds link to, `https://workouts.wkubasik.pl/legal/{en,pl}/{terms,privacy,delete-account}`,
  with a permanent redirect to the matching page here (`LEGAL_SITE_URL`, backend `deploy/README.md`,
  "Legal pages"). It holds no text of its own.
- A change to what the app or the backend processes, keeps or sells is a change to these pages. They
  were last brought in line with the code on 5 October 2026 (the AI Coach's credit pool and
  top-ups, SUB-31 … SUB-35), on 14 October 2026 (Apple's refund requests answered through
  RevenueCat, with the buyer's consent, ACO-06), on 25 October 2026 (the Terms' §18 on the
  versions in other languages and the Privacy Policy's line on asking in your own, LANG-21), and on 26 October 2026
  (LANG-44: the Settings row the pages name, one name for the Terms and one for the deletion page, the problem reports'
  legal bases, Firebase Cloud Messaging gone from the Android app and from §4, and Polish in neutral address), and on
  27 October 2026 (LANG-43: the Apple Watch, which the app has carried since 1.1.8 — the Privacy Policy's "Apple
  Watch" part and its lines in §2, §3 and §4, the account-deletion page's watch, and the Terms' §2 and §8), and for
  the app release that brings its two switches (LANG-56: body measurements on the explicit consent of *Use my body
  measurements*, Apple's refund questions answered only once *Answer Apple's refund questions* is switched on, the
  watch's health data on Apple Health's permission, and the Terms' §16 asking for acceptance of a change that takes
  anything away or adds to the price). Publish that change when the app release carrying the switches is out.
  On 6 November 2026 they were brought in line ahead of the code, as Google Play's Health Connect declaration needs
  (workouts-frontend `docs/roadmap/ecosystem-plan.md`, ECO-27): the Privacy Policy's "Apple Health and Health
  Connect" part — what the phone saves to its health store, the workouts an iPhone reads only to save none twice, the
  body weight read on consent — with its lines in the Apple Watch part, §2's usage events, §3 and §4, and the
  account-deletion page's phone. The app release that brings it (ECO-01 … ECO-04) follows; every switch it names is
  off until the person turns it on, so the text is true of the app before that release too.
  On 9 November 2026 they were brought in line ahead of the code again (workouts-frontend
  `docs/roadmap/social-plan.md`, SOC-24): the Terms' sections 19 to 22 (shared plans, invitations, groups, the age
  question, the community rules, reports and moderation, a trainer's client's consent), the Privacy Policy's "Sharing
  and training with others" with its lines in §2's Notifications, §3, §4, §5 and §7, and the account-deletion page's
  "At once". Every part is worded by feature, so the text is true of the app before each part ships.
  On 15 November 2026 the invitation's reward was drafted ahead of the code (workouts-frontend
  `docs/roadmap/CHECKLIST.md`, OPS-03; `docs/roadmap/monetisation-plan.md`, §B.7, §G.8, MON-08): four points after
  "Inviting friends" in the Terms' section 19 — a month of Pro each once the invited friend has trained, a month saved
  while Pro is paid for or held for good, the limits, and that the rewards may end — a clause in section 4, and the
  Privacy Policy's "Invitations" and its row in §3 for what a reward keeps. It was published the same day without a
  lawyer's reading, by the product owner's decision (workouts-frontend `docs/roadmap/README.md`, O-11: no lawyer reads
  the legal texts; the owner reads the English and the Polish); it takes effect only once every account has been told,
  14 days ahead (section 16), by the admin console's notice (the backend's `deploy/README.md`, "Terms notice"). That
  notice is not sent, by the product owner's decision of 20 November 2026, with about one active account (frontend
  `docs/roadmap/MANUAL.md`, M-83): until one is, section 19's "Anything it brings is described in the app" stands.
  On 20 November 2026 the app's new name, *WK Workouts*, was written in place of *Workouts* on every page, in every
  language (workouts-frontend `docs/roadmap/design-plan.md`, DES-15; `docs/roadmap/README.md`, D-16, O-14), to be
  published with the backend's rename by 7 December, before the store submission of the release that renames the app. The noun stays a noun —
  English's "Workouts saved to Apple Health…", and German's *Workouts*, the word for workouts — and German says "die
  App WK Workouts" and "Konto bei WK Workouts" where it wrote "Workouts-App" and "Workouts-Konto", as the app's own
  German never builds a compound on the name. A name changes none of the Terms' rights or duties, so no notice was
  sent for it (section 16; O-11) and no page's *Last updated* moved. The addresses and `?lang=` are as they were.
  On 2 December 2026 every em dash the pages wrote, 939 in every language, became the en dash between spaces, " – ",
  and so did the one of the title `lang.js` gives a page (workouts-frontend `docs/roadmap/navigation-plan.md`, NAV-50):
  the product owner decided that day that nothing a person reads writes the em dash, since a text full of it reads as
  one a machine wrote. Each dash took its place as it stood, a comma or a semicolon after a closing one kept, and no
  word changed. Punctuation changes none of the Terms' rights or duties, so no notice is sent for it (section 16;
  O-11) and no page's *Last updated* moved. Merging it publishes it: the product owner's step, by 16 December
  (workouts-frontend `docs/roadmap/MANUAL.md`, M-97).
  On 6 December 2026 the Privacy Policy's AI Coach part gained *A plan from a photo or a PDF*, in every language,
  ahead of the code (workouts-frontend `docs/roadmap/welcome-plan.md`, §B.6, WEL-19): the photos, screenshots or PDF
  a person picks for the coach to read, sent through our server to Anthropic so that the app can show the plan as a
  draft, never before the coach's notice is accepted; nothing of them kept on our server or in our logs – counts, the
  outcome and the request's cost and size alone – and kept by Anthropic under the terms, and for the time, of the
  coach's messages (section 4); its legal basis the coach's. Sections 3, 4 and 5 already say the rest – what a
  request's cost and size are kept for, who Anthropic is, where it processes – and the Terms and the account-deletion
  page name nothing a file changes. It is worded by feature ("Where the app offers it"), so it is true of the app
  before the January release, which brings the import (WEL-09): that release's notice names a photo or a file and is
  asked again of every account before anything is sent, which is how the change is told in the app (section 8). No
  lawyer reads it (O-11): the product owner reads the English and the Polish, confirms Anthropic's retention on the
  day, and merges, which publishes it – by 14 December (workouts-frontend `docs/roadmap/MANUAL.md`, M-47), before
  the stores' privacy answers are entered as `store-listing/app-store/app-privacy.md` and
  `store-listing/google-play/data-safety.md` say, and before the January release is submitted. The backend sends a
  file to Anthropic inside its request and keeps none with the provider apart from it, or the paragraph's "same
  terms, and for the same limited time" stops being true. The same change put French's narrow no-break space
  (U+202F) where 25 plain ones stood before a colon or a semicolon and inside « », on the Privacy Policy, the Terms
  and the account-deletion page – whitespace alone, so no Terms date moves – and wrote the Polish Privacy Policy's
  one "logów" as "dzienników", the page's word for the server's logs.
  On 7 December 2026 the pages gained what the app's connections send and keep, in every language, ahead of the
  code that brings each (workouts-frontend `docs/roadmap/ecosystem-plan.md`, ECO-28; its §G.4). The Privacy Policy's
  part "Apple Watch" became **"Watches"**: Wear OS beside the Apple Watch – its record for Health Connect, written by
  the phone only with *Save watch workouts to Health Connect* on – and Garmin, which meets the phone at our server
  (the relay): what is kept of a paired watch, what passes through the relay and for how long, the activity a Garmin
  watch saves to Garmin Connect, which we never receive. Two new parts follow it: **"Strava"** – the connection, kept
  as Strava's number for the account and encrypted tokens; what a post holds and that it is kept 48 hours at most,
  then only as posted with Strava's number for the activity; nothing ever read from Strava – and **"Your data in
  other apps"** – a personal token or an assistant reading the training, read-only, never the body measurements or the
  coach's conversations, the key kept as a hash, the service that reads it holding it under its own terms. With them:
  the usage events, crash reports and problem reports of section 2, five rows and two sentences in section 3, Strava,
  Garmin and "a service you gave access to" in section 4 as controllers of their own, a paragraph in section 5; the
  account-deletion page's "What you connected", its "At once" for a Garmin watch, its "After 30 days" and its last
  two items; and the Terms' section 2, which names an app for the watch and what a Wear OS or a Garmin watch needs.
  Each fact was read from the code – the backend's `strava` and `watch` packages, the watches' own – but the part on
  other apps, whose backend is not built (ECO-23 … ECO-26): it says only what that plan decided, and ECO-23 … ECO-26
  are held to it. Every part is worded by what a person uses ("where the app offers it", "where the app is offered
  for them"), so the pages are true of the app before Wear OS's launch (the January release), Strava for everyone,
  Garmin's switch and the release that brings the tokens. `drafts/watches.md` records where the code had moved on
  from the draft, and keeps Amazfit's part. The Terms' change adds a watch's requirements, takes nothing away from
  any plan and adds nothing to what anyone pays (section 16); it is a commit of its own, so that it can wait for a
  notice if the product owner sends one (M-83 sent none, with about one active account). No lawyer reads it (O-11):
  the product owner reads the English and the Polish and merges, which publishes it, the pages dated the day the
  text was written – before Google Play's declaration of a Wear OS watch's heart rate and calories is filed against
  it (workouts-frontend `docs/roadmap/MANUAL.md`, M-40) and before the January release is submitted.
  On 8 December 2026 the pages gained what the AI Coach's taster, its memory and its ratings keep, in every language
  (workouts-frontend `docs/roadmap/CHECKLIST.md`, OPS-04; `docs/roadmap/coach-plan.md`, §B.1, §B.2, §B.5, §G.6). The
  Terms' section 7 has a point of its own, **"Trying the coach"**: a taster on the Free or Pro plan, started by the
  first message, free and no purchase, one for each account and one for each phone, its credits used first and gone
  30 days after it started – subscribing meanwhile changes nothing –, never carried over or extended, with no weekly
  check-ins and, like every credit, no cash value; and that the taster may stop being offered. The 30 days are the
  backend's `ai.credits.taster-days` (`AI_CREDITS_TASTER_DAYS`), which the app shows nowhere: a change of that
  setting is a change of this point. The Privacy Policy's AI Coach part has three paragraphs before *A plan from a
  photo or a PDF*: **"Trying the coach"** – the app's installation identifier sent with the claim, kept only as a
  keyed one-way hash with the account, the platform and the day, for twelve months from the claim and past the
  account's deletion (the backend's `ai_taster_claim`, `AiTasterService.INSTALL_KEPT`), on the contract and, past a
  deletion, on our legitimate interest; **"What your coach knows"** – the list on Settings → Your coach, picks and
  numbers and never a reason, where each fact comes from, kept with the settings, sent with each message and kept
  with the conversation, and what *Forget everything* clears; **"Rating an answer"** – the rating and its reason from
  a list, kept with the answer, never sent to the AI provider, gone with its conversation or the account, counted by
  kind of request on our legitimate interest. With them: a sentence each in section 2's usage events and problem
  reports (a report of an answer, which the page had not named), two rows in section 3 and a sentence under its
  table; and the account-deletion page's two sentences – what can be cleared in the app, and the hash that outlives
  the account. The pages say "hash", never "fingerprint": section 2 says we do no fingerprinting, which stays true –
  a hash of the app's own random identifier identifies no device to anyone else. French therefore writes « hachage
  irréversible » here, and keeps « empreinte irréversible », its word for a password's hash, where it stood. The
  taster is the app's word in each language, kept apart from the stores' free trial: *próba Trenera* beside
  *bezpłatny okres próbny*, *Test* beside *Testphase*, *prueba del Entrenador* beside *prueba gratuita*, *essai
  découverte* beside *essai gratuit*, *prova del Coach* beside *prova gratuita*, *teste do Treinador* beside *teste
  gratuito*, *проба* beside *пробний період*. And the Polish Terms' section 22 now names a personal trainer's row
  *Ustawienia → Twój trener personalny*: *Twój trener* is the row of the coach's page in the app, which the Privacy
  Policy now names, and the trainer's row is not built (SOC-21). Each fact was read from the code –
  the backend's `ai/taster` and `ai/feedback` packages and `AiContextRenderer`, the app's `coach-memory.util.ts`,
  `AiAnswerRatingService` and `ai-answer-report.util.ts` – but the coach asking to remember, which is not built
  (CCH-15) and is held to the sentence: a card, kept only once confirmed. Every part is worded by feature ("Where the
  app offers…"), so the pages are true of the app before the January release, which brings the memory's page, and
  before the taster is switched on (coach-plan §G.4). The Terms' point takes nothing away from any plan and adds
  nothing to what anyone pays (section 16); it is a commit of its own, so that it can wait for a notice if the
  product owner sends one – OPS-05's change of the Terms may share it (workouts-frontend
  `docs/roadmap/monetisation-plan.md`, MON-23). No lawyer reads it (O-11): the product owner reads the English and
  the Polish and merges, which publishes it, the pages dated the day the text was written – by 14 December
  (workouts-frontend `docs/roadmap/MANUAL.md`, M-48), before the taster is switched on and before the January
  release is submitted.
  On 11 December 2026 the site moved to the app's own domain, `wkworkouts.com` (workouts-frontend
  `docs/roadmap/social-plan.md`, SOC-30; `docs/roadmap/README.md`, O-14, D-08): the pages are served there by routes
  of this Worker beside the backend's links, `wkubasik.pl` redirects every path to its twin there, and every page
  names the support address on that domain, `support@wkworkouts.com`, in every language, where it named
  `support@wkubasik.pl`. An address changes none of the Terms' rights or duties, so no notice is sent for it (section
  16; O-11) and no page's *Last updated* moved. The support address is a commit of its own: merge only once
  `support@wkworkouts.com` reaches the support inbox (workouts-frontend `docs/roadmap/MANUAL.md`, M-92's first step,
  Cloudflare Email Routing), or the pages name an address that bounces. Merging publishes both: the product owner's
  step, before the backend's deploy that sends its old `/legal/…` URLs here and the app release that links here
  (12-18).
  On 14 December 2026 the Privacy Policy's part on purchases gained **"Free days of Pro"**, in every language, ahead of
  the switch (workouts-frontend `docs/roadmap/monetisation-plan.md`, §B.8, §G.6, MON-13): what the reverse trial keeps.
  A new account that closes the first plan's offer of Pro may be given days of Pro without asking; the app sends its
  installation identifier with the claim, and an account given the days has that identifier and their two dates kept
  with it until it is deleted (the backend's `reverse_trial`), so that they are given once per account and once per
  phone – our legitimate interest. It is an experiment: some new accounts get them and others do not, by chance, and
  the usage events say which. With it, a row in section 3. The part names no number of days: theirs is the backend's
  `billing.reverse-trial.days`, which the app's own sheet says as a date. Each fact was read from the backend's
  `ReverseTrialService`. It is worded by feature ("Where the app offers them"), so it is true while the experiment is
  off, and it has to be published before it is switched on (§G.6). The Terms' side – free Pro from us, its end – is
  OPS-05's.
  The same day section 3's row *Usage events* became **400 days, or until your account is deleted**, where it said 180
  days, in every language: the backend keeps them at least 400 days since RET-06 (`RETENTION_ANALYTICS_DAYS`, its
  `deploy/README.md`, "Growth on the dashboard"; workouts-backend #245), so that a January's new accounts can be
  compared with the next January's. An account's events went with it before, and the row now says so too. A longer
  time is a change for the reader, not a correction of the words: section 8 says how a change that matters is told.
  The same day the Privacy Policy's part on Strava gained **"What Strava sees of our use of it"**, in every language
  (workouts-frontend `docs/strava-review.md`, `docs/roadmap/ecosystem-plan.md`, ECO-09): that Strava may monitor how
  the app and our server use its service and use that data for any business purpose. Strava's API Policy (section 6.5,
  in force since 1 June 2026) has every app's privacy policy say it, and the form that asks Strava to review the app
  has us confirm that we keep to that policy. It says what Strava may do with our requests to it, and changes nothing
  of what we send or keep. Section 3's row still said that Strava's number for an activity is kept until the
  account is deleted, which is what the backend did then: ECO-45 ends it with the connection (the end of this list).
  And the Terms' section 15 gained a paragraph on **the services of other companies** the app works with, in every
  language (the same task): they are no party to the Terms, we disclaim their warranties on their behalf and they are
  not liable in connection with the app for indirect, consequential, special or punitive damages – as far as the law
  allows, with nothing changed in what we answer for ourselves nor in what such a company owes the person under its own
  terms.
  Strava's API Policy (section 9.2) has an app's terms say so. It takes nothing away from any plan and adds nothing to
  what anyone pays (section 16); it is a commit of its own, so that it can wait for a notice if the product owner sends
  one (M-83 sent none, with about one active account). No lawyer reads either text (O-11): the product owner reads the
  English and the Polish and merges, which publishes them (workouts-frontend `docs/roadmap/MANUAL.md`, M-104), before
  Strava's form is sent (M-52).
  The same day the Terms gained **Lifetime Pro, the free days of Pro and the Coach plan**, in every language, ahead of
  their sale (workouts-frontend `docs/roadmap/monetisation-plan.md`, §G.8, OPS-05): four points under section 4 – Pro
  bought once, what becomes of it with the account, the days of Pro we may give a new account, the Coach plan – and
  two in section 22, the Pro a trainer's clients have and when it ends, and what the Coach plan covers. With them,
  sections 4, 5, 11, 14 and 19 name the new plans, or a purchase that is no subscription, where they list the old
  ones; sections 5 and 6 no longer send everyone whose subscription ends to the Free plan, since an owner of Lifetime
  Pro goes back to Pro; and section 7 no longer says that the AI Coach is part of Pro + AI Coach's free trial: none
  has been sold since 6 October 2026. Lifetime Pro lasts as long as we provide the app and the agreement lasts
  (sections 13 and 16). No section changed its number. Each fact was read from the backend (`ReverseTrialService`,
  `store_lifetime`, `ReferralRewardService`, `billing.coach`), but two: that restoring Lifetime Pro on another account
  can move it there is RevenueCat's documented behaviour, checked in a sandbox by M-49, and the clients' Pro is
  SOC-21's, not built yet and held to section 22. They are worded by feature ("Where the app offers it"), so they are
  true before each is sold, and name no number that is a setting: the days of Pro, the clients of a Coach plan and the
  prices are what the app shows.
  The Privacy Policy names Lifetime Pro with them, a commit of its own, where it names the subscriptions and the
  top-ups (*Purchases and subscriptions*, and section 4's RevenueCat, Apple and Google): the stores sell it, and we keep
  the day it was bought and the store's transaction identifier with the account (`store_lifetime`).
  No lawyer reads either text (O-11), and no notice is sent, by M-83's precedent: the product owner reads the English
  and the Polish and merges, which publishes them (workouts-frontend `docs/roadmap/MANUAL.md`, M-55), before the
  release that sells Lifetime Pro is submitted (M-58).
  The same day **what Strava gives us of a post ends with the connection**, in every language (workouts-frontend
  `docs/roadmap/ecosystem-plan.md`, ECO-45). Its number for the activity is kept until the connection ends, and no
  longer until the account is deleted: in *What our server keeps of a post*, in *Disconnecting*, which now lists what
  is deleted, and in section 3's row. That a workout was posted, with the app's own identifier for it, is still kept
  until the account is deleted, so that connecting again posts nothing twice. Strava's API Policy (sections 2.5 and
  7.4) has an app delete what it got from Strava when the person disconnects. The text is true from the deploy that
  brings the backend's migration V70, so **merge it only after that deploy**; a shorter time is kinder to the reader,
  and needs no notice. No lawyer reads it (O-11): the product owner reads the English and the Polish and merges, which
  publishes it (workouts-frontend `docs/roadmap/MANUAL.md`, M-106), before Strava is opened to anyone beyond the
  testers (M-105).
  On 21 December 2026 the Privacy Policy named **the calories and the training blocks another app can read**, in every
  language (workouts-frontend `docs/roadmap/ecosystem-plan.md`, ECO-44): *Your data in other apps*, *What can be
  read*, names a set's calories beside its times and distances, and the training blocks beside the plans, as the read
  API serves them (the backend's `PersonalApiModel`: a set's and a session's `kcal`, and `/blocks`). They are the
  calories of a set, typed, planned or imported with the training; what a watch measures never reaches our server
  (*Watches*). With it, *Your training*'s list of what a session holds names its distances and calories, which it did
  not. The read API has served them since ECO-23, but nobody can make a token before the release of 23 December, whose
  *Your data in other apps* (ECO-24) is the first way to, so no notice is sent. No lawyer reads it (O-11): the product
  owner reads the English and the Polish and merges, which publishes it (workouts-frontend `docs/roadmap/MANUAL.md`,
  M-69), before that release is submitted (M-71). It waits for nothing else: OPS-10's text, which waits for PRG-40, is
  written on top of it.
  The same day the Privacy Policy gained **"Weigh-ins and measurements"**, in every language (workouts-frontend
  `docs/roadmap/CHECKLIST.md`, OPS-10; `docs/roadmap/progress-plan.md`, §G.8, PRG-21, PRG-22, PRG-40;
  `docs/roadmap/ecosystem-plan.md`, ECO-04): a point under *Your training* for the body log of Progress → Body – the
  weight, the waist, hips, chest, arm, thigh, neck and body fat, each for a day, typed or read from Apple Health or
  Health Connect – kept with its day, its value and how it came, on the consent of *Use my body measurements*, and
  backed up, synced and exported like the training; the newest weigh-in becomes the bodyweight; nothing of it goes to
  the AI Coach but that bodyweight, nor to Strava, the people one trains with, a trainer or a service given access,
  and the app writes none of it to Apple Health or Health Connect. A weigh-in or a measurement removed – every one,
  when the consent is withdrawn – keeps no value on our server: only what was removed and for which day, until the
  account is deleted, so that the other devices remove it too. With it: a sentence in section 2's usage events
  (`body_logged`, its kind and its source, never a value), a row in section 3, and on the account-deletion page *In
  the app*'s weigh-ins and measurements and the value a removed one loses. Each fact was read from the code – the
  app's `BodyEntryDbService`, `BodyLogService`, `BackupDbService` and `HealthWeightService`, the backend's
  `SyncService` and V75 – but the last: the code of 21 December still keeps a removed entry's value in its tombstone,
  on the phone (`writeTombstone`) and on the server (`SyncService`'s push). PRG-40 drops it there, in the rows already
  deleted too, so **merge it only once PRG-40 is deployed and in the build of 23 December**; M-69 waits for it.
  Progress photos and the comeback reminder are OPS-13's, in January. It describes what a new feature keeps, under a
  consent the app asks for before anything is logged, so no notice is sent (section 8; M-83's precedent). No lawyer
  reads it (O-11): the product owner reads the English and the Polish and merges, which publishes it
  (workouts-frontend `docs/roadmap/MANUAL.md`, M-69), before that release is submitted (M-71).
  The same day the Privacy Policy named **the stores' age range as the age question's answer**, in every language
  (workouts-frontend `docs/roadmap/social-plan.md`, SOC-37, §G.13; `docs/roadmap/MANUAL.md`, M-45): where the phone's
  store shares a person's age range with the app – the App Store from the Apple Account, on iOS or iPadOS 26 or later
  (Apple's Declared Age Range), or Google Play from the Google Account (Play's Age Signals API) – the app reads it on
  the phone and sends it in place of the year, and the server keeps only the result, its date and where it came from
  (the backend's `social_profile.age_check_source`, V77), never the range. Where the law makes the store share it –
  Brazil's ECA Digital, which the product owner decided on 2026-12-17 asks the app to read it (M-45), Google Play
  sending a range for every user in Brazil from January 2027 – it also takes the place of a result from the year, at
  the next use of groups or trainers. With it: the legal basis (the same legitimate interest, which now names the age
  rules of the countries the app is offered in), section 3's row, section 4's Apple and Google and section 7's point.
  Each fact was read from the code – the app's `AgeSignalsService` and its `AgeSignals` plugin, the backend's
  `SocialAgeService` – so **merge it only once the backend's SOC-37 (workouts-backend #275) is deployed and the app's
  (workouts-frontend #1112) is in the build of 23 December**; M-69 waits for it. It is a new way to answer a question
  the app already asked, kept as long and on the same basis, so no notice is sent (section 8; M-83's precedent). The
  Brazilian text's *LGPD* block names no new basis for it: whether ECA Digital makes the store's range a *legal
  obligation* there (LGPD art. 7º, II) is the product owner's to decide. No lawyer reads it (O-11): the product owner
  reads the English and the Polish and merges, which publishes it (workouts-frontend `docs/roadmap/MANUAL.md`, M-69),
  before that release is submitted (M-71).
  And the Terms' section 20, **"The age question"**, says the same, in every language, the Terms dated 21 December
  2026: where the phone's store shares the age range, the range is the answer, and the year is asked otherwise; where
  the law makes the store share it, it takes the place of an earlier answer from the year; a wrong range is corrected
  in the store, which the app reads again at the next use of groups or trainers or, for an account being closed,
  once, at a sign-in within the 30 days (the backend's `SocialAgeService`, with the sign-in refusal's token); and the
  result is kept with where it came from. The section said only that the app asks the year, which the store's range
  makes untrue. It takes nothing away from any plan and adds nothing to what anyone pays (section 16); it is a commit
  of its own, so that it can wait for a notice if the product owner sends one (M-83 sent none, with about one active
  account), and like the Privacy Policy's paragraph it is merged only once SOC-37 is deployed and in the build of
  23 December. No lawyer reads it (O-11): the product owner reads the English and the Polish and merges, which
  publishes it (workouts-frontend `docs/roadmap/MANUAL.md`, M-69).
  The same day the Privacy Policy named **the identifier of a store subscription**, in every language (workouts-frontend
  `docs/roadmap/monetisation-plan.md`, MON-20, §G.8; `docs/roadmap/MANUAL.md`, M-114): a purchase keeps its
  subscription's identifier – RevenueCat's own, the same in every period – and an invited account's reward keeps it
  beside the store's transaction identifier of the period it was given in, so that one purchase brings one invited
  friend's reward, whether or not it renews; a transaction identifier changes at every renewal, which let a renewed
  subscription restored onto a new account bring a second one. With it: the purchases paragraph and the point under
  *Invitations*. Each fact was read from the code – the backend's `RevenueCatMapper`, `StoreSubscription`
  (`store_subscription.subscription_id`) and `ReferralRewardService` (`referral_reward.store_subscription`), V79 – so
  **merge it before the backend's MON-20 (workouts-backend #279) is deployed, or the same day**: from the deploy the
  server keeps the identifier; no app release is involved. It is one more identifier of a purchase the policy already
  names, kept as long and for the same purpose, so no notice is sent (section 8; M-83's precedent). No lawyer reads it
  (O-11): the product owner reads the English and the Polish and merges, which publishes it (workouts-frontend
  `docs/roadmap/MANUAL.md`, M-114).
  On 29 December 2026 the Privacy Policy gained **"How an exercise felt"**, in every language (workouts-frontend
  `docs/roadmap/smart-training-plan.md`, §B.4, SMT-17; `docs/roadmap/MANUAL.md`, M-115): a point under *Your training*
  for the question a plan with weeks on *Volume ramp* asks after an exercise – a low or a great pump, still sore, achy
  joints – kept with the exercise in its workout, backed up, synced and exported with it, and used only to hold back the
  set the next week was due; the AI Coach reads it, and nothing else outside the app does: not Strava, a group, a
  trainer or a service given access, nor our logs, usage events or crash reports. The legal basis is the explicit
  consent of picking an answer. Each fact was read from the code (`ExerciseDto.feedback`, `lift-feedback.util.ts`, the
  coach's `felt`). **Merge it before the first release of 2027**, which carries SMT-17: its question is in no release
  before that one. An answer cannot be taken back in the app once its workout is finished, and a deleted workout keeps
  it until the account is deleted: the text sends the person to us meanwhile, and SMT-35, which changes both, changes
  the text too. It describes what a new feature keeps, under a consent given before anything is kept, so no notice is
  sent (section 8; M-83's precedent). No lawyer reads it (O-11): the product owner reads the English and the Polish and
  merges, which publishes it (M-115).
  The same day the Privacy Policy gained **"Progress photos"** and **"The reminder after a break"**, in every language
  (workouts-frontend `docs/roadmap/CHECKLIST.md`, OPS-13; `docs/roadmap/progress-plan.md`, PRG-23, §G.8;
  `docs/roadmap/retention-plan.md`, RET-14, §G.6; `docs/roadmap/MANUAL.md`, M-112). Both are **written from the plans,
  before either feature is built**, each behind "where the app offers it".
  - *Progress photos*, a point under *Your training* after the weigh-ins: kept on the phone they were added on, with
    their day, pose and plan's week, under *Use my body measurements*; never sent to the account, the server or the AI
    Coach, and in neither the export nor the phone's own backups; deleted one by one, all by switching that off (on the
    other phones once they sync), with the account when it is deleted in the app on that phone, or with the app. With
    it: a sentence under *Usage events* (`body_logged { kind: 'photo' }`), a row and a sentence in section 3, and the
    account-deletion page's *In the app* and *On your phone*, which said that nothing on the phone goes before the app
    does.
  - *The reminder after a break*, a paragraph under *Notifications*: a push from our server 8 to 21 days after the last
    sync and once more 22 to 35 days after it, after 18:00 and never between 21:00 and 08:00; what it uses (the time of
    the last sync, the push token with its language, zone and choices, the record of what was sent), who delivers it,
    how it is switched off, and its legal basis. With it: *Reminders … we do not send them from our server* names the
    exception, the push token's point its second use, section 4's Apple and Google the reminder, and section 3 a row.
    The product owner decided on 29 December 2026 what the plan left open: the basis is our legitimate interest, behind
    a switch that starts off, and the reminder never carries advertising, which would need a consent of its own; the
    record of a sent reminder is kept for 30 days, not until the account is deleted; the photos go at once, on the phone
    the account is deleted on; and the switch keeps the name each language gives it here, which RET-14 gives the
    catalogues.

  **Merge it before the first release of 2027** (2027-01-13). The photos' text is true from the build that carries
  PRG-23, the reminder's from the backend and the build that carry RET-14: whoever builds either holds it to this text,
  or changes the text. It describes what new features keep, one of them nothing at all on our side, so no notice is sent
  (section 8; M-83's precedent). No lawyer reads it (O-11): the product owner reads the English and the Polish and
  merges, which publishes it (M-112).
  On 30 December 2026 both texts gained **"A plan your Crew trains together"**, in every language (workouts-frontend
  `docs/roadmap/social-plan.md`, §B.12, SOC-19; `docs/roadmap/MANUAL.md`, M-117). The Privacy Policy had the two
  numbers a phone reports, but said that exercises are never sent and that a Crew's name is the only text written there,
  which a plan shared with a Crew makes untrue.
  - *Privacy Policy*, section 2: a point after *Groups* – the copy we keep of the plan (names, workouts, exercises, days,
    weeks and planned sets, never a weight), until when, what the members see of whoever trains it, and what goes when;
    *Groups* names both exceptions; and section 3 a row.
  - *Terms*, section 20: a point after *Your name* – who sees and imports the plan, that section 19's rule and check of
    names hold for it, and who may end it; *Groups* names the exception.

  **Merge it before the first release of 2027** (2027-01-13), which carries SOC-19. It describes a new feature a person
  chooses, so no notice is sent (section 8; M-83's precedent). No lawyer reads it (O-11): the product owner reads the
  English and the Polish and merges, which publishes it (M-117).

  On 31 December 2026 the Privacy Policy gained **"A Crew’s challenge"**, in every language (workouts-frontend
  `docs/roadmap/social-plan.md`, §B.12, SOC-20; `docs/roadmap/MANUAL.md`, M-118): section 2, a point after the plan a
  Crew trains together – what we keep of a challenge, that its one result names nobody, that the workouts of someone who
  leaves stay in it as a number, and until when – and section 3 a row. The Terms need nothing.

  **Merge it before the first release of 2027** (2027-01-13), which carries SOC-20. No notice is sent, as for SOC-19, and
  no lawyer reads it (O-11): the product owner reads the English and the Polish and merges, which publishes it (M-118).

  The same day the Privacy Policy gained **"A plan from your trainer"**, in every language (workouts-frontend
  `docs/roadmap/social-plan.md`, §B.13, SOC-22, SOC-23; `docs/roadmap/MANUAL.md`, M-119): section 2, a point after *A
  trainer* – the copy our server keeps of a plan a trainer sends, with its weights if the trainer includes them, the few
  earlier versions an update leaves, what the trainer sees of it (imported or not, the latest version or not, the records
  its workouts set) and until when – and section 3 a row, which also says how long the sessions a phone reports are kept.
  The policy said what a phone reports, and nothing of the plan itself: true of the copy since SOC-22 (on sale since
  December 2026), of its versions from SOC-23. Each fact was read from the backend's V78 and V87, `TrainerPlanService` and
  `TrainerService`. The Terms need nothing.

  **Merge it before the first release of 2027** (2027-01-13), which carries SOC-23. No notice is sent, as for SOC-19, and
  no lawyer reads it (O-11): the product owner reads the English and the Polish and merges, which publishes it (M-119).

  On 31 December 2026 too the Privacy Policy gained **the notice of something let in** and **what a password reset ends**,
  in every language (workouts-frontend `docs/roadmap/ecosystem-plan.md`, ECO-57; `docs/roadmap/MANUAL.md`, M-120):
  *E-mails* names the e-mail sent when an assistant or a personal token is given access, *Your data in other apps* says
  that resetting the password ends every one of them, and section 3's row on a paired Garmin watch that it ends the
  pairing too. Each was read from the backend's `AccessNotices` and `AuthenticationService.resetPassword`. The Terms need
  nothing.

  **Merge it once the backend with ECO-57 is deployed.** No notice is sent, as for SOC-19, and no lawyer reads it (O-11):
  the product owner reads the English and the Polish and merges, which publishes it (M-120).
- Moving the site to another address means changing `billing.legal` in the app,
  `LEGAL_SITE_URL` in the backend's `.env`, `ORIGIN` in `tools/check-site.mjs` (then `--fix`),
  which the pages' `hreflang` alternates name whole, the routes in `wrangler.jsonc`, and `MOVED` in
  `worker.js`, so that the old address leads to the new.

## Languages

Every page holds one `<section class="lang" lang="<code>">` per language, in the app's order
(`workouts-frontend/src/app/services/i18n/languages.json`), and loads `lang.js` last
(workouts-frontend `docs/languages-plan.md`, §L.3, LANG-21). English is the drafting master, every
language carries its "Last updated", and English's section is the one a browser without JavaScript
shows. The script shows one section, sets `<html lang>` and the title, fills the language menu and the
footer's words, and carries the language on the site's own links. A page opens in:

1. the language `?lang=` names, when the site has it (`?lang=pt-br` reads `pt-BR`);
2. English, when `?lang=` names one it does not have (`?lang=ja`, `?lang=es`, `?lang=pt`);
3. without `?lang=`: the visitor's pick on the menu, else the browser's language where the site has
   it — matched as the app matches a phone's, by `phones`: any Spanish reads `es-419`, Brazil's
   Portuguese alone reads `pt-BR`, so Portugal's opens English — else English.

Polish therefore opens only for a Polish browser, a Polish pick or `?lang=pl`: a language the site
has no text for reads English, never Polish.

**Drafts.** A language marked `draft` in `lang.js` has texts not yet published: only a link naming
it opens it, under a notice that the English version applies; the menu lists it only while it is
shown, a pick of it is not kept, and no browser's language opens it. German, Spanish (Latin
America), French, Italian, Portuguese (Brazil) and Ukrainian were drafts from LANG-21 (25 October
2026) and were published on 27 October 2026, by the product owner's decision, without a lawyer's
review (`docs/languages-plan.md`, LANG-D10); the Terms' §18 keeps English the version that applies
where a translation differs, unless the law where the reader lives says otherwise. No language is a
draft now. **Publishing a language** that is: take `draft` and its notice's words off its entry,
run `node tools/check-site.mjs --fix` (its `hreflang` alternates), and record it in LANG-21's As
built; then the app's `environment.prod.ts` gains its two URLs.

**A block of one market's own** — something its law asks that the English does not say, such as
Brazil's LGPD in the Privacy Policy — is a `<div class="local">` in that language's section; every
other part of a translation is English's markup, which the check holds.

**A new language**: its entry in `lang.js` (code and own name as the app's list writes them, its
`phones`, the words around the sections, `draft: true`), a section in each page — `index.html`'s with
its `data-title` — and the check.

## Publish with Cloudflare Workers (recommended)

The site is deployed as a Worker with static assets and one small script, `worker.js` (SOC-30).
`wrangler.jsonc` serves the repo root; `.assetsignore` keeps this README, the reference docs, the
script and the config files out of the upload. A new file added to the root is published unless it is
listed there.

**Where it answers** is `wrangler.jsonc`'s `routes`, which every deploy publishes exactly – one
added in the dashboard and not there is taken away at the next merge:

- `wkubasik.pl`, a custom domain (the Worker is its origin): `worker.js` answers every path with a
  301 to the same path and query on `https://wkworkouts.com` (`MOVED`). `www.wkubasik.pl` and the
  domain's mail are at OVH, and not the Worker's.
- `wkworkouts.com`, the app's own domain, by a route per page – `/company*`, `/privacy-policy*`,
  `/terms-of-service*`, `/delete-account*`, `/support*`, `/index.html*` – and the two files every page
  loads, `/styles.css*` and `/lang.js*`. Every other path of that domain is the backend's (its
  `deploy/README.md`, *Links*): the links' pages, the association files, the API and the root, which
  shows the app's own page (`/r/app`) to a person who types the domain. So the site's own home,
  `index.html`, leads there on this domain (Cloudflare answers `/index.html` with a 307 to `/`). A
  file added to the root that a page loads or links to needs a route of its own, or the backend
  answers it.
- the Worker's own `*.workers.dev` address and its previews, as before.

`assets.run_worker_first` hands every request to `worker.js` first, which serves the files
(`env.ASSETS`) on any host but the old one. Adding or changing a route needs **Workers Routes:
Edit** on its zone in the build's API token: the token Workers Builds makes has it for every zone of
the account.

1. In the Cloudflare dashboard, go to **Workers & Pages → Create → Import a repository** and
   select this repo (`wkubasik/workouts-legal`).
2. Build settings: leave the **build command** empty. The **deploy command** is
   `npx wrangler deploy`; the non-production branch command is `npx wrangler versions upload`.
3. Deploy. Cloudflare gives you a `*.workers.dev` URL immediately.
4. The domains are `wrangler.jsonc`'s `routes` (above), published by the deploy: a custom domain
   must be on Cloudflare DNS, and a route's host needs a proxied DNS record of its own
   (`wkworkouts.com`'s A record to the backend's server). Cloudflare issues the certificates.

Cloudflare serves every page without its `.html`: `/privacy-policy.html?lang=pl` answers with a
307 to `/privacy-policy?lang=pl`, which keeps the language, so links ending in `.html` keep
working.

### After the custom domain is live: verify it for Google

This is required for a Play Console **Organization** developer account, and is done outside this
repo:

1. In [Google Search Console](https://search.google.com/search-console), add your custom domain
   as a property and verify ownership via the **DNS (TXT record)** method — add the TXT record
   Google gives you in your Cloudflare DNS settings for that domain.
2. Once verified, go to Play Console's account details page and submit your website URL
   (`https://your-domain/company.html` or your homepage) for verification — it's matched against
   the Search Console property.

## Paste these URLs into Google Play Console

- **Organization website / ownership proof**: your custom domain's `company.html` — shows the
  legal business name, NIP, REGON, and registered address.
- **Privacy policy** (App content → Privacy policy): the `privacy-policy.html` URL.
- **Terms of Use**: the `terms-of-service.html` URL.
- **Delete account URL** (App content → Data safety → account/data deletion): the
  `delete-account.html` URL.
- **Support URL**: the `support.html` URL.

## Publish with GitHub Pages (alternative)

1. Create a **public** GitHub repo, e.g. `workouts-legal`.
2. Push the contents of this folder to `main`.
3. On GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch**,
   branch `main`, folder `/ (root)`. Save.
4. After ~1 minute your pages are live at:
   - `https://wkubasik.github.io/workouts-legal/company.html`
   - `https://wkubasik.github.io/workouts-legal/privacy-policy.html`
   - `https://wkubasik.github.io/workouts-legal/terms-of-service.html`
   - `https://wkubasik.github.io/workouts-legal/delete-account.html`
   - `https://wkubasik.github.io/workouts-legal/support.html`

If you use a different repo name, substitute it in the URLs above.
