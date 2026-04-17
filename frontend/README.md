# Soul Space Frontend

This frontend provides the user interface for the Soul Space web application.

## Purpose

The frontend is responsible for:

- user sign-up and sign-in
- displaying the home feed
- creating posts with text and images
- like, comment, and share interactions
- searching for users and posts
- managing the user profile

## Tech Stack

- React
- Vite
- Axios
- React Router
- Redux Toolkit

## Prerequisites

Before running the frontend, make sure you have:

- Node.js and npm installed
- the backend running at `http://localhost:8080`
- a modern browser with JavaScript enabled

## Run the Frontend

Inside `frontend/`, run:

```bash
npm install
npm run dev
```

The development server runs on `http://localhost:5173`.

## Build for Production

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

## Main User Flows

### Home

- View the latest public posts
- Interact with posts through `Like`, `Comment`, and `Share`

### Search

- Search for users and posts by keyword
- Open public profiles or post details from search results

### Post Creation

- Create a new post
- Upload one or more images
- Choose public or private visibility

### User Profile

- Manage your own posts
- Review posts you have shared
- Update profile information and avatar

## Important Notes

- The frontend currently calls the backend with hardcoded URLs that point to `http://localhost:8080`.
- If you change the backend host or port, you must update the frontend API URLs in the source code.

## Troubleshooting

- If no data appears, make sure the backend is running first.
- If the app fails to start, run `npm install` again and retry `npm run dev`.
- If the page loads but actions fail, check the browser console and backend server logs.
