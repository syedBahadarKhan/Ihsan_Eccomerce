# Saudi E-Commerce Backend Service

Production-ready Modular Monolith built with Node.js, Express, TypeScript, and MongoDB.

## Architecture Highlights
- **Module Separation**: Each business capability lives within its self-contained domain module inside src/modules/.
- **Layered Pattern**: Controller (HTTP interface) -> Service (Business logic) -> Repository (Data access) -> Model (Mongoose schema).
- **Security**: Strict CORS policies, Helmet HTTP security headers, JWT rotating tokens, and rate limiters.
- **Integration Abstractions**: Loose coupling for Payment gateways, Shipping providers, Cloudinary, and Messaging.
