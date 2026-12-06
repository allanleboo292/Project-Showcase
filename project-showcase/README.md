# Personal Project Showcase App
## Overview
The Personal Project Showcase App is a React-based web application that allows users to view, search, add, and explore software development projects.
The application uses React for the user interface, React Router for navigation, and JSON Server as a mock REST API for storing project information.
## Features
- **View Projects:** Display a collection of projects with images, titles, and descriptions.
- **Add Projects:** Add new projects through a form.
- **Search Projects:** Search projects by title or description.
- **Project Details:** View individual project information on a separate page.
- **Client-Side Navigation:** Navigate between pages using React Router.
- **API Integration:** Retrieve and save project information using JSON Server.
- **Loading and Error Handling:** Display loading indicators and error messages during API operations.
## Technologies Used
- React
- JavaScript
- HTML5
- CSS3
- React Router DOM
- Vite
- JSON Server
- Fetch API
- Git and GitHub
## Project Structure
```text
project-showcase/
├── public/
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── ProjectForm.jsx
│   │   ├── ProjectItem.jsx
│   │   ├── ProjectList.jsx
│   │   ├── SearchBar.jsx
│   │   ├── Loading.jsx
│   │   └── ErrorMessage.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   └── ProjectDetails.jsx
│   ├── services/
│   │   └── projectService.js
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── db.json
├── package.json
└── README.md
```
## Setup and Installation
### 1. Clone the repository

```bash
git clone https://github.com/allanleboo292/Project-Showcase.git
```
### 2. Navigate into the project directory
```bash
cd Project-Showcase
```
### 3. Install dependencies
```bash
npm install
```

### 4. Start JSON Server

Open a terminal and run:

```bash
npm run server
```

The backend API will be available at:

```text
http://localhost:3001/projects
```

### 5. Start the React development server

Open another terminal and run:

```bash
npm run dev
```

Open the local URL provided by Vite, usually:

```text
http://localhost:5173
```

## Usage

1. Open the application in your browser.
2. View the available projects on the homepage.
3. Use the search field to find projects.
4. Enter a project title and description in the Add Project form.
5. Click Add to save a new project.
6. Select a project title to view its details.
7. Use the back link to return to the homepage.

## Known Limitations

- JSON Server is used as a mock backend rather than a production database.
- The application requires JSON Server to be running for project data operations.
- Project images currently use externally hosted image URLs.
- There is no user authentication or role-based access control.
- The application does not currently support editing or deleting projects.

## Future Improvements

- Add project editing and deletion.
- Implement user authentication.
- Integrate a production database and backend.
- Allow users to upload project images.
- Add project categories and filtering.
