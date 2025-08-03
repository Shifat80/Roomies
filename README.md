# Roomies - Find Your Perfect Roommate


## Live Site

[Roomies Web App](https://roomiematch.netlify.app/)

## Overview

Roomies is a comprehensive web application designed to help users find compatible roommates and shared living spaces. The platform enables users to create listings, browse available roommates, and connect with potential matches based on location, preferences, and lifestyle compatibility.

## Features

- **User Authentication**
  - Email/Password registration and login
  - Google sign-in option
  - Protected routes for authenticated users
  - Password reset functionality

- **Roommate Listings**
  - Browse available roommate listings
  - View detailed information about roommate preferences and properties
  - Filter listings based on preferences
  - Responsive grid and list views

- **Personal Dashboard**
  - Create and manage your own roommate listings
  - Edit or delete your existing listings
  - View responses to your listings

- **Detailed Listing Views**
  - Property photos
  - Rent information
  - Location details
  - Roommate preferences (pets, smoking, schedule, etc.)
  - Contact information

## Technologies Used

### Frontend
- **React** - UI library
- **Vite** - Build tool and development server
- **React Router** - For navigation and routing
- **Tailwind CSS** - For styling
- **DaisyUI** - Tailwind CSS component library
- **Firebase** - Authentication and hosting
- **SweetAlert2** - For interactive alerts
- **React-Toastify** - For toast notifications

### Backend
- **Node.js** with Express (backend repository separate)
- **MongoDB** - Database

## Getting Started

### Prerequisites
- Node.js (v14 or later)
- npm or yarn

### Installation

1. Clone the repository:
```powershell
git clone https://github.com/your-username/roomies.git
cd roomies
```

2. Install dependencies:
```powershell
npm install
# or
yarn
```

3. Create a `.env` file in the root directory with the following variables:
```
VITE_FIREBASE_API_KEY=your-firebase-api-key
VITE_FIREBASE_AUTH_DOMAIN=your-firebase-auth-domain
VITE_FIREBASE_PROJECT_ID=your-firebase-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-firebase-storage-bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your-firebase-messaging-sender-id
VITE_FIREBASE_APP_ID=your-firebase-app-id
VITE_BACKEND_URL=http://localhost:3000
# or
# VITE_BACKEND_URL=https://roomie-server.vercel.app
```

4. Start the development server:
```powershell
npm run dev
# or
yarn dev
```

5. Open your browser and navigate to `http://localhost:5173`

## Project Structure

```
roomies/
├── src/
│   ├── components/
│   │   ├── AllList.jsx
│   │   ├── MyList.jsx
│   │   ├── AddtoFindRoommates.jsx
│   │   ├── Nav.jsx
│   │   ├── Hero.jsx
│   │   ├── Footer.jsx
│   │   └── Context/
│   │       ├── Authprovider.jsx
│   │       └── PrivateRoute.jsx
│   ├── pages/
│   │   ├── HeroExt.jsx
│   │   ├── Login.jsx
│   │   ├── Signup.jsx
│   │   ├── Details.jsx
│   │   ├── Error.jsx
│   │   └── Extra.jsx
│   ├── Config/
│   │   └── firebase.config.js
│   ├── Router/
│   │   └── Routes.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── public/
├── .env
├── package.json
└── vite.config.js
```

## Deployment

The application is deployed on Firebase Hosting. To deploy:

1. Build the project:
```powershell
npm run build
# or
yarn build
```

2. Deploy to Firebase:
```powershell
firebase deploy
```

## Backend Repository

The backend code for this project is available in a separate repository at [Roomies-Server](https://github.com/your-username/roomies-server).

## Contributors

- [Your Name](https://github.com/yourname) - Developer

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgments

- [Firebase](https://firebase.google.com/) for authentication and hosting
- [Tailwind CSS](https://tailwindcss.com/) for the UI framework
- [React](https://reactjs.org/) for the frontend library

---

© 2025 Roomies. All Rights Reserved.
