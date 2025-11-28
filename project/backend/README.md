# AgriLink Backend

Express + TypeScript REST API with MongoDB, Socket.io, and Cloudinary integration.

## Quick Start

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file:
```bash
cp .env.example .env
```

3. Configure environment variables (see `.env.example`)

4. Start MongoDB (if not using Docker):
```bash
# Using Docker
docker run -d -p 27017:27017 --name mongodb mongo:7
```

5. Seed the database:
```bash
npm run seed
```

6. Run development server:
```bash
npm run dev
```

## Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Compile TypeScript to JavaScript
- `npm start` - Run production server
- `npm run seed` - Seed database with initial data
- `npm test` - Run tests
- `npm run test:watch` - Run tests in watch mode

## API Documentation

Once the server is running, visit:
- Swagger UI: http://localhost:4000/api-docs

## Environment Variables

See `.env.example` for required variables.

## Database Models

- **User**: Farmers, dealers, and admins
- **Listing**: Crop listings created by farmers
- **Bid**: Bids placed by dealers on listings
- **Message**: Messages between users

## Features

- ✅ MongoDB integration with Mongoose
- ✅ JWT authentication
- ✅ Role-based authorization
- ✅ File upload with Cloudinary
- ✅ Real-time messaging with Socket.io
- ✅ Search and filtering
- ✅ Pagination
- ✅ Image optimization
- ✅ API documentation (Swagger)
- ✅ Input validation with Zod
