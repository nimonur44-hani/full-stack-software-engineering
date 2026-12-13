
# Community Platform – Design Document

## 1. User Stories

1. As a user, I want to register an account so that I can access the platform.
2. As a user, I want to log in securely so that I can use my account.
3. As a user, I want to create a community so that people with similar interests can connect.
4. As a user, I want to view all communities so that I can discover groups.
5. As a user, I want to search communities by name so that I can find specific groups.
6. As a user, I want to join a community so that I can participate in discussions.
7. As a member, I want to create posts so that I can share information.
8. As a moderator, I want to manage community content so that discussions remain organized.

## 2. Roles

### Platform-Level Roles

- ADMIN: Manages the entire platform, users and communities.
- USER: Registers, logs in and interacts with communities.

### Community-Level Roles

- OWNER: Creates and manages a community.
- MODERATOR: Helps manage community activities and content.
- MEMBER: Joins communities and participates in discussions.

## 3. Entities

### User
- id
- username
- email
- password
- role
- createdAt

### Community
- id
- name
- description
- type
- createdAt

### Membership
- id
- userId
- communityId
- role
- joinedAt

### Post
- id
- userId
- communityId
- content
- createdAt

### Comment
- id
- postId
- userId
- content
- createdAt

## 4. API

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/users | Register a user |
| POST | /api/auth/login | Log in |
| GET | /api/communities | Get all communities |
| GET | /api/communities?search=name | Search communities |
| GET | /api/communities/:id | Get a community by ID |
| POST | /api/communities | Create a community |
| POST | /api/communities/:id/join | Join a community |
| GET | /api/communities/:id/posts | Get community posts |
| POST | /api/communities/:id/posts | Create a post |
| POST | /api/posts/:id/comments | Add a comment |
