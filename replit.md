# VotePoll - Modern Voting Platform

## Overview

VotePoll is a modern, full-stack voting platform that enables administrators to create beautiful polls with image support and allows users to vote on them. The application features a clean, minimalist design inspired by Linear and Vercel aesthetics, with a focus on trust, clarity, and seamless user experience.

The platform consists of an admin dashboard for poll management, public voting interfaces, and real-time results visualization. It emphasizes professional presentation through exceptional typography (Inter font), subtle depth, and instant visual feedback.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System:**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool and development server for fast HMR and optimized production builds
- Wouter for lightweight client-side routing
- TanStack Query (React Query) for server state management with automatic caching and background refetching

**UI Component Strategy:**
- shadcn/ui component library (New York style variant) providing accessible, customizable Radix UI primitives
- Tailwind CSS for utility-first styling with custom design tokens
- Class Variance Authority (CVA) for component variant management
- Design system built on spacing units (2, 4, 6, 8, 12, 16) and consistent typography hierarchy

**State Management:**
- React Context for authentication state (`AuthProvider`)
- TanStack Query for server state with disabled refetch behaviors (staleTime: Infinity)
- Form state managed via react-hook-form with Zod validation

**Design System:**
- Custom color palette using CSS variables with HSL color space for theme flexibility
- Responsive breakpoints: mobile-first approach withmd (768px) and lg breakpoints
- Custom border radius tokens: sm (3px), md (6px), lg (9px)
- Elevation system using overlay backgrounds (`elevate-1`, `elevate-2`) for hover/active states

### Backend Architecture

**Server Framework:**
- Express.js as the HTTP server with session-based authentication
- TypeScript for type safety across the full stack
- Modular route organization separating authentication from API endpoints

**Authentication & Session Management:**
- Passport.js with LocalStrategy for username/password authentication
- Session storage using connect-pg-simple (PostgreSQL-backed sessions)
- Scrypt for password hashing with salt generation
- Support for both username and email-based authentication
- Admin role-based access control

**API Design:**
- RESTful endpoints following resource-oriented patterns
- Authentication middleware for protected routes
- Admin-only endpoints for poll creation
- Vote tracking with user-poll relationship enforcement

**Security Measures:**
- Timing-safe password comparison to prevent timing attacks
- Session-based authentication with secure cookie handling
- CSRF protection through session validation
- Admin seeding script with hardcoded credentials (kayadeniz1/cloudedsnyx2!)

### Data Storage & ORM

**Database:**
- PostgreSQL via Neon serverless driver with WebSocket support
- Connection pooling for efficient database resource management

**ORM & Schema:**
- Drizzle ORM for type-safe database queries and migrations
- Schema-first approach with TypeScript types generated from database schema
- Drizzle-Zod integration for runtime validation from database schema

**Data Model:**
- **Users:** id, username, password (hashed), isAdmin flag, timestamps
- **Polls:** id, title, description, createdById (foreign key), timestamps
- **PollOptions:** id, pollId (cascade delete), text, imageUrl, orderIndex
- **Votes:** id, pollId (cascade delete), optionId (cascade delete), userId, timestamps

**Database Relations:**
- One-to-many: User → Polls (created polls)
- One-to-many: User → Votes (cast votes)
- One-to-many: Poll → PollOptions
- One-to-many: Poll → Votes
- Cascade deletion ensures referential integrity when polls are removed

### External Dependencies

**Core Runtime Dependencies:**
- Node.js runtime with ES modules
- @neondatabase/serverless: PostgreSQL serverless driver with WebSocket support
- ws: WebSocket library required by Neon driver

**Authentication & Session:**
- passport: Authentication middleware
- passport-local: Username/password strategy
- express-session: Session management
- connect-pg-simple: PostgreSQL session store

**Database & Validation:**
- drizzle-orm: Type-safe ORM
- drizzle-kit: Migration and schema management CLI
- drizzle-zod: Zod schema generation from Drizzle schemas
- zod: Runtime type validation

**UI Component Library (Radix Primitives):**
- @radix-ui/react-* packages: Accessible, unstyled component primitives for dialog, dropdown, toast, form controls, etc.
- cmdk: Command palette component

**Frontend Utilities:**
- @tanstack/react-query: Server state management
- react-hook-form: Form state management
- @hookform/resolvers: Validation resolver for react-hook-form
- wouter: Lightweight routing
- date-fns: Date formatting and manipulation
- lucide-react: Icon library
- embla-carousel-react: Carousel component

**Styling:**
- tailwindcss: Utility-first CSS framework
- tailwind-merge & clsx: Conditional class merging
- class-variance-authority: Component variant management
- autoprefixer: CSS vendor prefixing

**Build Tools:**
- vite: Frontend build tool and dev server
- @vitejs/plugin-react: React support for Vite
- esbuild: Backend bundling for production
- tsx: TypeScript execution for development
- @replit/vite-plugin-*: Replit-specific development tools

**Third-Party Integrations:**
- Discord webhook integration for user registration notifications (optional, configured via DISCORD_WEBHOOK_URL environment variable)
- Supports email and IP address logging for new registrations

**Environment Variables Required:**
- DATABASE_URL: PostgreSQL connection string (required)
- DISCORD_WEBHOOK_URL: Discord webhook for notifications (optional)
- NODE_ENV: Environment mode (development/production)

**Font Loading:**
- Google Fonts CDN: Inter, Architects Daughter, DM Sans, Fira Code, Geist Mono
- Preconnect optimization for faster font loading