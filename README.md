# Skanda Monitor

Node.js Express TypeScript application with MongoDB and PostgreSQL database configuration.

## Setup

1. Install dependencies:
```bash
yarn install
```

2. Configure environment variables:
   - Copy `.env.example` to `.env`
   - Update the values according to your setup

3. Start the development server:
```bash
yarn dev
```

4. Start the production server:
```bash
yarn start
```

## Project Structure

```
├── src/
│   ├── config/              # Configuration files
│   │   ├── database.ts      # Database connection setup
│   │   └── app.config.ts    # Application configuration
│   ├── controllers/         # Route controllers
│   ├── middleware/          # Custom middleware
│   ├── models/              # Database models
│   ├── routes/              # API routes
│   ├── types/               # TypeScript type definitions
│   ├── app.ts               # Express app setup
│   └── server.ts            # Server entry point
├── dist/                    # Compiled JavaScript (generated)
├── tsconfig.json            # TypeScript configuration
└── .env                     # Environment variables
```

## Environment Variables

- `NODE_ENV`: Application environment (development/production)
- `PORT`: Server port
- `DATABASE_TYPE`: Database to use (mongodb or postgres)
- `MONGODB_URI`: MongoDB connection string
- `POSTGRES_*`: PostgreSQL connection settings
build`: Compile TypeScript to JavaScript
- `yarn start`: Start production server (requires build first)
- `yarn dev`: Start development server with hot reload
- `yarn watch`: Watch TypeScript files for changes

- `yarn start`: Start production server
- `yarn dev`: Start development server with nodemon

## API Endpoints

- `GET /api/v1/health`: Health check endpoint
- `GET /api/v1/users`: Get all users (example)
