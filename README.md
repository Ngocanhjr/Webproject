# Soul Space

Soul Space is a social web application where users can publish posts, search for people and content, interact with posts, and manage a personal profile.

## Overview

This repository is split into two main parts:

- `frontend/`: the React + Vite user interface
- `Blog_api/`: the Spring Boot backend and REST API

## Main Features

- User sign-up and sign-in
- Public and private post creation
- Image upload for posts and avatars
- Like, comment, and share interactions
- User and post search
- Personal profile management

## Prerequisites

Before running the project, make sure you have:

- Node.js and npm
- Java 17
- Maven
- A MongoDB database
- A Cloudinary account for image upload

## Quick Start

### 1. Configure backend environment variables

Copy `Blog_api/.env.example` to `Blog_api/.env`, then replace the placeholder values with your real configuration:

```env
MONGO_DATABASE=your_database_name
MONGO_USER=your_mongo_user
MONGO_PASSWORD=your_mongo_password
MONGO_CLUSTER=your_mongo_cluster

CLOUD_NAME=your_cloudinary_cloud_name
CLOUD_API_KEY=your_cloudinary_api_key
CLOUD_API_SECRET=your_cloudinary_api_secret
```

### 2. Start the backend

Open a terminal in `Blog_api/` and run:

```bash
mvn spring-boot:run
```

The backend runs on `http://localhost:8080` by default.

### 3. Start the frontend

Open a second terminal in `frontend/` and run:

```bash
npm install
npm run dev
```

The frontend runs on `http://localhost:5173` by default.

## API Documentation

If you need to inspect or test the API directly:

- Swagger UI: `http://localhost:8080/swagger-ui/index.html`
- OpenAPI JSON: `http://localhost:8080/v3/api-docs`
- OpenAPI YAML: `http://localhost:8080/v3/api-docs.yaml`
- Project OpenAPI file: `Blog_api/openapi.json`

End users do not need to access these endpoints during normal use.

## User Guide

### Sign Up and Sign In

1. Open the frontend in your browser.
2. Create an account from the sign-up page.
3. Sign in with your account credentials.

### Browse the Home Feed

- The Home page shows public posts.
- Users can like, comment on, and share posts.
- Long content can be expanded with the `See more` action.

### Create a Post

1. Open the post creation screen.
2. Enter the post content.
3. Add one or more images if needed.
4. Choose whether the post is public or private.
5. Submit the post.

### Search

- Use the Search page to find users and posts.
- Search suggestions appear while typing.
- Press `Enter` to open the full search result view.

### Manage Your Profile

- `My posts`: view and manage your own posts
- `Share`: view posts you have shared
- Update profile information and avatar

## Project Documentation

- `frontend/README.md`: frontend-specific setup and usage notes
- `Blog_api/README.md`: backend-specific setup and API notes
- `Blog_api/.env.example`: sample backend environment configuration

## Troubleshooting

- If the frontend cannot load data, make sure the backend is running on port `8080`.
- If the backend cannot start, check the MongoDB and Cloudinary environment variables.
- If image upload fails, verify the Cloudinary credentials and network connection.
- If the frontend does not open, make sure `npm install` and `npm run dev` completed successfully.
