# AZRON Cheats - Free Fire Gaming Platform

## Overview

AZRON Cheats is a premium gaming services platform specializing in Free Fire cheats and tools. The application is built as a full-stack web application featuring a dark-themed marketing website with product showcase sections for Android, PC, and iOS gaming platforms. The site emphasizes safety, undetectability, and professional quality of gaming enhancement tools, targeting Free Fire players across multiple platforms.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern component patterns
- **Routing**: Wouter for lightweight client-side routing
- **Styling**: Tailwind CSS with custom dark theme variables and gradient designs
- **UI Components**: Radix UI components with custom shadcn/ui styling for consistent design system
- **State Management**: TanStack Query (React Query) for server state management and API interactions
- **Build Tool**: Vite for fast development and optimized production builds

### Backend Architecture
- **Runtime**: Node.js with Express.js framework for RESTful API development
- **Language**: TypeScript with ES modules for type safety and modern JavaScript features
- **Development**: Hot module replacement and middleware setup for efficient development workflow
- **Storage Interface**: Abstracted storage layer with in-memory implementation (MemStorage) for user management
- **Route Organization**: Centralized route registration system with /api prefix for all endpoints

### Data Storage Solutions
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Connection**: Neon serverless PostgreSQL database via environment-based connection string
- **Schema Management**: Drizzle migrations with shared schema definitions between client and server
- **Session Storage**: PostgreSQL-based session storage using connect-pg-simple for user sessions

### Design System
- **Theme**: Custom dark theme with electric blue and neon blue accent colors
- **Typography**: Inter font family for modern, clean readability
- **Layout**: Responsive design with mobile-first approach and gaming-focused aesthetics
- **Icons**: Font Awesome integration for comprehensive icon coverage

### Development Environment
- **Monorepo Structure**: Client, server, and shared code organization in single repository
- **TypeScript Configuration**: Shared types and schemas between frontend and backend
- **Path Aliases**: Configured import aliases for cleaner code organization (@/, @shared/)
- **Hot Reloading**: Development setup with automatic refresh and error overlay for rapid iteration

## External Dependencies

### UI and Styling
- **Radix UI Primitives**: Complete set of accessible UI components (accordion, dialog, dropdown, etc.)
- **Tailwind CSS**: Utility-first CSS framework with PostCSS processing
- **class-variance-authority**: Type-safe component variant management
- **cmdk**: Command palette component for enhanced user interaction

### Data and API Management  
- **TanStack React Query**: Server state management with caching and synchronization
- **Drizzle ORM**: Type-safe PostgreSQL database toolkit with Zod integration
- **Neon Database**: Serverless PostgreSQL database service for production deployment

### Development Tools
- **Vite**: Modern build tool with React plugin and development server
- **TypeScript**: Type checking and modern JavaScript features
- **ESBuild**: Fast JavaScript bundler for production builds
- **TSX**: TypeScript execution engine for development server

### Gaming Platform Integration
- **Asset Management**: Static asset handling for gaming logos and branding materials
- **Payment Processing**: Placeholder integration ready for payment gateway implementation
- **Platform Detection**: Mobile-responsive design for cross-platform gaming audience