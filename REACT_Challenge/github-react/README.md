# React - Github challenge (v1.0) 

This is small React application that displays a GitHub user's profile information and public repositories. It uses the GitHub REST API and is built as a Vite project.

## Features

- Displays a GitHub user's avatar, name, username, location, and email
- Lists the user's public repositories
- Links repository names directly to GitHub
- Uses Axios for API requests
- Includes a responsive component structure for the profile, repositories, navbar, and footer

## Tools used
- React
- Vite
- Axios
- JavaScript (ES modules)
- CSS

### Installation

1. Clone the repository and enter the project directory:

   ```bash
   git clone <repository-url>
   cd github-react
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Create a `.env` file in the project root.

   ```env
   VITE_GIT_USER_NAME=your-github-username
   VITE_GIT_CLIENT_ID=your-github-client-id
   VITE_GIT_CLIENT_SECRET=your-github-client-secret
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL printed by Vite, usually `http://localhost:5173`.


## How It Works

The app reads the GitHub username and optional API credentials from Vite environment variables in `src/App.jsx`. On initial render, the app requests:

- `https://api.github.com/users/<username>` for profile information
- `https://api.github.com/users/<username>/repos` for public repositories

The returned profile and repository data are stored in React state and passed to the profile and repository components.

## Project Structure

```text
github-react/
├── src/
│   ├── components/
│   │   ├── Footer.jsx
│   │   ├── Navbar.jsx
│   │   ├── UserProfile.jsx
│   │   └── UserRepo.jsx
│   ├── services/
│   │   └── gitApi.jsx
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
└── package.json
```

## IMPORTANT NOTE:
The GitHub API has a limitation of 60 requests per hour for unauthenticated requests. To overcome this limitation, store the API response in the application state to avoid making redundant requests. After implementing the solution, rewrite the API using Axios and set the result in the application state. 
