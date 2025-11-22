# Task Manager - Full Stack Mobile Application

A complete task management mobile application with React Native frontend and Node.js/Express backend, using PostgreSQL database for data persistence.

## Features

### Frontend (Mobile App)
- ✅ **Add Tasks** - Create new tasks with a simple input form
- ✏️ **Edit Tasks** - Modify existing task titles
- 🗑️ **Delete Tasks** - Remove tasks with confirmation dialog
- ⏱️ **Time Tracking** - Enter time spent when marking tasks as complete
- � **User Authentication** - Secure login and registration
- 📱 **Mobile-First Design** - Clean, responsive UI optimized for mobile devices
- ✔️ **Input Validation** - Proper error handling for invalid inputs
- 🔄 **Real-time Sync** - Tasks sync with backend database

### Backend (API)
- 🔒 **JWT Authentication** - Secure token-based authentication
- 🗄️ **PostgreSQL Database** - Reliable data persistence
- 🔑 **Password Hashing** - Bcrypt encryption for user passwords
- ✅ **Input Validation** - Server-side validation for all endpoints
- 🛡️ **Authorization** - User-specific task access control
- 📡 **RESTful API** - Clean, well-structured API endpoints

## Technology Stack

### Frontend
- **React Native** - Mobile app framework
- **Expo** - Development platform for universal React applications
- **AsyncStorage** - Token and user data persistence
- **JavaScript** - Programming language

### Backend
- **Node.js** - JavaScript runtime
- **Express** - Web application framework
- **PostgreSQL** - Relational database
- **JWT** - Authentication tokens
- **Bcrypt** - Password hashing
- **express-validator** - Request validation

## Setup and Installation

### Prerequisites

- **Node.js** (v14 or higher)
- **PostgreSQL** (v12 or higher)
- **npm** or yarn package manager
- **Expo Go** app on your mobile device (for testing)

### Backend Setup

