# Campus Task Manager

## Overview

Campus Task Manager is a productivity application designed specifically for college students to manage their academic tasks, assignments, and deadlines. The application provides a calendar-based interface for task visualization, workload analytics to help students understand their study patterns, and intelligent reminder systems to ensure nothing falls through the cracks. Built with a focus on clarity and ease of use, it helps students stay organized throughout their academic journey.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React 18 with TypeScript in a Single Page Application (SPA) architecture using Vite as the build tool.

**Routing**: Client-side routing implemented with Wouter, a lightweight React router. Routes include:
- Calendar view (`/`)
- Workload analytics (`/analytics`)
- Reminder settings (`/reminders`)
- Task priority settings (`/priority`)

**State Management**: TanStack Query (React Query) for server state management with infinite cache staleTime, providing optimistic updates and automatic refetching capabilities.

**UI Component System**: Shadcn UI with Radix UI primitives, providing accessible, unstyled components that are customized using Tailwind CSS. The design follows Material Design principles with influences from productivity apps like Linear and Notion.

**Styling Approach**: Tailwind CSS with a custom design system defined in CSS variables. The theme supports both light and dark modes with extensive use of HSL color values for consistent color manipulation. Typography uses Inter for body text and Space Grotesk for headings.

**Form Handling**: React Hook Form with Zod schema validation for type-safe form inputs and validation.

**Data Visualization**: Recharts library for workload analytics, displaying area charts, bar charts, and heatmaps of study patterns.

### Backend Architecture

**Server Framework**: Express.js running on Node.js with TypeScript.

**Development vs Production**: 
- Development mode uses Vite's middleware for hot module replacement and serves the app through a development server
- Production mode serves pre-built static files from the `dist/public` directory

**API Structure**: RESTful API with endpoints for:
- Task CRUD operations (`/api/tasks`, `/api/tasks/:id`)
- Reminder settings management (`/api/reminder-settings`)
- All responses use JSON serialization with proper date handling

**Validation**: Input validation using Zod schemas defined in shared schema file, ensuring type safety between client and server.

### Data Storage

**ORM**: Drizzle ORM for type-safe database operations with schema-first approach.

**Database**: PostgreSQL (configured for use with Neon serverless) with the following schema:

**Users Table**:
- Stores user credentials and profile information
- Default user created for demo purposes ("Sarah Wilson")

**Tasks Table**:
- Core entity storing task information including title, type, priority, duration, due date
- References user ID for multi-user support
- Includes optional fields for location and description
- Tracks reminder preferences and creation timestamps

**Reminder Settings Table**:
- User-specific configuration for notification preferences
- Customizable reminder timing based on priority levels
- Quiet hours and weekend mode support
- Notification style and message customization

**Current Implementation**: In-memory storage with `MemStorage` class for development/demo purposes. The architecture supports easy swapping to actual database implementation using the `IStorage` interface.

### Design System

**Color System**: HSL-based color tokens allowing for easy theme manipulation:
- Primary purple (`hsl(270 70% 52%)`) for main actions
- Neutral grays for backgrounds and borders
- Priority-specific colors (high/medium/low) for task categorization

**Spacing**: Tailwind's spacing scale with consistent use of 4px base unit (2, 4, 6, 8, 12).

**Component Patterns**:
- Sidebar navigation with collapsible mobile drawer
- Calendar grid with task pills showing up to 3 tasks per day
- Dialog-based forms for task creation and editing
- Toast notifications for user feedback

### External Dependencies

**UI Libraries**:
- Radix UI primitives (accordion, alert-dialog, avatar, checkbox, dialog, dropdown-menu, etc.)
- Lucide React for consistent iconography
- Embla Carousel for potential carousel implementations
- CMDK for command palette functionality

**Form & Validation**:
- React Hook Form for form state management
- Zod for runtime type validation
- @hookform/resolvers for integrating Zod with React Hook Form

**Data Fetching**:
- TanStack React Query for server state management
- Date-fns for date manipulation and formatting

**Development Tools**:
- Vite with React plugin for fast development
- TypeScript for type safety
- ESBuild for production builds
- Drizzle Kit for database migrations

**Database**:
- Drizzle ORM for database operations
- @neondatabase/serverless for PostgreSQL connection
- connect-pg-simple for session management (installed but not actively used)

**Styling**:
- Tailwind CSS for utility-first styling
- Autoprefixer for CSS compatibility
- class-variance-authority for component variant management
- clsx and tailwind-merge for conditional class composition

**Google Fonts**: Inter and Space Grotesk loaded from Google Fonts CDN for typography.

**Browser APIs**: Native Notification API for desktop notifications with user permission handling.