# JobTrack – Job Application Tracker

JobTrack is a MERN stack web application that helps users manage and track their job applications in one place.

## Features

- Add new job applications.
- Edit existing application details.
- Delete applications.
- Search by company name or job role.
- Filter applications by status.
- View dashboard statistics.
- Track application dates.
- Form validation and error handling.
- Store application data in MongoDB.

## Tech Stack

**Frontend**
- React.js
- Vite
- Axios
- CSS

**Backend**
- Node.js
- Express.js
- Mongoose

**Database**
- MongoDB Atlas

## Project Structure

```text
jobtrack-mern/
├── client/
│   └── src/
├── server/
│   ├── models/
│   ├── routes/
│   ├── .env
│   └── server.js
└── README.md
```

## Installation and Setup

### Prerequisites
- Node.js
- npm
- MongoDB Atlas account

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd jobtrack-mern
```

### 2. Start the Backend

```bash
cd server
npm install
```

Create a `.env` file inside the server folder:

```env
PORT=5000
MONGO_URI=YOUR_MONGODB_CONNECTION_STRING
```

Start the backend:

```bash
npm start
```

### 3. Start the Frontend

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Open the local URL displayed in the terminal, usually:

`http://localhost:5173`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/jobs` | Get all applications |
| POST | `/api/jobs` | Add an application |
| PUT | `/api/jobs/:id` | Update an application |
| DELETE | `/api/jobs/:id` | Delete an application |

## Application Statuses

- Applied
- Assessment
- Interview
- Selected
- Rejected

## Future Improvements

- User authentication and login.
- User-specific application records.
- Deployment and hosting.

## Author

Developed as a MERN stack project.