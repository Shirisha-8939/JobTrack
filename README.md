# JobTrack – Job Application Tracker

JobTrack is a MERN stack web application that helps users organize and track job applications in one place. Users can add, view, update, delete, search, and filter job applications through a simple dashboard.

## Features

- **Dashboard:** View application statistics and recent applications.
- **Manage Applications:** Add, edit, and delete job application records.
- **Search:** Search applications by company name or job role.
- **Status Filtering:** Filter applications by status.
- **Application Tracking:** Store company, role, location, application date, job link, and notes.
- **Backend Validation:** Validate required fields, optional fields, URL formats, and maximum field lengths.
- **Error Handling:** Return meaningful validation errors for invalid API requests.
- **Dark Mode:** Switch between light and dark themes.
- **Persistent Storage:** Store application data in MongoDB Atlas.

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, Vite, CSS |
| HTTP Client | Axios |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas |
| ODM | Mongoose |
| Development Tools | VS Code, Git, GitHub, CodeZero |

## Application Architecture

JobTrack follows a client-server architecture.

1. The user interacts with the React frontend.
2. Axios sends HTTP requests to the Express backend.
3. Express routes handle requests and validate input.
4. Mongoose communicates with MongoDB Atlas.
5. The backend sends responses to the frontend.
6. React updates the interface based on the response.

**Architecture flow:**

React Frontend → Axios → Express API → Validation → Mongoose → MongoDB Atlas

## Project Structure

```text
JobTrack/
├── client/
│   ├── src/
│   │   ├── api/
│   │   ├── App.jsx
│   │   └── App.css
│   └── package.json
├── server/
│   ├── models/
│   │   └── job.js
│   ├── routes/
│   │   └── jobRoutes.js
│   ├── server.js
│   └── package.json
├── screenshots/
│   ├── dashboard.png
│   ├── applications.png
│   ├── add-job.png
│   └── settings.png
├── .gitignore
└── README.md
```

**Note:** The MongoDB connection string is stored privately in `server/.env` and is not included in the repository.

## Installation and Setup

### Prerequisites

- Node.js
- npm
- MongoDB Atlas account
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/Shirisha-8939/JobTrack.git
cd JobTrack
```

### 2. Configure the Backend

```bash
cd server
npm install
```

Create a `.env` file inside the `server` directory:

```env
PORT=5000
MONGO_URI=YOUR_MONGODB_CONNECTION_STRING
```

Replace the placeholder with your MongoDB Atlas connection string. Keep this file private and never upload it to GitHub.

Start the backend:

```bash
npm start
```

The backend runs at:

`http://localhost:5000`

### 3. Configure the Frontend

Open a second terminal from the project root:

```bash
cd client
npm install
npm run dev
```

Open the URL displayed by Vite, usually:

`http://localhost:5173`

## API Endpoints

Base URL: `http://localhost:5000/api/jobs`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/jobs` | Retrieve all job applications |
| POST | `/api/jobs` | Create a new job application |
| PUT | `/api/jobs/:id` | Update an existing application |
| DELETE | `/api/jobs/:id` | Delete an application |

## Application Statuses

JobTrack supports five application statuses:

- Applied
- Assessment
- Interview
- Selected
- Rejected

## Backend Validation

The backend validates incoming job application data before processing requests.

| Field | Validation |
|---|---|
| Company | Required string, maximum 120 characters |
| Role | Required string, maximum 120 characters |
| Status | One of the five supported statuses, maximum 20 characters |
| Job Link | Optional string, maximum 2048 characters; empty or valid HTTP/HTTPS URL |
| Location | Optional string, maximum 120 characters |
| Notes | Optional string, maximum 2000 characters |

Invalid data returns an HTTP 400 response with an appropriate error message.

## Testing and Verification

The following manual checks were performed:

- Successfully created a job application using a valid HTTPS job link.
- Verified that company and role values are trimmed.
- Verified that empty optional fields are accepted during an update.
- Confirmed that FTP and malformed URLs are rejected.
- Confirmed that non-string location values are rejected.
- Confirmed that notes exceeding 2000 characters are rejected.
- Confirmed that invalid application statuses are rejected.
- Confirmed that invalid MongoDB IDs are rejected.
- Successfully retrieved all job applications.
- Successfully deleted a test application.
- Verified backend JavaScript syntax using `node --check`.
- Verified the frontend production build.

## AI-Assisted Development

CodeZero was used as an AI development assistant during development.

The following activities were performed:

1. **Project Exploration:** Used CodeZero to inspect the existing project structure and understand the frontend-to-backend request flow. Independently reviewed the project files.
2. **Backend Start Script:** Used CodeZero to identify the missing backend start script. Reviewed the suggested change and independently verified that the backend started successfully.
3. **Backend Validation Planning:** Used CodeZero to prepare an implementation plan for optional fields, URL validation, and field length limits.
4. **Validation Implementation:** Used CodeZero to implement the agreed validation changes in `server/routes/jobRoutes.js`. Reviewed the changes and independently tested API requests using PowerShell.
5. **Independent Verification:** Checked JavaScript syntax, tested valid and invalid API requests, verified MongoDB connectivity, and reviewed Git changes.

AI assistance supported development and review. Implementation decisions and manual verification were performed as part of the development process.

## Screenshots

### Dashboard

![JobTrack Dashboard](screenshots/dashboard.png)

### My Applications

![JobTrack My Applications](screenshots/applications.png)

### Add Job Form

![JobTrack Add Job Form](screenshots/add-job.png)

### Settings

![JobTrack Settings](screenshots/settings.png)

## Current Limitations

- User authentication and login are not implemented.
- Application records are not separated by individual users.
- The application requires a configured MongoDB connection.
- The application has not yet been deployed publicly.

## Future Improvements

- Implement user authentication and authorization.
- Introduce user-specific application records.
- Deploy the frontend and backend.
- Add automated backend tests.

## Author

**Developed by:** Vatte Shirisha

**GitHub:** https://github.com/Shirisha-8939

**Project Repository:** https://github.com/Shirisha-8939/JobTrack