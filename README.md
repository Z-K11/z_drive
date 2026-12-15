# F Drive

F Drive is a server-rendered file management application built with Node.js. Users can create an account, organize uploads into nested folders, and manage their files through a browser-based interface. PostgreSQL stores account, session, folder, and file metadata; uploaded file contents are stored on the server's local filesystem.

## Features

- Register and sign in with validated credentials; passwords are hashed with bcrypt.
- Keep authenticated sessions in PostgreSQL.
- Create, browse, rename, and delete nested folders.
- Upload files, download them, view file details, and delete them.
- View file names, sizes, upload dates, and uploader details.
- Persist application data in a relational database with Prisma migrations and cascading relationships.

## Technology

- **Runtime and server:** Node.js (ES modules), Express 5
- **Views and styling:** EJS, HTML, CSS
- **Database and ORM:** PostgreSQL, Prisma 7, Prisma PostgreSQL driver adapter
- **Authentication and sessions:** Passport Local, `express-session`, Prisma session store, `bcryptjs`
- **Validation and uploads:** `express-validator`, Multer

## Getting started

### Prerequisites

- Node.js 20.12 or later
- PostgreSQL

### Configure and run

1. Install dependencies:

   ```sh
   npm install
   ```

2. Create a PostgreSQL database, then create a `.env` file in the project root:

   ```env
   DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/DATABASE?schema=public"
   SECRET="replace-with-a-long-random-session-secret"
   PORT=8080
   ```

   `PORT` is optional; the application defaults to `8080`. Keep `.env` private; it is excluded from version control.

3. Generate the Prisma client and apply the database migrations:

   ```sh
   npx prisma generate
   npx prisma migrate deploy
   ```

4. Start the server:

   ```sh
   node src/app.js
   ```

5. Open [http://localhost:8080](http://localhost:8080) (or the port configured in `PORT`).

## Project structure

```text
prisma/
  migrations/       Database migration history
  schema.prisma     Users, sessions, folders, and files
src/
  config/           Prisma, Passport, validation, and password hashing
  controllers/      Authentication, home, and file-management request handlers
  routers/          Express route definitions
  scripts/          Prisma data-access functions
  views/            EJS pages and shared navigation
  public/           Application stylesheets
uploads/            Local file contents (created/used at runtime)
```

## Skills demonstrated

Building this project demonstrates practical experience with:

- Designing a full-stack web application and structuring it into routes, controllers, data-access modules, and views.
- Implementing authentication, password hashing, and persistent server-side sessions.
- Modeling relational data, including self-referencing folder hierarchies, ownership, uniqueness constraints, and cascading deletes.
- Managing database schema changes with Prisma migrations and connecting Prisma to PostgreSQL.
- Handling multipart form uploads and coordinating file-system operations with database records.
- Validating and processing user input, rendering server-side pages, and providing form feedback.
- Working with JavaScript ES modules, environment-based configuration, and maintainable application organization.

## Storage note

This project stores file contents on the application's local disk in `uploads/`, while PostgreSQL stores file metadata. For deployment, configure persistent storage for that directory; the application does not currently use a cloud object-storage provider.
