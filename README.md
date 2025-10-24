# Task Management System - CMS PVT. LTD

A full-stack task management application built with Laravel (backend) and Vue.js 3 (frontend). This system features a JIRA-like Kanban board with drag-and-drop functionality for managing tasks across different statuses.

## Features

- **Authentication**: User registration and login with JWT tokens (Laravel Sanctum)
- **Task Management**: Create, read, update, and delete tasks
- **Kanban Board**: Drag-and-drop interface with 4 columns (TODO, In Progress, Code Review, Completed)
- **Task Properties**:
  - Title and description
  - Priority levels (Low, Medium, High)
  - Due dates
  - Task assignment
  - Status tracking
- **Real-time Updates**: Instant UI updates when tasks are moved
- **Alert System**: Beautiful toast notifications for user feedback
- **Clean Architecture**: Backend follows clean architecture principles with separation of concerns

## Tech Stack

### Backend
- **Framework**: Laravel 12
- **Authentication**: Laravel Sanctum
- **Database**: SQLite (easily switchable to MySQL/PostgreSQL)
- **Architecture**: Clean Architecture
  - Domain Layer (Entities, Repository Interfaces)
  - Application Layer (Services, DTOs)
  - Infrastructure Layer (Repository Implementations)
  - Presentation Layer (Controllers, Requests, Resources)

### Frontend
- **Framework**: Vue.js 3 with Composition API
- **Build Tool**: Vite
- **Language**: TypeScript
- **State Management**: Pinia
- **Routing**: Vue Router 4
- **Styling**: Tailwind CSS
- **Drag & Drop**: vue-draggable-plus
- **HTTP Client**: Axios

## Project Structure

```
CMS_for_task_management/
├── backend/                    # Laravel Backend
│   ├── app/
│   │   ├── Domain/            # Domain layer
│   │   │   └── Repositories/  # Repository interfaces
│   │   ├── Application/       # Application layer
│   │   │   └── Services/      # Business logic services
│   │   ├── Infrastructure/    # Infrastructure layer
│   │   │   └── Repositories/  # Repository implementations
│   │   ├── Presentation/      # Presentation layer
│   │   │   ├── Controllers/   # API controllers
│   │   │   ├── Requests/      # Form validation
│   │   │   └── Resources/     # API resources
│   │   └── Models/            # Eloquent models
│   ├── database/
│   │   └── migrations/        # Database migrations
│   └── routes/
│       └── api.php            # API routes
│
└── frontend/                   # Vue.js Frontend
    ├── src/
    │   ├── api/               # API client and services
    │   ├── components/        # Reusable Vue components
    │   ├── views/             # Page components
    │   ├── stores/            # Pinia stores
    │   ├── types/             # TypeScript interfaces
    │   └── router/            # Vue Router configuration
    └── public/
```

## Installation

### Prerequisites
- PHP 8.2 or higher
- Composer
- Node.js 18 or higher
- npm or yarn

> **📝 Note**: This application uses environment variables for configuration. See [ENVIRONMENT_SETUP.md](ENVIRONMENT_SETUP.md) for detailed configuration options.

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install PHP dependencies:
```bash
composer install
```

3. Create a copy of the environment file:
```bash
cp .env.example .env
```

4. Generate application key:
```bash
php artisan key:generate
```

5. Configure your database in `.env` (SQLite is pre-configured):
```env
DB_CONNECTION=sqlite
DB_DATABASE=/absolute/path/to/database/database.sqlite
```

6. Run migrations:
```bash
php artisan migrate
```

7. Start the Laravel development server:
```bash
php artisan serve
```

The backend API will be available at `http://localhost:8000` (or `http://localhost:8001` if port 8000 is in use)

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install npm dependencies:
```bash
npm install
```

3. Update the API URL in `src/api/axios.ts` if your backend is running on a different port:
```typescript
baseURL: 'http://localhost:8001/api', // Change to your backend URL
```

4. Start the development server:
```bash
npm run dev
```

The frontend will be available at `http://localhost:5173` (or another port if 5173 is in use)

## Environment Configuration

Both the backend and frontend use environment variables for configuration. This makes it easy to switch between different environments (development, staging, production) without changing code.