1. **Install PostgreSQL**
   - Download and install from [postgresql.org](https://www.postgresql.org/download/)
   - Create a new database named `task_manager`
   
   ```sql
   CREATE DATABASE task_manager;
   ```

2. **Navigate to backend directory**
   ```bash
   cd backend
   ```

3. **Install backend dependencies**
   ```bash
   npm install
   ```

4. **Configure environment variables**
   - Copy `.env.example` to `.env`
   ```bash
   cp .env.example .env
   ```
   
   - Edit `.env` file with your database credentials:
   ```env
   DB_HOST=localhost
   DB_PORT=5432
   DB_NAME=task_manager
   DB_USER=postgres
   DB_PASSWORD=your_password
   JWT_SECRET=your_secure_random_string
   ```

5. **Run database migrations**
   ```bash
   npm run migrate
   ```

6. **Start the backend server**
   ```bash
   npm run dev
   ```
   
   Backend will run on `http://localhost:5000`

### Frontend Setup

1. **Navigate to project root** (if you're in backend folder)
   ```bash
   cd ..
   ```

2. **Install frontend dependencies**
   ```bash
   npm install
   ```

3. **Update API URL** (if not running locally)
   - Open `services/api.js`
   - Change `API_URL` to your backend server address

4. **Start the Expo development server**
   ```bash
   npm start
   ```

5. **Run on your device**
   - Scan the QR code with Expo Go app (Android)
   - Scan the QR code with Camera app (iOS)
   
   Or run on emulator:
   ```bash
   npm run android  # For Android
   npm run ios      # For iOS (Mac only)
   ```

## How to Use

### User Registration & Login
1. **First Time Users:**
   - Tap "Register" on the auth screen
   - Enter username, email, and password (min 6 characters)
   - Tap "Register" button
   
2. **Existing Users:**
   - Enter your email and password
   - Tap "Login" button

3. **Logout:**
   - Tap the "Logout" button in the header
   - Confirm to logout

### Managing Tasks

#### Adding a Task
1. Type your task title in the input field at the top
2. Press the "Add" button or hit Enter/Return
3. The task will appear in the list below and be saved to the database

#### Editing a Task
1. Tap the "Edit" button on any task
2. The task title will appear in the input field
3. Modify the text as needed
4. Tap "Update" to save changes or "Cancel" to discard

#### Completing a Task
1. Tap the checkbox next to a task
2. A modal will appear asking for time spent
3. Enter the number of hours (e.g., 2.5 for 2 hours 30 minutes)
4. Tap "Submit" to mark as complete
5. The task will show as completed with a strikethrough

#### Deleting a Task
1. Tap the "Delete" button on any task
2. Confirm the deletion in the alert dialog
3. The task will be permanently removed from the database

## API Endpoints

### Authentication
- **POST** `/api/auth/register` - Register a new user
  ```json
  {
    "username": "string",
    "email": "string",
    "password": "string"
  }
  ```

- **POST** `/api/auth/login` - Login user
  ```json
  {
    "email": "string",
    "password": "string"
  }
  ```

### Tasks (Protected Routes - Requires JWT Token)
- **GET** `/api/tasks` - Get all tasks for authenticated user
- **POST** `/api/tasks` - Create a new task
  ```json
  {
    "title": "string"
  }
  ```

- **PUT** `/api/tasks/:id` - Update a task
  ```json
  {
    "title": "string",
    "completed": boolean,
    "timeSpent": number
  }
  ```

- **DELETE** `/api/tasks/:id` - Delete a task

## Design Decisions

### Architecture

#### Backend
- **RESTful API Design**: Clean, predictable URL patterns following REST conventions
- **JWT Authentication**: Stateless authentication for scalability
- **Middleware Pattern**: Reusable auth middleware for protected routes
- **Database Migrations**: Separate script for database schema setup
- **Environment Variables**: Secure configuration management with dotenv

#### Frontend
- **Component-Based Structure**: Reusable components (Header, TaskForm, TaskList, TaskItem, AuthScreen)
- **Service Layer**: API calls abstracted into a dedicated service class
- **Single Source of Truth**: All task data managed in main App component
- **Controlled Components**: Form inputs controlled by React state
- **Token Persistence**: JWT tokens stored in AsyncStorage for session management

### Data Persistence
- **PostgreSQL Database**: Chosen for reliability, ACID compliance, and data integrity
- **User-Task Relationship**: Foreign key constraints ensure data consistency
- **Indexes**: Database indexes on user_id for faster query performance
- **Timestamps**: Automatic created_at and updated_at tracking

### Security
- **Password Hashing**: Bcrypt with salt for secure password storage
- **JWT Tokens**: Short-lived tokens (7 days) for authentication
- **Authorization**: Users can only access their own tasks
- **Input Validation**: Both client-side and server-side validation
- **SQL Injection Prevention**: Parameterized queries using pg library

### User Experience
- **Session Persistence**: Users stay logged in until they explicitly logout
- **Immediate Feedback**: Actions provide instant visual feedback
- **Confirmation Dialogs**: Delete and logout operations require confirmation
- **Loading States**: Activity indicators during API calls
- **Error Handling**: User-friendly error messages for all failure scenarios
- **Empty State**: Clear messaging when no tasks exist

### Validation & Error Handling
- **Frontend Validation**: Immediate feedback on invalid inputs
- **Backend Validation**: express-validator ensures data integrity
- **Required Fields**: Username (3+ chars), valid email, password (6+ chars)
- **Time Validation**: Must be positive number, reasonable value
- **Database Constraints**: UNIQUE constraints on email and username
- **Error Messages**: Clear, actionable error messages

### Styling Approach
- **Modern Design**: Clean, minimalist interface with card-based layout
- **Color Scheme**: Purple gradient background (#667eea to #764ba2)
- **Accessibility**: Large touch targets (minimum 44x44 points)
- **Visual Hierarchy**: Clear separation between sections
- **Consistent Spacing**: Uniform padding and margins throughout

## Assumptions Made

1. **User Accounts**: Multi-user support with individual accounts
2. **Cloud Storage**: Tasks stored in PostgreSQL database, accessible from any device
3. **Hours Only**: Time tracking in hours (decimal format: 1.5 = 1h 30m)
4. **Task Ordering**: New tasks appear at the top of the list
5. **Completed Tasks**: Cannot be edited once completed (can be uncompleted or deleted)
6. **No Categories**: Single flat list without folders, tags, or categories
7. **Single Database**: All users share one PostgreSQL database
8. **Local Network**: Backend runs on localhost (can be deployed to cloud)

## Testing Process

### Backend Testing

1. **Authentication**
   - ✅ User registration with valid credentials
   - ✅ Duplicate username/email rejection
   - ✅ Password validation (minimum 6 characters)
   - ✅ Email format validation
   - ✅ Login with correct credentials
   - ✅ Login failure with incorrect credentials
   - ✅ JWT token generation and verification

2. **Task Operations**
   - ✅ Create tasks with authentication
   - ✅ Fetch user-specific tasks only
   - ✅ Update task title and completion status
   - ✅ Time tracking on task completion
   - ✅ Delete tasks with confirmation
   - ✅ Authorization (users can only access own tasks)

3. **Database**
   - ✅ User table creation and constraints
   - ✅ Task table with foreign key relationships
   - ✅ Cascade delete (deleting user removes their tasks)
   - ✅ Timestamp tracking (created_at, updated_at)
   - ✅ Index performance on user_id

### Frontend Testing

1. **Authentication Flow**
   - ✅ Registration form validation
   - ✅ Login form validation
   - ✅ Token persistence across app restarts
   - ✅ Automatic login with stored token
   - ✅ Logout functionality

2. **Task Management**
   - ✅ Create tasks via API
   - ✅ Edit tasks and sync with backend
   - ✅ Complete tasks with time tracking
   - ✅ Delete tasks with API call
   - ✅ Real-time UI updates

3. **Error Handling**
   - ✅ Network error handling
   - ✅ Invalid input validation
   - ✅ API error messages display
   - ✅ Token expiration handling
   - ✅ Server unavailable scenarios

4. **UI/UX Testing**
   - ✅ Responsive design on different screen sizes
   - ✅ Loading states during API calls
   - ✅ Touch targets and accessibility
   - ✅ Smooth animations and transitions
   - ✅ Empty states and error messages

### Known Limitations

1. **No Search/Filter**: Large task lists cannot be searched
2. **No Sorting Options**: Tasks ordered by creation date only
3. **No Due Dates**: No deadline or priority features
4. **No Undo**: Deleted tasks cannot be recovered
5. **No Real-time Sync**: No WebSocket for live updates across devices
6. **No File Attachments**: Cannot attach files to tasks
7. **Basic Auth**: No social login or 2FA

## Future Enhancements

If extended, the app could include:
- **Task Categories/Tags**: Organize tasks with categories and tags
- **Due Dates & Reminders**: Push notifications for task deadlines
- **Search & Filter**: Find tasks quickly in large lists
- **Drag-and-Drop**: Reorder tasks by priority
- **Real-time Sync**: WebSocket for live updates across devices
- **Shared Tasks**: Collaborate with other users
- **Statistics Dashboard**: Productivity insights and analytics
- **Dark Mode**: Theme customization
- **File Attachments**: Add images and documents to tasks
- **Recurring Tasks**: Automatic task creation on schedule
- **Social Login**: OAuth with Google, Facebook, GitHub
- **Two-Factor Auth**: Enhanced security
- **Export/Import**: Backup data as JSON/CSV

## Project Structure

```
sifa/
├── backend/                    # Backend API
│   ├── config/
│   │   └── database.js         # PostgreSQL connection
│   ├── middleware/
│   │   └── auth.js             # JWT authentication middleware
│   ├── routes/
│   │   ├── auth.js             # Authentication endpoints
│   │   └── tasks.js            # Task CRUD endpoints
│   ├── scripts/
│   │   └── migrate.js          # Database migration script
│   ├── server.js               # Express server setup
│   ├── package.json            # Backend dependencies
│   ├── .env.example            # Environment variables template
│   └── .gitignore              # Git ignore for backend
│
├── components/                 # React Native components
│   ├── Header.js               # Header with user info and logout
│   ├── TaskForm.js             # Input form for adding/editing tasks
│   ├── TaskList.js             # List container component
│   ├── TaskItem.js             # Individual task item with actions
│   └── AuthScreen.js           # Login/Registration screen
│
├── services/                   # API and storage services
│   ├── api.js                  # API service for backend calls
│   └── authStorage.js          # AsyncStorage wrapper for tokens
│
├── App.js                      # Main app with auth and state management
├── index.js                    # App entry point
├── app.json                    # Expo configuration
├── app.config.js               # Expo config (JavaScript)
├── babel.config.js             # Babel configuration
├── package.json                # Frontend dependencies
├── .gitignore                  # Git ignore
└── README.md                   # This file
```

## Troubleshooting

### Backend Issues

**Database connection fails**
- Verify PostgreSQL is running: `pg_isready`
- Check database credentials in `.env`
- Ensure database exists: `psql -l`
- Test connection: `psql -U postgres -d task_manager`

**Migration fails**
- Check PostgreSQL user permissions
- Verify database name matches `.env`
- Drop and recreate database if needed

**Server won't start**
- Check if port 5000 is already in use
- Verify all dependencies installed: `npm install`
- Check `.env` file exists and is configured

### Frontend Issues

**App won't start**
- Ensure Node.js is installed: `node --version`
- Delete `node_modules` and reinstall: `npm install`
- Clear Expo cache: `expo start -c`

**Cannot connect to backend**
- Ensure backend server is running
- Check API_URL in `services/api.js`
- For physical device testing, use computer's IP address instead of localhost
- Verify phone and computer are on same network

**Authentication fails**
- Clear AsyncStorage data
- Check backend logs for error messages
- Verify JWT_SECRET is set in backend `.env`

**Can't scan QR code**
- Ensure phone and computer on same network
- Try tunnel mode: `expo start --tunnel`
- Install Expo Go app from app store

### Database Issues

**Reset database**
```sql
DROP DATABASE task_manager;
CREATE DATABASE task_manager;
```
Then run migrations again: `npm run migrate`

## License

This project is created for assessment purposes.

## Contact

For questions or issues, please contact the repository owner.
