# AZRON Cheats - Free Fire Gaming Platform

## Overview

AZRON Cheats is a complete e-commerce platform for Free Fire gaming cheats and tools. The application features a full-stack web application with dark gaming aesthetic, comprehensive cart functionality, Indian payment integration, cryptocurrency support, and automated order processing with Discord notifications. The platform showcases three main product categories: Android cheats, PC cheats (including AZRON BYPASS and AZRON EXTERNAL PANEL), and iOS solutions, targeting Free Fire players across all platforms.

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

### E-commerce & Gaming Integration
- **Cart System**: Zustand-powered shopping cart with persistent state management
- **Payment Processing**: Complete Indian payment integration (UPI, Paytm, PhonePe, GPay) and cryptocurrency support (Bitcoin, Ethereum, USDT)
- **Order Management**: Automated order processing with payment verification, screenshot uploads, and Discord webhook notifications
- **Product Catalog**: Three main categories - Android cheats (3 tiers), PC solutions (Original PC Cheats, AZRON BYPASS, AZRON EXTERNAL PANEL), and iOS plans
- **Customer Communication**: Integrated WhatsApp (+91 9122406498), Telegram (@azroncheats), and Discord (1233107669980549253) support

### Production Features
- **Discord Integration**: Webhook URL configured for real-time order notifications
- **File Upload System**: Multer-based payment proof handling with 5MB image upload limits
- **Session Management**: PostgreSQL-based user sessions with secure authentication
- **Mobile Responsive**: Gaming-focused design optimized for all devices
- **SEO Ready**: Meta descriptions, Open Graph tags, and structured markup for search visibility

### Deployment Status
- **Ready for Production**: Complete full-stack application with no placeholders or mock data
- **Environment Variables**: Configured for DATABASE_URL and optional Stripe integration
- **Asset Management**: Optimized static file serving with proper caching headers
- **Error Handling**: Comprehensive validation and user-friendly error messaging