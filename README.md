# Auth Starter

A simple authentication project using Node.js and Express.

## Requirements

- Node.js 18+
- npm

## Installation

Install dependencies:

npm install

Copy .env.example to .env.

Set a secure JWT_SECRET in .env.

## Run

Start the server:

npm run dev

Open:

http://localhost:3000

## API Routes

POST /api/auth/register

POST /api/auth/login

GET /api/auth/me

GET /api/health

## Important

This project uses temporary in-memory user storage.

Users disappear when the server restarts.

For production, use a persistent database,
secure cookie-based sessions, email verification,
password reset and additional security controls.