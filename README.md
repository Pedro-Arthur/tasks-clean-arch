# Task Management System - Clean Architecture

This is a task management system built with Clean Architecture, using NestJS for the API and Angular for the frontend.

## 🏗️ Architecture

The project follows Clean Architecture principles on both backend and frontend:

### Backend (NestJS)
```
src/
├── core/                   # Core Layer
│   └── interfaces/        # Generic interfaces
├── domain/                # Domain Layer
│   ├── entities/         # Business entities
│   └── repositories/     # Repository interfaces
├── application/          # Application Layer
│   ├── dtos/            # Data Transfer Objects
│   ├── modules/         # NestJS modules configuration
│   ├── tokens/          # Dependency injection tokens
│   └── use-cases/       # Use cases
├── infrastructure/       # Infrastructure Layer
│   ├── database/        # Prisma service configuration
│   └── repositories/    # Repository implementations
└── presentation/         # Presentation Layer
    └── controllers/     # REST controllers
```

### Frontend (Angular)
```
src/app/
├── core/                 # Core Layer
│   ├── interfaces/      # Generic interfaces
│   └── utils/          # Abstract classes
├── domain/              # Domain Layer
│   ├── entities/       # Business entities
│   ├── repositories/   # Repository interfaces + DTOs + DI tokens
│   └── use-cases/      # Use cases
├── data/               # Data Layer
│   ├── mappers/        # Data transformation
│   └── repositories/   # HTTP repository implementations
└── presentation/       # Presentation Layer
    ├── components/     # Reusable components
    └── pages/         # Application pages
```

## 🚀 Technologies Used

### Backend
- **NestJS** - Node.js Framework
- **Prisma** - ORM for PostgreSQL
- **PostgreSQL** - Database
- **TypeScript** - Programming language

### Frontend
- **Angular 20** - Frontend framework
- **TailwindCSS** - Utility-first CSS framework
- **RxJS** - Reactive programming
- **TypeScript** - Programming language

## 📋 Prerequisites

- Node.js (version 18 or higher)
- PostgreSQL
- npm or yarn