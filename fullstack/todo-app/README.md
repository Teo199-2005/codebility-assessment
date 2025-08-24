# Modern Todo App

A beautiful, modern todo application built with Next.js 14, TypeScript, Prisma, and Tailwind CSS.

## Features

- 🔐 **Secure Authentication** - User registration and login with NextAuth.js
- ✅ **Todo Management** - Create, read, update, and delete todos
- 🎨 **Modern UI** - Beautiful, responsive design with Tailwind CSS
- 📱 **Mobile Friendly** - Fully responsive across all devices
- 🔒 **Protected Routes** - Secure API endpoints and pages
- 💾 **Data Persistence** - SQLite database with Prisma ORM
- ⚡ **Fast Performance** - Built with Next.js 14 App Router

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Database**: SQLite with Prisma ORM
- **Authentication**: NextAuth.js
- **Styling**: Tailwind CSS + shadcn/ui components
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Set up the database**:
   ```bash
   npm run db:generate
   npm run db:push
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

4. **Open your browser** and navigate to [http://localhost:3000](http://localhost:3000)

## Usage

1. **Sign Up**: Create a new account on the registration page
2. **Sign In**: Log in with your credentials
3. **Create Todos**: Add new tasks using the input form
4. **Manage Todos**: Mark tasks as complete or delete them
5. **View Stats**: See your progress with the dashboard statistics

## Project Structure

```
todo-app/
├── app/                    # Next.js App Router pages
│   ├── api/               # API routes
│   ├── auth/              # Authentication pages
│   ├── dashboard/         # Main todo dashboard
│   └── globals.css        # Global styles
├── components/            # Reusable UI components
│   └── ui/               # shadcn/ui components
├── lib/                  # Utility functions
├── prisma/               # Database schema
└── types/                # TypeScript definitions
```

## API Endpoints

- `POST /api/auth/register` - User registration
- `GET /api/todos` - Fetch user's todos
- `POST /api/todos` - Create new todo
- `PATCH /api/todos/[id]` - Update todo
- `DELETE /api/todos/[id]` - Delete todo

## Environment Variables

Create a `.env.local` file with:

```env
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-secret-key-here
DATABASE_URL="file:./dev.db"
```

## Deployment

The app can be deployed to Vercel, Netlify, or any platform that supports Next.js.

For Vercel deployment:
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy!

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is open source and available under the MIT License.