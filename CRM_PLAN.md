# SimpleDesk CRM — Product Plan
### A no-BS CRM for small business owners in LA

---

## The Problem

Salesforce and HubSpot are built for enterprise sales teams. They're expensive,
slow to set up, and require training just to log a phone call. Small biz owners
need something that works like a fast notebook — not a corporate tool.

---

## Core Features

### 1. Customer Profiles
Each customer record stores:
- First name, last name
- Email address(es)
- Phone number(s)
- Business name (optional)
- Address / neighborhood (useful for LA-based local biz)
- Tags (e.g. "VIP", "lead", "vendor", "repeat buyer")
- Notes (freeform text field)
- Date added / last contacted

### 2. Interaction Log
Every touchpoint is logged against a customer:

| Interaction Type | Details captured |
|---|---|
| Email (sent) | Subject, body snippet, date |
| Email (received) | Subject, body snippet, date |
| Phone call | Direction (in/out), duration, notes |
| In-person meeting | Location, topic, notes |
| Text / DM | Platform, message summary |
| Quote / Invoice sent | Amount, status |
| Other | Freeform label + notes |

Interactions are displayed as a timeline on the customer profile — newest first.

### 3. Search
- Search by: name, email, phone, tags, notes, interaction content
- Fuzzy matching so typos still find the right person
- Filter by: interaction type, date range, tags
- Results ranked by recency of contact

### 4. Dashboard (Home Screen)
- Customers you haven't contacted in 30+ days (follow-up nudge)
- Recent interactions across all customers
- Quick-add buttons: New Customer, Log Interaction

### 5. Quick Actions
- One-click to log a call, email, or meeting from any customer profile
- "Quick note" — just type and attach to a customer in seconds

---

## What We're NOT Building (v1)
- Email sync / Gmail integration (too complex for v1, add later)
- Automated sequences / drip campaigns
- Pipeline / deal stages (that's Salesforce territory)
- Mobile app (responsive web first)

---

## Tech Stack Options

### Option A — Next.js + SQLite (Recommended for solo founder / MVP)
**Best for:** Getting live fast, running cheaply, owning your data

| Layer | Choice | Why |
|---|---|---|
| Frontend | Next.js (App Router) + Tailwind CSS | Fast to build, great UX, easy deploy |
| Backend | Next.js API Routes | No separate server needed |
| Database | SQLite via Prisma | Zero setup, file-based, easy backup |
| Auth | NextAuth.js (email magic link) | Simple, no password management |
| Hosting | Vercel (free tier) | One-command deploy |
| Search | SQLite FTS5 (full-text search) | Built-in, fast, no extra service |

**Pros:** Cheapest to run ($0/mo to start), full data ownership, simple to self-host
**Cons:** SQLite doesn't scale past ~10 concurrent users well (fine for solo/small team)

---

### Option B — Next.js + PostgreSQL (Recommended if sharing with a team)
**Best for:** Multi-user access, slightly more scalable

| Layer | Choice | Why |
|---|---|---|
| Frontend | Next.js + Tailwind CSS | Same as above |
| Backend | Next.js API Routes | Same as above |
| Database | PostgreSQL via Prisma | Handles concurrency, great search |
| Auth | NextAuth.js | Same as above |
| Hosting | Vercel + Neon (free Postgres) | Still cheap, production-grade DB |
| Search | PostgreSQL full-text search | Built-in `tsvector` / `tsquery` |

**Pros:** Production-ready, scales with your team, Neon free tier is generous
**Cons:** Slightly more setup than SQLite

---

### Option C — Supabase (Recommended if you want a managed backend fast)
**Best for:** Speed of development, built-in auth + real-time

| Layer | Choice | Why |
|---|---|---|
| Frontend | Next.js + Tailwind CSS | Same as above |
| Backend | Supabase (REST + RPC) | Auto-generated API, no backend code |
| Database | Supabase Postgres | Hosted Postgres with dashboard |
| Auth | Supabase Auth | Built-in, magic link / OAuth |
| Hosting | Vercel | Same as above |
| Search | Supabase full-text search | Postgres FTS wrapped nicely |

**Pros:** Fastest to get running, dashboard to view/edit data directly, real-time updates
**Cons:** Vendor lock-in, free tier has limits, less control

---

## Recommended Build Path (MVP in ~2 weeks)

**Stack: Next.js + Tailwind + SQLite (Prisma) + NextAuth**

### Week 1
- [ ] Set up Next.js project + Tailwind + Prisma + SQLite
- [ ] Data models: `Customer`, `Interaction`, `User`
- [ ] Auth: magic link login (NextAuth)
- [ ] Customer CRUD: add, edit, view, delete
- [ ] Interaction log: add any interaction type to a customer

### Week 2
- [ ] Search: full-text search across names, emails, notes, interactions
- [ ] Dashboard: recent activity + follow-up nudges
- [ ] Polish: responsive layout, fast keyboard shortcuts
- [ ] Deploy to Vercel

---

## Data Models (simplified)

```
Customer {
  id
  firstName
  lastName
  email          // primary
  phone          // primary
  businessName
  address
  tags           // array of strings
  notes          // freeform
  createdAt
  updatedAt
  lastContactedAt
}

Interaction {
  id
  customerId     // foreign key → Customer
  type           // email_sent | email_received | call | meeting | text | other
  direction      // inbound | outbound (for calls/emails)
  subject        // optional
  body           // freeform notes
  occurredAt     // when it happened
  createdAt
}

User {
  id
  email
  name
  createdAt
}
```

---

## Search Strategy

Use **SQLite FTS5** (or PostgreSQL `tsvector`) to index:
- `Customer.firstName + lastName + email + phone + businessName + notes + tags`
- `Interaction.subject + body`

Query joins both tables and ranks results by:
1. Exact match on email / phone (highest priority)
2. Name match
3. Interaction content match (lowest priority)

This gives Google-like search across your entire CRM from one box.

---

## Future Features (v2+)
- Gmail / Outlook sync to auto-import emails as interactions
- Mobile-first PWA
- CSV import (migrate from spreadsheets)
- Reminders / follow-up scheduling
- Basic pipeline view (leads → active → closed)
- WhatsApp / SMS log integration
- AI-powered summary: "catch me up on this customer"

---

## Cost Estimate (Running the MVP)
| Service | Cost |
|---|---|
| Vercel (hosting) | $0 (free tier) |
| SQLite (file on server) | $0 |
| Domain (optional) | ~$12/yr |
| **Total** | **$0–$12/yr** |

If you upgrade to Postgres via Neon: still $0 on their free tier.

---

## Summary Recommendation

Start with **Option A (Next.js + SQLite)**. You'll have a working CRM in 2 weeks
that costs nothing to run, owns all your data locally, and does exactly what you
need — no Salesforce bloat, no $100/month subscriptions.

When you outgrow it (team of 5+, need real-time sync), migrate to Option B
(Postgres) with minimal code changes since Prisma handles the switch.
