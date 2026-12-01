# 🩸 Blood Donation Backend API

Modular Express backend for the Blood Donation Platform. It handles users,
donation requests, donor search, funding/payments, feedback and the BloodLife
AI assistant.

- 🚀 Live API: https://blood-donation-server-rho.vercel.app
- 🧱 Stack: Node.js, Express.js (CommonJS), MongoDB Native Driver,
  Firebase Admin, Stripe, Groq
- 🧩 Architecture: `controller` / `service` / `route` modules with centralized
  config and database access
- ✅ API contract: unchanged paths, methods, bodies, query params, response
  shapes, auth rules and status codes (see [Compatibility](#compatibility))

---

## Project structure

```text
Blood-Donation-Application-server/
├── src/
│   ├── config/
│   │   ├── env.js                  # Loads .env + reads existing variable names
│   │   ├── firebase.js             # Firebase Admin (single initialization)
│   │   ├── groq.js                 # Groq client
│   │   └── stripe.js               # Stripe client
│   ├── database/
│   │   ├── collections.js          # Collection name constants
│   │   └── mongo.js                # One shared MongoClient + lazy getCollection()
│   ├── middlewares/
│   │   ├── auth.js                 # Firebase ID-token verification
│   │   ├── authorize.js            # Admin / Admin-or-Volunteer authorization
│   │   └── error.middleware.js     # 404 + central error handling
│   ├── modules/
│   │   ├── ai/
│   │   │   ├── ai.controller.js
│   │   │   ├── ai.prompt.js        # Original BLOODLIFE system prompt (verbatim)
│   │   │   ├── ai.routes.js
│   │   │   └── ai.service.js
│   │   ├── auth/
│   │   │   ├── auth.controller.js
│   │   │   ├── auth.routes.js
│   │   │   └── auth.service.js
│   │   ├── dashboard/
│   │   │   ├── dashboard.controller.js
│   │   │   ├── dashboard.routes.js
│   │   │   └── dashboard.service.js
│   │   ├── donations/
│   │   │   ├── donation.controller.js
│   │   │   ├── donation.routes.js
│   │   │   └── donation.service.js
│   │   ├── feedback/
│   │   │   ├── feedback.controller.js
│   │   │   ├── feedback.routes.js
│   │   │   └── feedback.service.js
│   │   ├── funds/
│   │   │   ├── fund.controller.js
│   │   │   ├── fund.routes.js
│   │   │   └── fund.service.js
│   │   ├── payments/
│   │   │   ├── payment.controller.js
│   │   │   ├── payment.routes.js
│   │   │   └── payment.service.js
│   │   └── users/
│   │       ├── user.controller.js
│   │       ├── user.routes.js
│   │       └── user.service.js
│   ├── routes/
│   │   └── index.js                # Mounts every module router
│   ├── utils/
│   │   ├── asyncHandler.js         # Promise -> next(error) wrapper
│   │   └── trackingId.js           # Payment tracking ID generator
│   ├── app.js                      # Express app (no listen)
│   └── server.js                   # Process entry point (listen + DB + shutdown)
├── index.js                        # Existing Vercel entry -> src/server.js
├── keyConvert.js                   # Helper: base64-encode a Firebase key file
├── .env.example
├── .gitignore
├── package.json
├── README.md
└── vercel.json
```

Each feature module keeps the same shape:

```text
module-name/
├── *.controller.js   # HTTP request/response only
├── *.service.js      # Business logic + database/external calls
└── *.routes.js       # Paths, HTTP methods and middleware wiring
```

---

## Setup

```bash
npm install
cp .env.example .env
# fill in .env
npm start       # production
npm run dev     # development (node --watch)
```

`index.js` is still the Vercel entry point and delegates to `src/server.js`, so
the existing `vercel.json` build target keeps working unchanged.

### Environment variables

Variable names are unchanged from the original backend:

| Name | Purpose |
| --- | --- |
| `PORT` | HTTP port (defaults to `3000`) |
| `Bd_Clint` | Frontend URL used for Stripe success/cancel redirects |
| `Bd_Name` | MongoDB username |
| `Bd_Key` | MongoDB password |
| `FB_SERVICE_KEY` | Base64-encoded Firebase service account JSON |
| `Payment` | Stripe secret key |
| `AI_GROQ_API` | Groq API key |

`FB_SERVICE_KEY` is a single-line base64 value. Example:

```bash
node keyConvert.js
```

Do not commit `.env` or service account JSON files. `.gitignore` already
excludes `.env`, `.env.*` (except `.env.example`) and the Firebase key file.

---

## API endpoints

All routes keep their original paths, methods, query parameters, request bodies
and response formats.

### Public

| Method | Path |
| --- | --- |
| GET | `/` |
| POST | `/user` |
| GET | `/one-donationInfo/:id` |
| GET | `/pending-donation` |
| GET | `/search` |
| GET | `/dashboard-stats` |
| GET | `/fedBack` |
| POST | `/fedBack` |
| POST | `/ai-ask` |

### Firebase authenticated

Send `Authorization: Bearer <firebase-id-token>`.

| Method | Path |
| --- | --- |
| GET | `/users/:email/role` |
| GET | `/my-profile-data` |
| PATCH | `/user-update-profile/:id` |
| GET | `/my-donation-request` |
| GET | `/recent-donation` |
| POST | `/blood-donation` |
| PATCH | `/update-data/:id` |
| PATCH | `/update-status/:id` |
| PATCH | `/only-status-update/:id` |
| DELETE | `/delete-donation/:id` |
| GET | `/fund-user` |
| POST | `/create-checkout-session` |
| POST | `/paymentInfo` |

### Admin only

| Method | Path |
| --- | --- |
| GET | `/all-users` |
| PATCH | `/user-role/:id` |
| PATCH | `/user-status/:id` |

### Admin or Volunteer

| Method | Path |
| --- | --- |
| GET | `/all-blood-donation-request` |

---

## Architecture notes

- **Controllers** translate HTTP requests into service calls and responses.
- **Services** contain business logic and all database/external access.
- **Routes** only declare paths, HTTP methods and middleware.
- **`database/mongo.js`** owns one shared `MongoClient`. `getCollection()` opens
  the connection lazily on first use and is concurrency-safe, so no duplicate
  clients are created. Collection names live in `database/collections.js`.
- **`middlewares/auth.js`** verifies Firebase ID tokens and sets
  `req.token_email`; failures return the original
  `401 { "message": "unauthrizaed access" }`.
- **`middlewares/authorize.js`** loads the stored user and enforces `Admin`
  and `Admin`/`Volunteer` roles; failures return the original
  `403 { "message": "forbiden access" }`.
- **`middlewares/error.middleware.js`** keeps a single JSON 500 handler and a
  JSON 404 fallback.
- **`config/`** initializes Firebase Admin once, Stripe and Groq from the same
  environment variable names as before.
- The BloodLife system prompt is preserved verbatim in
  `modules/ai/ai.prompt.js`.
- Database and collection names are unchanged:
  `blood-server.userInfo`, `blood-server.donationInfo`,
  `blood-server.foundInfo`, `blood-server.fedBacks`.

---

## Compatibility

Verified against the original `index.js` before removal:

- **26/26** original routes match by HTTP method and path (no missing/extra).
- Frontend calls all resolve: users, donations, funds, payments, feedback, AI,
  dashboard and donor search.
- Successful response bodies and the original `401`, `403` and `404` messages
  for existing flows are unchanged.
- No frontend code changes are required.
- Stripe amount calculation, metadata, success/cancel URLs, duplicate-payment
  guard and tracking-ID format are unchanged.
- Firebase token verification and role rules are unchanged.

Intentional, non-success-path improvements:

- An unpaid Stripe session now returns
  `400 { "message": "Payment is not completed" }`. Previously the request never
  completed; successful and duplicate payment flows are unchanged.
- Unknown routes return `404 { "message": "Not found" }` instead of Express HTML.
- Unhandled failures return `500 { "message": "Internal server error" }` instead
  of Express HTML. Client errors such as malformed JSON keep their original
  `400` status and message.
- A missing AI prompt returns the original `404 { "text": "prompt is not found" }`
  and stops before calling Groq.

### Verification performed

- All JavaScript files pass `node --check`.
- Route inventory diff: 26 original vs 26 refactored, no missing/extra.
- Mocked end-to-end suite: **28/28 checks pass** across every endpoint,
  including auth/role enforcement, donations, payments, search, feedback, AI
  prompt wiring, 404/500 handling.
- Entry-point boot test (`index.js` → `src/server.js` → `app.js`) serves `/`
  with the original body `blood donner server`.
- Tests used in-process fakes only; no real MongoDB, Firebase, Stripe or Groq
  requests were made.

---

## Known limitations (preserved behavior, not regressions)

- `cors()` is unrestricted, exactly as before. Restrict to `Bd_Clint` when the
  deployment allows it.
- No rate limiting or request-schema validation was added, because adding it
  could change existing error status codes and response bodies.
- `GET /search` passes query values directly into MongoDB `$regex`, as before.
- `POST /user` is public (account creation happens after Firebase signup), as
  before.
- Invalid MongoDB ObjectId values in `:id` still fail as a server error; the new
  central handler returns JSON 500 instead of an HTML error page.
- Role lookups query MongoDB on each authorized request, as before.
