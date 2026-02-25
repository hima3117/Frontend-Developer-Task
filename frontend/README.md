# Task Dashboard App

## Features
- JWT Authentication
- Protected Dashboard
- User Profile Navbar
- Task CRUD (Add, Edit, Delete)
- Search and Filter
- Responsive UI

## Tech Stack
Frontend: React.js, Axios  
Backend: Node.js, Express, MongoDB  

## Run Locally

### Backend
cd backend
npm install
npm run dev

### Frontend
cd frontend
npm install
npm run dev

## Production Scaling Strategy
- Deploy frontend on Vercel
- Deploy backend on AWS/Render
- Use environment variables for secrets
- Add rate limiting & validation
- Use Redis caching (optional)
- Docker + CI/CD pipeline
- Logging/monitoring (Winston + Cloud)