### Quick Configuration

**Backend** (`backend/.env`):
```env
APP_URL=http://localhost:8001          # Backend URL
APP_PORT=8001                          # Backend port
CORS_ALLOWED_ORIGINS="http://localhost:5173,http://localhost:5174"
```

**Frontend** (`frontend/.env`):
```env
VITE_API_BASE_URL=http://localhost:8001/api   # Backend API URL
```

### Changing Ports

To use a different backend port:
1. Update `APP_PORT` in `backend/.env`
2. Run: `php artisan serve --port=YOUR_PORT`
3. Update `VITE_API_BASE_URL` in `frontend/.env`
4. Restart both servers

For complete environment configuration documentation, see **[ENVIRONMENT_SETUP.md](ENVIRONMENT_SETUP.md)**

## API Endpoints

### Authentication
- `POST /api/register` - Register a new user
- `POST /api/login` - Login user
- `POST /api/logout` - Logout user (requires auth)
- `GET /api/me` - Get authenticated user (requires auth)

### Tasks (All require authentication)
- `GET /api/tasks` - Get all tasks
- `POST /api/tasks` - Create a new task
- `GET /api/tasks/{id}` - Get a specific task
- `PUT /api/tasks/{id}` - Update a task
- `DELETE /api/tasks/{id}` - Delete a task
- `PATCH /api/tasks/{id}/status` - Update task status and order
- `GET /api/tasks/status/{status}` - Get tasks by status
- `GET /api/tasks/my-tasks` - Get tasks assigned to current user

## Usage

### First Time Setup

1. Start both backend and frontend servers as described above
2. Navigate to `http://localhost:5173`
3. Click on "create a new account" to register
4. Fill in your name, email, and password
5. You'll be automatically logged in and redirected to the dashboard

### Managing Tasks

1. **Create a Task**: Click the "+" button in any column
2. **Edit a Task**: Click the edit icon on any task card
3. **Delete a Task**: Click the delete icon on any task card
4. **Move a Task**: Drag and drop tasks between columns to change their status
5. **Logout**: Click the "Logout" button in the top right corner

### Task Properties

- **Title**: Required, short description of the task
- **Description**: Optional, detailed description
- **Status**: TODO, In Progress, Code Review, or Completed
- **Priority**: Low (green), Medium (yellow), or High (red)
- **Due Date**: Optional deadline for the task
- **Assigned To**: User responsible for the task

## Clean Architecture Explanation

### Backend Architecture

The backend follows clean architecture principles with clear separation of concerns:

1. **Domain Layer**: Contains business entities and repository interfaces
   - Pure business logic, no framework dependencies
   - Defines contracts (interfaces) for data access

2. **Application Layer**: Contains use cases and business rules
   - Orchestrates the flow of data
   - Independent of external frameworks

3. **Infrastructure Layer**: Implements repository interfaces
   - Handles data persistence using Eloquent
   - Can be easily swapped with different implementations

4. **Presentation Layer**: Handles HTTP requests/responses
   - Controllers process requests
   - Form requests validate input
   - Resources format responses

This architecture makes the codebase:
- Easy to test
- Easy to maintain
- Flexible for future changes
- Independent of frameworks and tools

## Development

### Running Tests

Backend:
```bash
cd backend
php artisan test
```

Frontend:
```bash
cd frontend
npm run test
```

### Building for Production

Frontend:
```bash
cd frontend
npm run build
```

### Code Quality

Backend (Laravel Pint):
```bash
cd backend
./vendor/bin/pint
```

## Troubleshooting

### Backend Issues

1. **Migration errors**: Make sure the database file exists and has proper permissions
2. **CORS errors**: Check that `config/cors.php` allows your frontend URL
3. **Authentication errors**: Verify that Sanctum is properly configured

### Frontend Issues

1. **Build errors**: Delete `node_modules` and run `npm install` again
2. **API connection errors**: Ensure the backend is running on `http://localhost:8000`
3. **Path alias errors**: Make sure `tsconfig.app.json` and `vite.config.ts` are properly configured

## License

This project is developed for CMS PVT. LTD for task management purposes.

## Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## Support

For support, please contact the development team at CMS PVT. LTD.
