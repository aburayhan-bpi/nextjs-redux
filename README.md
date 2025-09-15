# NextJS Redux Starter Pack

A professional, production-ready Next.js starter template with authentication, state management, and modern development tools.

## 🚀 Features

- **Next.js 14** - App Router with Server Components
- **TypeScript** - Full type safety
- **Redux Toolkit** - State management with RTK Query (best practices)
- **Authentication** - Complete auth system with role-based access
- **Form Validation** - React Hook Form + Zod validation
- **UI Components** - Clean, simple components with Tailwind CSS
- **Toast Notifications** - Sonner for user feedback
- **Responsive Design** - Mobile-first approach
- **Clean Code** - Simple, readable, and maintainable
- **Professional Structure** - Well-organized folder structure

## 🏗️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: Redux Toolkit + RTK Query (with best practices)
- **Form Handling**: React Hook Form
- **Validation**: Zod
- **Icons**: Lucide React
- **Notifications**: Sonner
- **Code Quality**: ESLint + Prettier

## 📁 Project Structure

```
src/
├── app/                    # Next.js app directory
│   ├── (dashboard)/       # Dashboard routes
│   ├── (public)/         # Public routes
│   └── auth/             # Authentication pages
├── components/            # React components
│   ├── forms/            # Form components
│   ├── layout/           # Layout components
│   ├── providers/        # Context providers
│   └── ui/               # Reusable UI components
├── constants/            # Application constants
├── hooks/                # Custom React hooks
├── lib/                  # Utility libraries
│   ├── api/              # RTK Query APIs
│   ├── store/            # Redux store
│   ├── utils/            # Utility functions
│   └── validations/      # Zod schemas
└── types/                # TypeScript definitions
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm
- Git

### Installation

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Set up environment variables**
   Create a `.env.local` file:
   ```env
   NEXT_PUBLIC_API_URL=http://localhost:3000/api
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🔐 Authentication System

The starter includes a complete authentication system:

- **Login/Signup** pages with form validation
- **JWT token management** with automatic refresh
- **Role-based access control** (User, Admin, Super Admin)
- **Route protection** middleware
- **Persistent auth state** with localStorage

### User Roles

- **User**: Basic dashboard access
- **Admin**: User management + analytics
- **Super Admin**: Full system access

## 🎨 UI Components

Pre-built, customizable components:

- **Button** - Multiple variants and sizes
- **Input** - Form inputs with error states
- **Card** - Content containers
- **Form Components** - Integrated with React Hook Form

## 📋 Form Validation

Robust form handling with:

- **React Hook Form** - Performance and user experience
- **Zod schemas** - Type-safe validation
- **Error handling** - User-friendly error messages
- **Auto-validation** - Real-time feedback

## 🛠️ Development

### Available Scripts

```bash
# Development
npm run dev          # Start dev server
npm run build        # Build for production
npm run start        # Start production server

# Code Quality
npm run lint         # Run ESLint
npm run type-check   # TypeScript check
```

## 📦 Deployment

### Vercel (Recommended)

1. Connect your repository to Vercel
2. Configure environment variables
3. Deploy automatically on push

### Other Platforms

Build the application:
```bash
npm run build
```

## 🚀 What's Next?

Customize this starter for your specific needs:

- **Database integration** (Prisma, MongoDB)
- **Email service** (Resend, SendGrid)
- **File upload** (AWS S3, Cloudinary)
- **Testing setup** (Jest, Cypress)
- **CI/CD pipeline** (GitHub Actions)

---

Built with ❤️ using Next.js and modern web technologies.
