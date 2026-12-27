<p align="center">
  <img src="assets/banner.svg" alt="InfoTracker. Supplier feeds, kept in one place." width="100%"/>
</p>

A small tool I built to keep track of product data from supplier XML feeds.

The problem is simple: every supplier publishes their catalogue as an XML
feed, but no two feeds use the same tag names. One calls it `<code>`, another
`<sku>`, a third something else entirely. Checking prices and stock by hand
across a few suppliers gets old fast.

InfoTracker lets you register a supplier feed once, map its XML tags to the
fields you care about (code, price, stock, category), and then pull the data
into a database on demand so you have a history instead of just today's file.

## How it works

- **Backend (`api/`)**: FastAPI + SQLAlchemy + PostgreSQL. Handles users
  (JWT login), suppliers, and the per-supplier field mapping.
- **Collector (`run_collector.py`)**: a plain script that walks every
  supplier in the database, downloads its XML feed, applies the field
  mapping, and upserts one row per product per day into `product_data`.
- **Frontend (`frontend/`)**: Next.js app for logging in, adding suppliers,
  and editing their field mappings.

## Architecture

<p align="center">
  <img src="assets/architecture.svg" alt="How InfoTracker fits together: supplier feeds, field mapping, collector, PostgreSQL, web UI." width="100%"/>
</p>

## Running it locally

You need Python 3.12, Node, and a local PostgreSQL.

### Backend

```bash
createdb infotracker_db

python3 -m venv venv
source venv/bin/activate
pip install -r api/requirements.txt

cp .env.example .env   # then edit DATABASE_URL / SECRET_KEY
export $(grep -v '^#' .env | xargs)

uvicorn api.main:app --reload --port 8000
```

Tables are created on startup. Create your first user with:

```bash
curl -X POST http://localhost:8000/users/ \
  -H 'Content-Type: application/json' \
  -d '{"email": "you@example.com", "password": "your-password"}'
```

### Collector

Once you've added a supplier and mapped its fields (see below), run:

```bash
python run_collector.py
```

It prints what it did per supplier. Run it again the same day and it updates
that day's rows instead of duplicating them.

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:3000 and log in with the user you created. If the API
runs somewhere other than `http://localhost:8000`, copy
`frontend/.env.example` to `frontend/.env.local` and set
`NEXT_PUBLIC_API_URL`.

## Stack

- FastAPI, SQLAlchemy, PostgreSQL, python-jose + passlib (JWT + bcrypt)
- Next.js 15, React 19, TypeScript, Tailwind CSS, axios

## Status / next steps

This is a work in progress, built for my own use first. Things I still want
to do:

- Finish the signup flow (users are created through the API for now)
- A real dashboard: price/stock history per product, not just raw rows
- Run the collector on a schedule instead of by hand
- Handle feeds where products aren't under a `<product>` tag, and other
  XML shapes I haven't run into yet
- Tests, especially around the collector's parsing

## Examples and security

A worked example, from registering a feed to reading the collected rows, is
in [docs/EXAMPLES.md](docs/EXAMPLES.md). To report a security problem, see
[SECURITY.md](SECURITY.md).

## License

MIT. See [LICENSE](LICENSE).
