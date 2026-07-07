# Offer Letter Management System (OLMS)

A modern, design-driven web application for creating professional employment **offer letters**. Built with a beautiful Canva-like editor, professional templates, and full backend persistence.

![Offer Letter Preview](https://via.placeholder.com/800x400/2563EB/FFFFFF?text=Offer+Letter+App)

## Features

### Frontend
- **Stunning Landing Page** with hero, features, stats, and template showcase
- **Template Gallery** with advanced search, filters (Category, Style, Page Size), grid/list views
- **Powerful Visual Editor**:
  - Drag & drop canvas interface
  - Real-time text editing and styling
  - Element manipulation (resize, rotate, layer order)
  - Color picker, typography controls, alignment guides
  - Logo/image upload support
- **AI Assistant** (Gemini integration) for content suggestions
- **One-click PDF Export**
- Authentication & User Profile Management
- Responsive design with modern UI (Tailwind + shadcn/ui)

### Backend
- RESTful API for authentication, profiles, and document management
- PostgreSQL persistence with JSONB for flexible document content
- Basic user management with demo credentials

## Tech Stack

- **Frontend**: React 18 + TypeScript + Vite + Tailwind CSS + React Router
- **Backend**: Node.js + Express + PostgreSQL (pg)
- **Styling**: Tailwind CSS with custom design system
- **Database**: PostgreSQL
- **Icons**: Lucide React
- **State**: LocalStorage + Backend sync
- **AI**: Google Gemini (optional)

##Project Structure

```
OLMS/
├── backend/              # Express.js API
│   ├── src/
│   │   ├── routes/       # API endpoints
│   │   ├── middleware/
│   │   └── db.js
│   └── package.json
├── frontend/             # React + Vite app
│   ├── src/
│   │   ├── app/          # Pages & components
│   │   ├── components/
│   │   └── services/
│   └── vite.config.ts
├── database/migrations/  # SQL schema
└── docs/
```

Quick Start

### 1. Prerequisites
- Node.js (v18+)
- PostgreSQL (running locally or in Docker)

### 2. Database Setup

```bash
# Create database
createdb OLMS_db

# Run migrations
psql -d OLMS_db -f database/migrations/001_init.sql
psql -d OLMS_db -f database/migrations/002_users.sql
```

### 3. Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Copy environment file
cp .env.example .env

# Update .env with your PostgreSQL credentials
# DB_PASSWORD=vyshu (default in example)
```

### 4. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

### 5. Run Backend

```bash
cd backend
npm run dev
```

The frontend will automatically proxy `/api` requests to `http://localhost:4000`.

Demo Credentials

**Login:**
- **Email**: `admin@offerletter.com`
- **Password**: `password123`

## 📖 Available Routes

### Frontend
- `/` — Home/Landing
- `/templates` — Template gallery
- `/editor/:templateId` — Visual editor
- `/account` — User profile & recent documents
- `/login` — Authentication
- `/help` — FAQ & support

### Backend API
- `POST /api/login`
- `GET/PUT /api/profile`
- `GET/POST/PUT /api/documents`

 Development

- Frontend dev server: `npm run dev` (usually `http://localhost:5173`)
- Backend: `npm run dev` (port 4000)
- Build frontend for production: `npm run build`

 Notes

- Documents are stored in PostgreSQL with JSONB content.
- LocalStorage is used as fallback for quick prototyping.
- Gemini AI features require setting your API key in the browser's localStorage (`offer_letter_gemini_key`).

 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Open a Pull Request

 License

MIT License

---


**Happy offer letter creating!**
