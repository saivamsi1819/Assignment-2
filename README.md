# Flyrank CRUD API Assignment

This is a simple CRUD API built with Node.js, Express.js, PostgreSQL, and the `pg` npm package. The API stores tasks in a PostgreSQL database and supports creating, reading, updating, and deleting tasks.

## PostgreSQL Setup

Install PostgreSQL first:

- Windows: download PostgreSQL from `https://www.postgresql.org/download/windows/` and install it.
- macOS: install with Homebrew using `brew install postgresql`.
- Linux: install it using your package manager, for example `sudo apt install postgresql postgresql-contrib`.

During installation, remember the PostgreSQL username and password. The common default username is `postgres`.

## Create the Database and Table

This project includes a `postgres.sql` file. It creates a database named `flyrank`, creates the `tasks` table, inserts starter tasks, and shows the inserted rows.

Run this file from the project folder:

```bash
psql -U postgres -f postgres.sql
```

If your PostgreSQL username is different, replace `postgres` with your username.

## Environment Variables

Database passwords and sensitive information should not be published on GitHub. This project reads database settings from environment variables instead of writing them directly in `db.js`.

Create a `.env` file in the project root:

```env
DB_USER=postgres
DB_HOST=localhost
DB_NAME=flyrank
DB_PASSWORD=your_postgres_password
DB_PORT=5432
```

Use your own PostgreSQL username and password here. For example, if your PostgreSQL username is `postgres`, keep `DB_USER=postgres`. Replace `your_postgres_password` with the password you created while installing PostgreSQL.

The `.env` file is ignored by Git, so your real password will not be pushed to GitHub.

## Install and Run

Install dependencies:

```bash
npm install
```

Start the API:

```bash
npm start
```

The API runs on:

```text
http://localhost:3000
```

Swagger documentation is available at:

```text
http://localhost:3000/docs
```

## About the `pg` Package

The `pg` npm package is the PostgreSQL client used by this API. It allows Node.js code to connect to PostgreSQL and run SQL queries.

In this project, `db.js` creates a PostgreSQL connection pool using `Pool` from `pg`. Other files can import this pool and use `pool.query(...)` to run SQL commands such as `SELECT`, `INSERT`, `UPDATE`, and `DELETE`.

Parameterized queries like `WHERE id = $1` are used to safely pass values into SQL queries.

## How the API Works

The API manages tasks. Each task has:

- `id`: unique task id created by PostgreSQL
- `title`: task name
- `done`: boolean value showing whether the task is completed

Available endpoints:

- `GET /` creates the table if needed and returns API information.
- `GET /health` checks if the API is running.
- `GET /tasks` returns all tasks.
- `GET /tasks/:id` returns one task by id.
- `POST /tasks` creates a new task.
- `PUT /tasks/:id` updates an existing task.
- `DELETE /tasks/:id` deletes a task.

## Stage 4

Explored some PostgreSQL commands.

```sql
SELECT * FROM tasks;
```

This gives all records from the `tasks` table.

```sql
SELECT * FROM tasks WHERE id = 1;
```

This gives the task record where the `id` is `1`.

```sql
SELECT COUNT(*) FROM tasks;
```

This gives the total number of records present in the `tasks` table.

## Why PostgreSQL Instead of SQLite?

I chose PostgreSQL over SQLite because PostgreSQL is a full-featured relational database designed for production-level applications. While SQLite is excellent for small projects and local development, PostgreSQL provides better scalability, concurrency handling, and advanced database features.

PostgreSQL allows multiple users and processes to interact with the database efficiently, supports stronger data integrity through advanced constraints, and provides powerful features such as indexing, transactions, complex queries, and better performance with larger datasets.

Using PostgreSQL also makes this project closer to a real-world backend environment, where applications typically rely on a dedicated database server rather than an embedded database.