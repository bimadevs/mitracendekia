# Project Structure & Architecture

## Directory Organization

### Core Application Structure
```
src/
├── app/                    # Next.js App Router pages and layouts
│   ├── api/               # API route handlers
│   ├── auth/              # Authentication pages (signin, signup)
│   ├── admin/             # Admin panel pages
│   ├── dashboard/         # User dashboard
│   ├── layout.tsx         # Root layout component
│   ├── page.tsx          # Home page
│   ├── providers.tsx     # Context providers wrapper
│   └── globals.css       # Global styles
├── lib/                   # Shared utilities and configurations
│   ├── auth.ts           # NextAuth configuration
│   └── prisma.ts         # Prisma client instance
└── types/                 # TypeScript type definitions
    └── next-auth.d.ts    # NextAuth type extensions
```

### Database & Configuration
```
prisma/
├── schema.prisma         # Database schema definition
├── seed.ts              # Database seeding script
└── migrations/          # Database migration files (PostgreSQL)

.kiro/                   # Kiro IDE configuration
└── steering/           # AI assistant guidance documents
```

## API Route Patterns

### Authentication Routes
- `/api/auth/[...nextauth]` - NextAuth.js handlers
- `/api/auth/register` - User registration

### Content Management
- `/api/content` - Public content listing
- `/api/admin/content` - Admin content CRUD operations
- `/api/admin/content/[id]` - Individual content operations

### Payment System
- `/api/payment/create` - Initialize payment
- `/api/payment/callback` - Payment gateway callbacks

## Page Route Structure

### Public Routes
- `/` - Login page (root path)
- `/auth/signup` - Registration page

### Protected Routes
- `/dashboard` - User content dashboard
- `/admin` - Admin panel (admin role required)
- `/admin/content/new` - Create new content
- `/admin/content/[id]/edit` - Edit existing content

## Component Architecture

### Layout Patterns
- Root layout with providers wrapper
- Consistent header/navigation across pages
- Role-based conditional rendering

### State Management
- NextAuth session management
- Client-side state with React hooks
- Server-side data fetching in API routes

## Database Schema

### Core Models
- **User**: Authentication and role management
- **Content**: Learning materials with pricing
- **Purchase**: Transaction records linking users to content

### Relationships
- User → Purchase (one-to-many)
- Content → Purchase (one-to-many)
- Unique constraint on user-content purchases

## Naming Conventions

### Files & Directories
- Use kebab-case for route segments: `/admin/content/new`
- Use PascalCase for React components: `AdminDashboard.tsx`
- Use camelCase for utilities: `authOptions`, `prisma.ts`

### Database
- Use PascalCase for model names: `User`, `Content`, `Purchase`
- Use camelCase for field names: `userId`, `createdAt`
- Use SCREAMING_SNAKE_CASE for enums: `USER_ROLE`, `CONTENT_TYPE`

## Security Patterns

### Authentication
- Server-side session validation in API routes
- Role-based access control (USER/ADMIN)
- Protected route redirects for unauthorized access

### Data Validation
- Input validation in API route handlers
- Type safety with TypeScript throughout
- Prisma schema constraints for data integrity