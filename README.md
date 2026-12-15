# Route Posts

Social posts app built with React for the Route Academy assignment.

## Tech
- React + Vite
- react-router-dom (`createBrowserRouter` + `RouterProvider`)
- react-hook-form + zod (`@hookform/resolvers`) for all forms
- axios

## Features
- Sign up / Login
- Home page with all posts
- Post details with all comments
- Profile page (my data + my posts)
- Create / update / delete post
- Create / update / delete comment
- Change password

## Run
```bash
npm install
npm run dev
```

## Structure
```
src/
  components/   Layout, PostCard, PostForm, CommentCard, CommentForm, Avatar
  pages/        Register, Login, Home, PostDetails, Profile, ChangePassword, NotFound
  schemas/      zod schemas
  services/     axios instance + helpers
  App.jsx       router
```
