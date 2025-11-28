# AgriLink - Agricultural Marketplace Platform

A full-stack agricultural marketplace platform connecting farmers, dealers, and administrators. Built with Next.js, Express, MongoDB, and Socket.io.

## 🚀 Features

- **User Management**: Role-based authentication (Farmer, Dealer, Admin)
- **Listings**: Create, update, and manage crop listings
- **Bidding System**: Dealers can place bids on farmer listings
- **Real-time Messaging**: Socket.io powered instant messaging
- **Search & Filter**: Advanced search with filters for crop type, location, price range
- **Pagination**: Infinite scroll for better performance
- **Image Upload**: Cloudinary integration for optimized image storage
- **API Documentation**: Swagger/OpenAPI documentation
- **Docker Support**: Containerized deployment
- **CI/CD**: GitHub Actions workflow

## 📋 Prerequisites

- Node.js 18+
- MongoDB 7+
- Cloudinary account (for image uploads)
- Docker & Docker Compose (optional, for containerized deployment)

## 🛠️ Installation

### 1. Clone the repository

```bash
git clone <repository-url>
cd AgriLink
```

### 2. Backend Setup

```bash
cd project/backend
npm install
```

Create a `.env` file:

```bash
cp .env.example .env
```

Edit `.env` with your configuration:

```env
PORT=4000
MONGODB_URI=mongodb://localhost:27017/agrilink
JWT_SECRET=your-secret-key
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret
FRONTEND_URL=http://localhost:3000
```

### 3. Frontend Setup

```bash
cd project
npm install
```

Create a `.env.local` file:

```bash
cp .env.example .env.local
```

Edit `.env.local`:

```env
NEXT_PUBLIC_API_BASE=http://localhost:4000
```

### 4. Database Setup

Make sure MongoDB is running:

```bash
# Using Docker
docker run -d -p 27017:27017 --name mongodb mongo:7

# Or use your local MongoDB installation
```

Seed the database:

```bash
cd project/backend
npm run seed
```

This creates default users:
- `farmer@agrilink.com` / `farmer123`
- `dealer@agrilink.com` / `dealer123`
- `admin@agrilink.com` / `admin123`

## 🚀 Running the Application

### Development Mode

**Terminal 1 - Backend:**
```bash
cd project/backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd project
npm run dev
```

- Backend: http://localhost:4000
- Frontend: http://localhost:3000
- API Docs: http://localhost:4000/api-docs

### Production Mode

**Backend:**
```bash
cd project/backend
npm run build
npm start
```

**Frontend:**
```bash
cd project
npm run build
npm start
```

## 🐳 Docker Deployment

### Using Docker Compose

```bash
# Create .env files first (see above)
docker-compose up -d
```

This will start:
- MongoDB on port 27017
- Backend on port 4000
- Frontend on port 3000

### Individual Docker Builds

**Backend:**
```bash
cd project/backend
docker build -t agrilink-backend .
docker run -p 4000:4000 --env-file .env agrilink-backend
```

**Frontend:**
```bash
cd project
docker build -t agrilink-frontend .
docker run -p 3000:3000 --env-file .env.local agrilink-frontend
```

## 🧪 Testing

### Backend Tests

```bash
cd project/backend
npm test
```

### Frontend Tests

```bash
cd project
npm test
```

## 📚 API Documentation

Once the backend is running, visit:
- Swagger UI: http://localhost:4000/api-docs

## 🔧 Environment Variables

### Backend (.env)

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | 4000 |
| `MONGODB_URI` | MongoDB connection string | mongodb://localhost:27017/agrilink |
| `JWT_SECRET` | JWT signing secret | - |
| `CLOUDINARY_CLOUD_NAME` | Cloudinary cloud name | - |
| `CLOUDINARY_API_KEY` | Cloudinary API key | - |
| `CLOUDINARY_API_SECRET` | Cloudinary API secret | - |
| `FRONTEND_URL` | Frontend URL for CORS | http://localhost:3000 |

### Frontend (.env.local)

| Variable | Description | Default |
|----------|-------------|---------|
| `NEXT_PUBLIC_API_BASE` | Backend API URL | http://localhost:4000 |

## 📁 Project Structure

```
AgriLink/
├── project/
│   ├── app/                    # Next.js app directory
│   ├── components/             # React components
│   │   ├── auth/              # Authentication components
│   │   ├── dashboard/         # Dashboard components
│   │   └── ui/                # UI components (shadcn/ui)
│   ├── contexts/              # React contexts
│   ├── lib/                   # Utilities
│   └── backend/               # Express backend
│       ├── src/
│       │   ├── v1/
│       │   │   ├── models/    # Mongoose models
│       │   │   ├── routes/    # API routes
│       │   │   ├── services/ # Business logic
│       │   │   └── db/        # Database connection
│       │   └── server/        # Express app
│       └── dist/             # Compiled JavaScript
├── docker-compose.yml         # Docker Compose config
└── .github/workflows/         # CI/CD workflows
```

## 🔐 Authentication

The API uses JWT authentication. Include the token in requests:

```bash
Authorization: Bearer <your-token>
```

## 📝 API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/signup` - User registration
- `POST /api/auth/logout` - Logout

### Listings
- `GET /api/listings` - Get all listings (with search, filter, pagination)
- `GET /api/listings/:id` - Get listing by ID
- `POST /api/listings` - Create listing (Farmer only)
- `PATCH /api/listings/:id` - Update listing
- `DELETE /api/listings/:id` - Delete listing
- `POST /api/listings/:id/upload` - Upload images

### Bids
- `GET /api/listings/:id/bids` - Get bids for listing
- `POST /api/listings/:id/bids` - Place bid (Dealer only)
- `PATCH /api/bids/:id` - Update bid status

### Messages
- `GET /api/messages` - Get user messages
- `POST /api/messages` - Send message

### Users
- `GET /api/users/me` - Get current user
- `PATCH /api/users/me` - Update profile

## 🔄 Real-time Features

Socket.io is used for real-time messaging. Connect using:

```javascript
import { getSocket } from '@/lib/socket';
const socket = getSocket(token);
```

Events:
- `message:send` - Send a message
- `message:receive` - Receive a message
- `typing:start` - User started typing
- `typing:stop` - User stopped typing
- `bid:new` - New bid placed

## 🚢 CI/CD

GitHub Actions workflow runs on:
- Push to `main` or `develop`
- Pull requests

Workflow includes:
- Backend tests
- Frontend tests
- Linting
- Docker builds

## 📦 Technologies

### Frontend
- Next.js 15
- React 18
- TypeScript
- Tailwind CSS
- shadcn/ui
- Socket.io Client
- React Hook Form
- Zod

### Backend
- Express.js
- TypeScript
- MongoDB + Mongoose
- Socket.io
- JWT
- Cloudinary
- Swagger/OpenAPI

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Submit a pull request

## 📄 License

[Your License Here]

## 🆘 Support

For issues and questions, please open an issue on GitHub.

