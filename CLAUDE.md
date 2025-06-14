# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a RedwoodSDK (RWSDK) standard starter project - a TypeScript full-stack web application running on Cloudflare Workers with:

- **Framework**: RedwoodSDK with Vite for bundling
- **Runtime**: Cloudflare Workers with Node.js compatibility
- **Database**: Prisma with D1 (SQLite) via `@prisma/adapter-d1`
- **Authentication**: WebAuthn/Passkey authentication with `@simplewebauthn/server`
- **Session Management**: Durable Objects for persistent sessions
- **Styling**: TailwindCSS v4 with class-variance-authority and clsx
- **UI Components**: shadcn/ui (New York style, with Lucide icons)

## Architecture

### Core Application Structure
- **Entry Point**: `src/worker.tsx` - Main Cloudflare Worker that defines the app with `defineApp()`
- **Database Setup**: `src/db.ts` - Exports `db` (PrismaClient) and `setupDb()` for initialization
- **Session Management**:
  - `src/session/durableObject.ts` - SessionDurableObject class extending Cloudflare DurableObject
  - `src/session/store.ts` - Session store wrapper using `defineDurableSession()`
- **Authentication**: `src/app/pages/user/functions.ts` - WebAuthn passkey registration/login functions

### Request Flow
1. Worker receives request → `defineApp()` middleware chain
2. `setupDb(env)` initializes Prisma client with D1 adapter
3. `setupSessionStore(env)` configures session management
4. Session loaded via `sessions.load(request)`
5. User loaded from database if session exists
6. Routes processed via `render(Document, routes)`

### Database Schema
- **User**: id (UUID), username (unique), createdAt, credentials relation
- **Credential**: WebAuthn credential data linked to user via userId
- Generated Prisma client outputs to `generated/prisma/` directory

## Common Commands

### Development
```bash
pnpm dev              # Start development server
pnpm build            # Build for production
pnpm preview          # Preview production build
pnpm types            # Run TypeScript checks
pnpm check            # Generate types and run TypeScript checks
```

### Database Operations
```bash
pnpm migrate:dev      # Apply migrations locally (generates Prisma client first)
pnpm migrate:prd      # Apply migrations to remote D1 database
pnpm migrate:new      # Create new migration
pnpm seed             # Run seed script via worker
pnpm generate         # Generate Prisma client and wrangler types
```

### Deployment
```bash
pnpm release          # Full deploy: ensure env → clean → generate → build → deploy
```

## Configuration Requirements

### wrangler.jsonc Setup
Before deployment, replace `__change_me__` placeholders:
- `name`: Application name
- `WEBAUTHN_APP_NAME`: WebAuthn relying party name
- `d1_databases.database_name` and `database_id`: Create via `npx wrangler d1 create <name>`

### Environment Variables
- `DATABASE_URL`: Set automatically by Wrangler for D1
- `WEBAUTHN_RP_ID`: Optional, defaults to request hostname
- `WEBAUTHN_APP_NAME`: Required for production WebAuthn display name