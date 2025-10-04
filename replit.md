# MANNY - Manicure Mentor Assistant

## Overview

MANNY is an intelligent virtual assistant designed specifically for modern manicurists. The application provides AI-powered mentorship across seven key areas of professional development: technical skills, marketing & sales, financial management, customer service, self-esteem & motivation, organization & productivity, and health & wellness.

The platform features a conversational AI interface powered by Google's Gemini API, offering personalized guidance and support through category-specific chat interactions. Each category has its own dedicated chat context with specialized system prompts tailored to address the unique challenges manicurists face in that domain.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool and development server
- Wouter for lightweight client-side routing
- Single-page application (SPA) architecture with conditional rendering for category selection and chat views

**UI Component System**
- Shadcn UI component library (New York style variant) with Radix UI primitives
- Tailwind CSS for styling with custom design tokens
- Component structure organized under `@/components` with reusable UI primitives in `@/components/ui`
- Custom components: `CategoryCard`, `ChatInterface`, `HeroSection`, `MotivationalQuote`, `ThemeToggle`

**State Management**
- TanStack Query (React Query) for server state management, caching, and data fetching
- Local component state for UI interactions
- Custom hooks for cross-cutting concerns (mobile detection, toast notifications)

**Design System**
- Dual theme support (light/dark mode) with persistent user preference
- Rose-based color palette as primary brand color (#F8D7DA, #F1A7B0)
- Category-specific accent colors for visual differentiation
- Typography: Poppins for headings, Inter for body text
- Responsive design with mobile-first approach

### Backend Architecture

**Server Framework**
- Express.js server with TypeScript
- RESTful API design pattern
- In-development: Vite middleware integration for HMR (Hot Module Replacement)
- Production: Static file serving from compiled build

**API Endpoints**
- `GET /api/messages/:categoryId` - Retrieve chat history for a specific category
- `POST /api/chat` - Send user message and receive AI-generated response

**Data Storage Layer**
- Current: In-memory storage implementation (`MemStorage` class) using Map data structures
- Schema defined with Drizzle ORM for future PostgreSQL migration
- Database configuration ready for Neon PostgreSQL serverless deployment
- Two primary data models: Users and Messages

**AI Integration**
- Google Gemini API integration via `@google/genai` package
- Category-specific system prompts that define MANNY's persona and expertise for each domain
- Conversation history maintained per category for contextual responses
- Streaming or direct response pattern (implementation depends on Gemini model version)

**Session Management**
- Planned: Express session management with PostgreSQL session store (`connect-pg-simple`)
- User authentication schema defined but not yet implemented in routes

### Data Models

**Users Table**
- Primary key: UUID (generated via `gen_random_uuid()`)
- Fields: username (unique), password
- Purpose: Future authentication and personalization

**Messages Table**
- Primary key: UUID
- Fields: categoryId, text, sender (user/manny), timestamp
- Indexes chat history by category for efficient retrieval
- No foreign key to users (currently anonymous usage)

### Validation & Type Safety

**Schema Validation**
- Zod schemas generated from Drizzle ORM definitions via `drizzle-zod`
- Runtime validation on API requests
- Type inference from schemas ensures consistency between database and application layer

**TypeScript Configuration**
- Strict mode enabled for maximum type safety
- Path aliases configured for clean imports (`@/`, `@shared/`, `@assets/`)
- ESNext module system with bundler resolution

### Category System

Seven distinct mentorship categories, each with dedicated:
- Icon and color coding for visual identity
- System prompt optimizing AI responses for domain expertise
- Independent chat history and context
- UI customization (icon, accent color, descriptions)

Categories: Técnicas (Techniques), Marketing & Vendas (Marketing & Sales), Finanças & Gestão (Finance & Management), Atendimento & Relacionamento (Customer Service), Autoestima & Motivação (Self-esteem & Motivation), Organização & Rotina (Organization & Routine), Saúde & Bem-estar (Health & Wellness)

### Development Workflow

**Development Mode**
- Vite dev server with HMR
- Express API server running concurrently
- Source maps enabled for debugging
- Replit-specific plugins: runtime error overlay, cartographer, dev banner

**Production Build**
- Client: Vite builds React app to `dist/public`
- Server: esbuild bundles Express app to `dist/index.js`
- Platform: Node.js, packages marked as external
- Output: ESM modules

**Database Operations**
- Drizzle Kit for schema migrations
- `db:push` command for schema synchronization
- Migration files output to `./migrations` directory

## External Dependencies

### Third-Party APIs
- **Google Gemini API**: Primary AI model for generating conversational responses (requires `GEMINI_API_KEY` environment variable)
- Model recommendation: `gemini-2.5-flash` or `gemini-2.5-pro`

### Database Services
- **Neon PostgreSQL**: Serverless PostgreSQL provider (via `@neondatabase/serverless`)
- Connection via `DATABASE_URL` environment variable
- Currently using in-memory storage; migration path defined but not active

### UI Libraries
- **Radix UI**: Unstyled, accessible component primitives (17 different component packages)
- **Shadcn UI**: Styled component system built on Radix
- **Lucide React**: Icon library for UI elements
- **CMDK**: Command menu component

### Development Tools
- **Vite**: Frontend build tool and dev server
- **Drizzle ORM**: TypeScript ORM with PostgreSQL dialect
- **TanStack Query**: Data fetching and caching
- **Zod**: Schema validation
- **Tailwind CSS**: Utility-first CSS framework with PostCSS processing

### Fonts
- **Google Fonts**: Poppins (headings) and Inter (body text) loaded via CDN in HTML head

### Session Management (Configured but Inactive)
- **connect-pg-simple**: PostgreSQL session store for Express sessions
- Will be activated when user authentication is implemented