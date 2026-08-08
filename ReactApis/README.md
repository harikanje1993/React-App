# React + .NET Core CRUD Example

This workspace contains a simple .NET Core backend API and a React frontend built with Vite.

## Backend

- Path: `backend`
- Runs on `http://localhost:5000`
- CRUD endpoints available under `/api/items`

## Frontend

- Path: `frontend`
- Runs on `http://localhost:5173`
- Uses `axios` to call the backend API

## Run locally

1. Start backend:

   ```bash
   cd backend
   dotnet restore
   dotnet run
   ```

2. Start frontend:

   ```bash
   cd frontend
   npm install
   npm run dev
   ```

3. Open the browser at `http://localhost:5173`
