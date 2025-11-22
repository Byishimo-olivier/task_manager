# Task Manager Backend - Quick Setup Guide

## Prerequisites
Ensure PostgreSQL is installed and running on your system.

## Setup Steps

### 1. Create the Database

Open PostgreSQL command line (psql) or use pgAdmin and run:

```sql
CREATE DATABASE task_manager;
```

**Using Command Line:**
```bash
# Windows (PowerShell)
& 'C:\Program Files\PostgreSQL\16\bin\psql.exe' -U postgres -c "CREATE DATABASE task_manager;"

# Or open psql
& 'C:\Program Files\PostgreSQL\16\bin\psql.exe' -U postgres
# Then run: CREATE DATABASE task_manager;
```

### 2. Configure Environment

The `.env` file has been created with default settings:
- Database: `task_manager`
- User: `postgres`
- Password: `postgres` (change this if your password is different)

**Edit `.env` if needed** to match your PostgreSQL credentials.

### 3. Run Migrations

After creating the database, run:
```bash
npm run migrate
```

### 4. Start the Server

```bash
npm run dev
```

Server will start on http://localhost:5000

## Testing the API

Check if server is running:
```bash
curl http://localhost:5000/health
```

Or open in browser: http://localhost:5000/health
