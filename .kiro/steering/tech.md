# Technology Stack

## Frontend Framework
- **Next.js 15** with App Router
- **React 19** with TypeScript
- **Tailwind CSS v4** for styling
- **Framer Motion** for animations
- **Lucide React** for icons

## Backend & Database
- **Next.js API Routes** for backend endpoints
- **Prisma ORM** with PostgreSQL database
- **NextAuth.js** for authentication
- **bcryptjs** for password hashing

## Development Tools
- **TypeScript 5** for type safety
- **tsx** for running TypeScript files
- **Turbopack** for fast development builds

## Common Commands

### Development
```bash
npm run dev          # Start development server with Turbopack
npm run build        # Build for production
npm start           # Start production server
npm run lint        # Run ESLint
```

### Database Operations
```bash
npm run db:generate     # Generate Prisma client
npm run db:push         # Push schema changes to database (development)
npm run db:migrate      # Create and apply migrations (production)
npm run db:studio       # Open Prisma Studio GUI
npm run db:seed         # Seed database with initial data
npm run db:reset        # Reset database and apply all migrations
```

### Project Setup
```bash
npm install             # Install dependencies
cp .env.example .env    # Setup environment variables
# Setup PostgreSQL database first, then:
npm run db:generate     # Generate Prisma client
npm run db:push         # Initialize database schema
npm run db:seed         # Seed with default admin account
```

## Environment Variables
- `DATABASE_URL`: PostgreSQL database connection string
- `NEXTAUTH_SECRET`: NextAuth.js secret key
- `NEXTAUTH_URL`: Application base URL

## Database Setup
### Local Development
1. Install PostgreSQL locally
2. Create database: `createdb mitracendekia`
3. Update DATABASE_URL in .env file

### Supabase Migration (Future)
1. Create Supabase project
2. Get connection string from Supabase dashboard
3. Update DATABASE_URL with Supabase connection string
4. Run migrations: `npm run db:migrate`

## Build Configuration
- Uses Next.js 15 App Router architecture
- TypeScript strict mode enabled
- Path aliases: `@/*` maps to `./src/*`
- Tailwind CSS v4 with PostCSS integration