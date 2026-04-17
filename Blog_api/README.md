# Soul Space Backend

This backend provides the REST API and business logic for the Soul Space application.

## Responsibilities

The backend handles:

- authentication and user registration
- user profile management
- post creation, update, and deletion
- like, comment, reply, and share features
- search for users and posts
- image upload support

## Tech Stack

- Java 17
- Spring Boot 3
- Spring Web
- Spring Data MongoDB
- Spring Validation
- Springdoc OpenAPI
- Cloudinary

## Prerequisites

Before starting the backend, make sure you have:

- Java 17 installed
- Maven installed
- a MongoDB database
- a Cloudinary account for image upload

## Required Environment Variables

Copy `.env.example` to `.env` inside `Blog_api/`, then update the values for your environment:

```env
MONGO_DATABASE=your_database_name
MONGO_USER=your_mongo_user
MONGO_PASSWORD=your_mongo_password
MONGO_CLUSTER=your_mongo_cluster

CLOUD_NAME=your_cloudinary_cloud_name
CLOUD_API_KEY=your_cloudinary_api_key
CLOUD_API_SECRET=your_cloudinary_api_secret
```

## Run the Backend

Inside `Blog_api/`, run:

```bash
mvn spring-boot:run
```

The application runs on `http://localhost:8080` by default.

## API Documentation

Once the backend is running, you can inspect the API here:

- Swagger UI: `http://localhost:8080/swagger-ui/index.html`
- OpenAPI JSON: `http://localhost:8080/v3/api-docs`
- OpenAPI YAML: `http://localhost:8080/v3/api-docs.yaml`
- Project OpenAPI file: `openapi.json`

## Important Endpoints

These are the main endpoints currently used by the application.

### Authentication

| Method | Endpoint | Purpose |
|---|---|---|
| `POST` | `/api/v1/auth/log-in` | Sign in with username and password |

### Users

| Method | Endpoint | Purpose |
|---|---|---|
| `POST` | `/api/v1/users/sign-up` | Create a new user account |
| `GET` | `/api/v1/users` | Get all users |
| `GET` | `/api/v1/users/{userId}` | Get a user profile by id |
| `GET` | `/api/v1/users/patch/{userId}` | Get partial user profile data for edit forms |
| `PUT` | `/api/v1/users/{userId}` | Fully update a user profile |
| `PATCH` | `/api/v1/users/{userId}` | Partially update a user profile |
| `DELETE` | `/api/v1/users/{userId}` | Delete a user account |
| `PATCH` | `/api/v1/users/{id}/avatar` | Upload or replace a user avatar |
| `DELETE` | `/api/v1/users/{id}/avatar` | Remove a user avatar |
| `GET` | `/api/v1/users/{userId}/shared-blogs` | Get posts shared by a user |
| `DELETE` | `/api/v1/users/{userId}/shared-blogs/{blogId}` | Remove a shared post from a user's share list |

### Posts

| Method | Endpoint | Purpose |
|---|---|---|
| `GET` | `/api/v1/soulspaces` | Get all published posts for the home feed |
| `POST` | `/api/v1/blogs` | Create a new post with multipart form data |
| `GET` | `/api/v1/blogs/{blogId}` | Get post details |
| `GET` | `/api/v1/blogs/{userId}/all` | Get all posts of a user, including non-public ones |
| `GET` | `/api/v1/blogs/{userId}/blogs` | Get public posts of a user |
| `PATCH` | `/api/v1/blogs-details` | Update post content and images |
| `PATCH` | `/api/v1/blogs/access` | Change post visibility |
| `DELETE` | `/api/v1/blogs/{blogId}` | Delete a post |
| `POST` | `/api/v1/blogs/{blogId}/like` | Toggle like on a post |
| `POST` | `/api/v1/blogs/{blogId}/share` | Share a post |

### Comments

| Method | Endpoint | Purpose |
|---|---|---|
| `GET` | `/api/v1/blogs/{blogId}/comments` | Get comments for a post |
| `POST` | `/api/v1/blogs/{blogId}/comments` | Add a new comment |
| `POST` | `/api/v1/blogs/{blogId}/comments/{commentId}/reply` | Reply to a comment |
| `POST` | `/api/v1/blogs/{blogId}/comments/{commentId}/like` | Toggle like on a comment |

### Search

| Method | Endpoint | Purpose |
|---|---|---|
| `GET` | `/api/v1/search?q=keyword&limit=4` | Search users and posts, optionally with a result limit |

### File Upload Utilities

These endpoints exist in the backend and are mainly useful for API testing or standalone file operations.

| Method | Endpoint | Purpose |
|---|---|---|
| `POST` | `/api/v1/upload` | Upload a single file |
| `POST` | `/api/v1/uploadFiles` | Upload multiple files |
| `DELETE` | `/api/v1/delete?imgUrl=...` | Delete a file by URL |

## Operational Notes

- Multipart upload limit per file: `50MB`
- Multipart upload limit per request: `100MB`
- The frontend in this project expects the backend to be available at `http://localhost:8080`

## Troubleshooting

- If the application fails to start, check whether all required environment variables are set.
- If database operations fail, verify the MongoDB connection values.
- If image upload fails, verify the Cloudinary credentials.
- If Swagger is unavailable, confirm that the backend started successfully and is listening on port `8080`.
