# Security Architecture & Principles

## 1. Authentication & Token Management
- **Stateless Access Tokens**: Short-lived (15 minutes) JWTs stored in memory or secure HTTP-only cookies.
- **Rotating Refresh Tokens**: Long-lived (7 days) refresh tokens stored in hashed format in the database to allow immediate session revocation.
- **Passwords**: Hashed with Bcrypt (cost factor 12).

## 2. Request Security & Hardening
- **Helmet**: Enforces HTTP security headers (CSP, HSTS, X-Frame-Options).
- **CORS**: Strictly restricted to authorized origins (`CLIENT_CUSTOMER_URL` and `CLIENT_ADMIN_URL`).
- **Rate Limiting**: Protects against brute-force attacks on auth endpoints and API abuse.
- **Input Validation**: Strict Zod schema validation runs prior to entering service layers. No unvalidated user inputs reach the database.

## 3. Payment & Webhook Security
- **Asynchronous Webhook Verification**: Front-end redirects are never considered proof of payment.
- **HMAC Signatures**: Payment gateway webhooks must pass cryptographic signature verification before updating order payment status.

## 4. Secret Management
- Zero secrets committed to version control.
- Configuration managed strictly through environment variables.
