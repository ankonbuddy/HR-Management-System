markdown
# HR Management Backend

A RESTful API for HR management built with Node.js, TypeScript, Express, and PostgreSQL.

## Setup Instructions

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd hr-backend
Install dependencies

bash
npm install
Set up environment variables

bash
cp .env.example .env
# Edit .env with your database credentials
Set up database

bash
# Run migrations
npx knex migrate:latest

# Run seeds (optional)
npx knex seed:run
Start the server

bash
npm run dev