# Yasin Farms agricultural commerce and operations platform

An integrated platform for Yasin Farms Limited covering its three primary commercial areas, Pineapples, Animals and Honey, alongside wholesale purchasing, farm production, inventory, workforce administration and business reporting.

## Architecture

The frontend uses Next.js 16, React 19 and TypeScript. Public routes, role portals and print styles live under `src/app`; reusable interfaces live under `src/components`; the API client and catalogue types live under `src/lib`.

The backend uses Node.js, Express 5, MongoDB and Mongoose. It is separated into `config`, `models`, `controllers`, `services`, `middleware`, `validation`, `routes` and `utils`. API routes are versioned under `/api/v1`.

## Roles

- **Manager:** protected access to reporting, products, media, orders, inventory, production, customers, workers, attendance, wages, payments, invoices, notifications and editable public content.
- **Super Admin:** inherits manager authority and can create, activate, or suspend Manager and Worker accounts.
- **Buyer:** registration, sign-in, product discovery, persistent enquiry basket and private purchasing workspace.
- **Worker:** private task, schedule, attendance, wage and notification workspace. Managers may create Worker accounts; Manager accounts require a Super Admin. Neither is available through public registration.

Backend authorization is authoritative. Frontend navigation is never treated as a security boundary.

## Local installation

1. Install Node.js 20+ and MongoDB, or provision a managed MongoDB database. If Docker is available, run `docker compose up -d mongodb` using the included compose file.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local` if it does not already exist.
4. Copy `backend/.env.example` to `backend/.env`.
5. Enter MongoDB and unique JWT configuration values.
6. Run `npm run dev` to start the web application and watched API together.
7. Run `npm run db:check` to verify that the configured MongoDB instance responds to a real database ping.

Frontend: `http://localhost:3000`
API health: `http://localhost:5000/api/v1/health`

## Environment configuration

Frontend variables:

- `NEXT_PUBLIC_APP_URL` , deployed public URL
- `NEXT_PUBLIC_API_URL` , full versioned API URL
- `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME` , public Cloudinary cloud identifier
- `NEXT_PUBLIC_FACEBOOK_URL` , authorised public social reference
- `NEXT_PUBLIC_CATALOGUE_MODE` , `demo` or production catalogue mode
- `NEXT_PUBLIC_DEFAULT_CURRENCY` , display currency

Backend variables include `MONGODB_URI`, access and refresh JWT secrets/expiry, exact frontend/backend URLs, Cloudinary credentials, email SMTP settings, configurable payment provider credentials and logging level. See `backend/.env.example` for the authoritative list.

Never commit `.env.local` or `backend/.env`. Local development secrets currently present are non-production values and must be replaced before deployment.

## Security

- Passwords are hashed with bcrypt using a work factor of 12.
- Short-lived JWT access tokens are held in session storage; rotating refresh tokens use an httpOnly, secure-in-production cookie and a server-side token hash.
- Authentication endpoints have stricter rate limits; the API also has a general rate limit.
- Helmet secure headers, exact-origin credentialed CORS, body-size limits and MongoDB operator/key sanitization are enabled.
- Protected endpoints enforce `MANAGER`, `BUYER` or `WORKER` roles server-side.
- Error responses hide internal stack traces in production.

## Database domains and indexes

Schemas cover users, categories, products, customers, orders and status history, payments, invoices, farms, workers, production records, inventory, attendance, wages, tasks, notifications, editable content and audit logs. Compound indexes support product search, status/date order queries, customer history, inventory grouping, production timelines, attendance uniqueness, wages and payment status.

## Cloudinary

Managers request a signed upload payload from `POST /api/v1/management/media/signature`. Uploads go directly to Cloudinary under the `yasin-farms` folder; only Cloudinary asset references belong in MongoDB. Configure all three Cloudinary backend variables before enabling uploads.

The `MediaAsset` collection stores Cloudinary `publicId`, `secureUrl`, dimensions, format, bytes, category, usage, accessible alt text, tags, source URL, creator, licence and attribution URL. Source images are never treated as database files.

For bulk media ingestion, populate `backend/data/media-manifest.json` with authorised records. The importer requires at least 50 entries for each of `PINEAPPLES`, `ANIMALS`, and `HONEY`, uploads every source to Cloudinary, and only after a successful upload writes the returned secure URL to MongoDB:

```bash
npm run media:import
```

See `backend/data/media-manifest.example.json` for the record shape. The command intentionally fails when credentials, MongoDB, attribution, or the 50-per-category manifest requirement is missing.

The Wikimedia discovery and resumable two-phase workflow is available as:

- `npm run media:discover` , builds a 150-record attributed manifest, 50 per primary category.
- `npm run media:stage` , streams source images into Cloudinary and writes a resumable local receipt.
- `npm run media:sync` , writes Cloudinary secure URLs and attribution metadata from that receipt into MongoDB.

The two-phase process prevents provider throttling or a temporary database outage from losing completed Cloudinary uploads.

## AI, WhatsApp, language and theme

The public site includes a rate-limited server-side farm assistant, compact product search, configurable WhatsApp contact, persistent light/dark theme, and English/French/Arabic navigation with RTL layout support. AI credentials remain in `backend/.env`; the browser never receives them. Configure `APP_ROUTER_API_URL`, `APP_ROUTER_API_KEY`, `AI_MODEL`, and `NEXT_PUBLIC_WHATSAPP_PHONE_NUMBER` as applicable.

The assistant is constrained from inventing business claims, health advice, stock, or pricing. The server integration follows the official OpenAI Responses/API security principle of keeping API keys in server-side environment variables.

## Orders and delivery

Authenticated buyers can submit basket quantities through pay-on-delivery checkout. Orders begin as `PENDING` without trusting browser-supplied totals. Managers confirm availability and pricing, then progress orders through confirmed, processing, ready, dispatched, in transit, delivered, completed, or cancelled. Workers may update only dispatch/delivery progress. Every status change is recorded and generates a buyer notification.

## Payments and email

The models and environment boundaries are provider-neutral. No payment gateway or email delivery is claimed as operational until real provider credentials and adapters are supplied. Keep transaction verification server-side.

## Commands

- `npm run dev` , Next.js development server and watched Express API
- `npm run web:dev` , Next.js development server only
- `npm run server:dev` , watched Express API
- `npm run build` , optimized production frontend build
- `npm run start` , production frontend server
- `npm run server:start` , production API
- `npm run lint` , lint frontend and backend
- `npm test` , API security and contract smoke tests
- `npm run db:check` , perform a real MongoDB ping
- `npm run media:import` , upload the authorised image manifest to Cloudinary and save returned metadata to MongoDB
- `npm run admin:seed` , securely create or rotate the configured initial Super Admin

## Deployment

Deploy the frontend and API as separate services or within one private network. Configure HTTPS, production URLs, long random JWT secrets, a managed MongoDB cluster, Cloudinary, centralized logging, backups and health monitoring. Run `npm run build`, `npm test` and `npm run lint` in CI. Never seed development catalogue prices as verified business prices.

## Operational content

Prices in the current static discovery catalogue are visibly marked as development data. Contact details, location, certifications, stock claims and business statistics are not invented. Managers can maintain verified public information using `ContentBlock` records. Replace representative agricultural photography with authorised first-party assets when available.
