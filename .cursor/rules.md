# ACMRS — Cursor Rules

> **Alcohol Consumption Management and Reward System**
> Full product spec: `docs/PRD.md`

## Architecture

Build **three apps sharing one backend**:

| App | Stack | Users |
| --- | --- | --- |
| `buyer-app/` | Flutter (mobile) | Alcohol buyers |
| `seller-app/` | Flutter (mobile) | Licensed liquor stores |
| `gov-dashboard/` | Responsive web | Health / Excise / Policy admins |
| `backend/` | Django REST Framework | Shared API |

- Keep business logic in the backend; clients are thin presentation layers.
- Use role-based access: `buyer`, `seller`, `government`.
- Government analytics must be **anonymous** — never expose PII in aggregate views.

## Tech Stack

- **Backend:** Django REST Framework, PostgreSQL, JWT + OTP auth
- **Mobile:** Flutter, Material Design 3, Firebase Cloud Messaging
- **Cloud:** Firebase (push, optional auth), AWS (hosting/storage as needed)
- **QR:** Dynamic QR codes tied to buyer identity and verification status

Do not introduce alternate frameworks unless explicitly requested.

## Project Layout

```
backend/          # Django project + apps per API module
buyer-app/        # Flutter buyer app
seller-app/       # Flutter seller app
gov-dashboard/    # Government admin web app
docs/PRD.md       # Source of truth for features
```

## Domain Rules

### Alcohol unit calculation

Always use the canonical formula on the server:

```
Alcohol Units = (Volume in ml × Alcohol % × 0.789) / 1000
```

Never duplicate this logic in clients — call the `Alcohol Calculator` API.

### Purchase approval flow

1. Seller scans buyer QR → backend verifies identity and limits
2. Seller enters product details → backend calculates units
3. Backend returns status: **Approved** (green), **Near Limit** (yellow), **Rejected** (red)
4. Seller confirms approve/reject → purchase recorded, limits updated, notifications sent

### Reward points

| Role | Condition | Points |
| --- | --- | --- |
| Buyer | Below monthly limit | +100 |
| Buyer | Reduce monthly drinking | +200 |
| Buyer | No excessive drinking | +300 |
| Seller | 100% verification | +100 |
| Seller | No violations | +200 |
| Seller | High compliance | +500 |

Reward logic lives in the backend `Rewards` module only.

## API Modules

Implement as separate Django apps or namespaced routers:

`Authentication` · `Buyer` · `Seller` · `Government` · `QR Verification` · `Alcohol Calculator` · `Purchase` · `Rewards` · `Analytics` · `Notifications` · `Reports`

## Database Entities

Core models: `Buyer`, `Seller`, `GovernmentUser`, `AlcoholProduct`, `Purchase`, `Reward`, `RewardHistory`, `Notification`, `AlcoholLimit`, `QRVerification`, `Compliance`, `Analytics`, `District`, `State`, `AuditLog`

- Every state-changing action writes to `AuditLog`.
- Aadhaar numbers must be encrypted at rest; never log or return raw values.

## Security (non-negotiable)

- JWT authentication on all protected endpoints
- RBAC enforced at view/permission level, not only in the UI
- HTTPS only; no secrets in source control
- OTP for login flows; mock Aadhaar verification acceptable for MVP
- Encrypt sensitive PII (Aadhaar) — use environment variables for keys

## Design System

Government-grade, clean, trustworthy — not game-like.

| Token | Value |
| --- | --- |
| Primary Green | `#2E7D32` |
| Secondary Green | `#66BB6A` |
| Background | `#FFFFFF` |
| Cards | `#F8F9FA` |
| Success | `#4CAF50` |
| Warning | `#FFC107` |
| Danger | `#E53935` |
| Text | `#212121` |
| Secondary Text | `#616161` |
| Borders | `#E0E0E0` |

- Font: **Poppins** (Bold headings, Regular body, Medium buttons)
- Rounded corners: 12–16 px; soft shadows; large stat cards
- Mobile-first; accessible contrast ratios
- White background with green accents throughout

## Coding Conventions

### Backend (Python / Django)

- Use Django REST Framework serializers and viewsets; prefer class-based views
- Validate all input at the serializer layer
- Return consistent error shapes: `{ "detail": "...", "code": "..." }`
- Use migrations for all schema changes; never edit DB manually
- Environment config via `.env` (not committed)

### Flutter

- Feature-first folder structure: `features/<name>/` with `data/`, `domain/`, `presentation/`
- Shared theme and color tokens in a central `core/theme/`
- Reuse widgets across buyer and seller apps where possible (`shared/` package or module)
- Handle loading, error, and empty states on every screen

### Government Dashboard

- Responsive sidebar layout per PRD
- Charts for analytics: age, gender, district, state, trends, heat maps
- Export support: PDF, Excel, CSV

## MVP Scope

Prioritize these before nice-to-haves:

**Buyer:** registration/login, Aadhaar verification (mock OK), QR code, dashboard with limits, purchase history, rewards, notifications

**Seller:** login, QR scanner, buyer verification, purchase approve/reject, transactions, compliance score, rewards

**Government:** buyer/seller management, limit configuration, anonymous analytics, reward management, reports/exports

Defer: face verification, real Aadhaar API integration, gym/insurance reward fulfillment.

## General Principles

- Minimize diff scope — change only what the task requires
- Match existing naming and patterns before introducing new abstractions
- Reference `docs/PRD.md` when feature behavior is unclear
- Do not commit `.env`, credentials, or raw Aadhaar test data
