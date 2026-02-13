# Client Management System (Next.js + MongoDB Prototype)

## Setup
1. Install dependencies: `npm install`
2. Copy env template: `cp .env.local.example .env.local`
3. Start MongoDB locally.
4. Run optional seed script: `npm run seed`
5. Start app: `npm run dev`

## Main API Endpoints
- `POST /api/auth/[...nextauth]`
- `GET/POST /api/clients`
- `PUT/DELETE /api/clients/:id`
- `GET/POST /api/users` (admin only)
- `PUT/DELETE /api/users/:id` (admin only)

## Data Models
- `User`: username, password (hashed), fullName, role, createdAt
- `Client`: name, email, phone, company, address, createdBy, createdAt, updatedAt

## Notes
- Uses NextAuth Credentials provider.
- Uses Mongoose models with indexes.
- Uses middleware auth protection.
