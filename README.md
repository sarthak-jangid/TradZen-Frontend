# TradZen Frontend – Public Stock Trading App UI

This is the frontend of the TradZen stock trading platform, built using **React.js**. It handles the public-facing parts of the app such as the landing page, user login, registration, and initial routing.

## 🚀 Live Demo

🔗 [View Live](https://tradzen-frontend-1.onrender.com/)
⚠️ _Note: Hosted on Render free tier – may take a few seconds to load._

## 📸 Screenshots

(Add screenshots here: e.g., landing page, login screen, register form)

## 🛠 Tech Stack

- **Frontend Framework:** React.js (v19)
- **Routing:** React Router DOM
- **HTTP Requests:** Axios
- **UI Feedback:** React Toastify
- **State Management:** React useState/useEffect (basic)
- **Styling:** CSS Modules or Styled Components (whichever you're using)

## ✨ Features

- User login and registration forms
- Integration with backend APIs (authentication, error handling)
- Redirects to dashboard after login
- Toast messages for success/error feedback

## 🔧 Installation

1. Clone the repo:

```bash
git clone https://github.com/sarthak-jangid/tradzen-frontend.git

cd tradzen-frontend

npm install

npm run dev

## Backend and dashboard URLs

The app reads `VITE_API_URL` and `VITE_DASHBOARD_URL` from `.env`. Copy
`.env.example` to `.env`, then set the backend and dashboard addresses. For
local development with the backend on port `3002` and dashboard on port
`5174`, use:

```env
VITE_API_URL=http://localhost:3002
VITE_DASHBOARD_URL=http://localhost:5174
```

Restart Vite after changing `.env`.

## 🔗 Related Repositories

- 🔧 [TradZen Backend (Node.js + Express + MongoDB)](https://github.com/sarthak-jangid/tradzen-backend) *(API, auth, and database)*
- 📊 [TradZen Dashboard (React.js + MUI + Razorpay)](https://github.com/sarthak-jangid/tradzen-dashboard) *(authenticated user dashboard)*
- 🌐 [TradZen Frontend (This Repo)](https://github.com/sarthak-jangid/tradzen-frontend)  *(public site)*
```
