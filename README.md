
# Connecting SQL

A CRUD-based web application built using Node.js, Express.js, EJS, and MySQL. This project demonstrates backend development, database connectivity, and basic CRUD operations.

## Features

- Create new users
- View all registered users
- Update user information
- Delete users with password verification
- Basic form validation
- MySQL database integration
- Dynamic rendering using EJS
- Environment variable management using dotenv

## Tech Stack

- Node.js
- Express.js
- MySQL
- EJS
- mysql2
- dotenv
- method-override

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/Connecting-sql.git
```

### 2. Navigate to the project directory

```bash
cd Connecting-sql
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the root directory and add your MySQL credentials:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=mineProject
```

### 5. Create the database

Open MySQL and execute:

```sql
CREATE DATABASE mineProject;
```

Create the required tables according to the application schema.

### 6. Run the application

```bash
node index.js
```

Open your browser and visit:

http://localhost:8080

Replace the port with the one configured in your application.

## Security

- Database credentials are stored in environment variables.
- The `.env` file is excluded from Git using `.gitignore`.
- Parameterized SQL queries help prevent SQL injection.

## Learning Outcomes

- Connecting Node.js with MySQL.
- Building routes using Express.js.
- Performing CRUD operations.
- Handling asynchronous database queries.
- Rendering dynamic pages using EJS.
- Managing environment variables using dotenv.
- Implementing form validation and error handling.

## Author

Rishav Raj

IT Student | Aspiring Software Developer

---

