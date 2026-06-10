# Green Belly Cafe

This repository contains a full-stack cafe application with a React client and an Express/MongoDB server.

## Structure

- `client/` - React app for the storefront and admin panel
- `server/` - Express API with user, product, and order routes

## Setup

### Client

```bash
cd client
npm install
npm run dev
```

### Server

```bash
cd server
npm install
npm run dev
```

## Notes

- The client is configured to connect to `http://localhost:5000/api` by default.
- Update `server/.env` with your MongoDB connection string and JWT secret.
