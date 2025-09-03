# ProjectionDocs - Knowledge Base Interface

## Overview

ProjectionDocs is a modern documentation and knowledge base interface designed for production teams. The application provides a clean, GitBook-style interface for managing and accessing production workflows, team operations, and YouTube show documentation. Built as a full-stack web application with React frontend and Express backend, it features a comprehensive navigation system with 7 main sections including Company Foundation, Team & Operations, Production Workflows, YouTube Shows, Tools & Systems, External Partnerships, and Policies & Procedures.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **UI Library**: Shadcn/ui components built on Radix UI primitives for accessibility
- **Styling**: Tailwind CSS with custom design tokens and CSS variables for theming
- **State Management**: TanStack Query (React Query) for server state management with custom query client configuration
- **Routing**: Wouter for lightweight client-side routing
- **Component Structure**: Modular component architecture with separate layout, content, and UI component directories

### Backend Architecture
- **Runtime**: Node.js with Express.js server framework
- **Language**: TypeScript with ES modules
- **Development**: Hot module replacement via Vite integration in development mode
- **Storage Interface**: Abstract storage layer with in-memory implementation for development
- **API Structure**: RESTful API design with `/api` prefix routing

### Data Storage Solutions
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Connection**: Neon Database serverless PostgreSQL
- **Schema Management**: Drizzle Kit for migrations and schema management
- **Development Storage**: In-memory storage implementation for rapid development

### Authentication and Authorization
- **Session Management**: Express sessions with PostgreSQL session store (connect-pg-simple)
- **User Schema**: Basic user model with username/password authentication
- **Security**: Password hashing and session-based authentication

### External Dependencies
- **Database**: Neon Database (@neondatabase/serverless) for serverless PostgreSQL
- **UI Components**: Comprehensive Radix UI component library for accessible primitives
- **Development Tools**: Replit-specific plugins for development environment integration
- **Styling**: Tailwind CSS with PostCSS for processing
- **Build Tools**: Vite for fast development and optimized production builds
- **Validation**: Zod with Drizzle-Zod for schema validation
- **Utilities**: Date-fns for date manipulation, class-variance-authority for component variants