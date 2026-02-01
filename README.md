# PrimeProp Real Estate Management System

A web application for viewing and managing real estate listings.

## Features
* **Authentication:** Users can create accounts and log in securely.
* **Role Management:** System differentiates between regular users and administrators.
* **Property Catalog:** Displays a list of available properties with prices and locations.
* **Security:** Implements password hashing (BCrypt) and secure access via JSON Web Tokens (JWT).

## Tech Stack
* **Backend:** Node.js with Express framework.
* **Database:** MongoDB Atlas.
* **Frontend:** HTML5, CSS3, and Vanilla JavaScript.

## Installation and Setup
1. Run `npm install` to install required dependencies.
2. Create a `.env` file and insert your MongoDB connection string.
3. Start the server using the command: `node server.js`.
4. Access the application at: `http://localhost:5000`.

## Project Structure
* `models/` - Database schemas for Users and Properties.
* `controllers/` - Server-side logic and request handlers.
* `routes/` - API endpoint definitions.
* `public/` - Client-side files including HTML, CSS, and JS.
