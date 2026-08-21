# 🏋️ FitZone - Gym Management System (MERN Stack)

FitZone is a full-featured, modern **Gym & Fitness Management System** built on the **MERN** stack (MongoDB, Express, React with Vite, Node.js). It includes a high-converting public landing page, interactive tools (Calorie Calculator, Free Trial Booking, Program Discovery), Member Authentication, and a comprehensive **Admin Control Center** for managing members, trainers, workout programs, memberships, bookings, and customer inquiries.

---

## 🌟 Key Features

### 🖥️ Public Website & Member Experience
- **Dynamic Hero & Showcase**: Modern dark-themed gym aesthetics with fluid animations and responsive design.
- **Workout Programs Explorer**: View coach-led training programs categorized by difficulty level (Beginner, Intermediate, Advanced) with pricing and durations.
- **Certified Trainers Directory**: Explore trainer profiles, certifications, specializations, and years of experience.
- **Membership Plans**: Tiered membership packages (Basic, Premium, Elite) with feature breakdowns.
- **Free Trial Booking**: Quick booking form for first-time gym trials with instant confirmation.
- **Interactive Calorie & Macro Calculator**: BMR and daily caloric maintenance/deficit/surplus estimation.
- **Gym Gallery**: Interactive showcase of equipment, workout zones, and studio spaces.
- **Contact & Inquiry System**: Direct contact messaging system connected to the admin inbox.
- **Member Authentication**: Secure registration and login with JWT token authentication and role authorization.

### 🛡️ Admin Management Dashboard (`/admin`)
- **Real-Time Overview & Stats**: Live member counts, active bookings, program counts, membership revenue, and engagement trends.
- **Member Management**: Add, edit, search, and delete registered members with password management.
- **Booking Management**: Review, filter by status (Pending, Approved, Completed, Cancelled), approve, and delete trial sessions.
- **Program Management**: Create, update, and manage workout programs with difficulty tags, durations, pricing, and trainer assignments.
- **Trainer Management**: Manage trainer bios, specializations, certifications, contact info, and experience.
- **Membership Management**: Track subscriber plans, durations, amounts, and payment statuses (Paid / Pending).
- **Contact Inquiries**: Review and delete user contact submissions with detailed messaging view.
- **Protected Routes**: Secure admin guard preventing unauthorized user access.

---

## 📁 Project Structure

```
gym/
├── client/                     # React 19 + Vite Frontend
│   ├── public/                 # Favicons and static SVGs
│   ├── src/
│   │   ├── assets/             # Images & static assets
│   │   ├── components/         # Reusable UI components & Admin widgets
│   │   │   ├── admin/          # AdminLayout, Sidebar, Topbar, Modals
│   │   │   ├── Navbar.jsx      # Navigation bar with dynamic auth state
│   │   │   └── ProtectedRoute.jsx # Route authorization guard
│   │   ├── pages/              # Public & Admin pages
│   │   │   ├── admin/          # Dashboard, Members, Bookings, Programs, Trainers...
│   │   │   ├── Home.jsx        # Landing page
│   │   │   ├── Programs.jsx    # Workout programs explorer
│   │   │   ├── Booking.jsx     # Free trial booking page
│   │   │   ├── Membership.jsx  # Membership tiers page
│   │   │   ├── Trainers.jsx    # Trainer profiles page
│   │   │   ├── Gallery.jsx     # Facility gallery
│   │   │   ├── CalorieCalculator.jsx # Calorie calculator
│   │   │   ├── Contact.jsx     # Contact page
│   │   │   ├── Login.jsx       # Login page
│   │   │   └── Register.jsx    # Member registration page
│   │   ├── services/           # Axios API services with JWT interceptor
│   │   └── App.jsx             # React router configuration
│   ├── vercel.json             # Vercel SPA routing configuration
│   └── package.json
│
├── server/                     # Node.js + Express + MongoDB Backend
│   ├── config/
│   │   └── db.js               # MongoDB connection with DNS SRV resolver fix
│   ├── controllers/            # Controller logic for all endpoints
│   ├── middleware/
│   │   └── authMiddleware.js   # JWT verification & adminOnly role guards
│   ├── models/                 # Mongoose schemas (User, Program, Trainer, Booking, etc.)
│   ├── routes/                 # Express API routes
│   ├── seed.js                 # Database seeder script
│   ├── server.js               # Express application entry point
│   ├── .env.example            # Backend environment template
│   └── package.json
│
├── .env.example                # Root environment template
├── package.json                # Monorepo management scripts
└── README.md
```

---

## 🚀 Quick Start Guide

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- [MongoDB Atlas](https://www.mongodb.com/atlas) account or a local MongoDB instance

---

### 1. Clone & Install Dependencies

Open a terminal in the root `gym` folder:

```bash
# Install backend dependencies
cd server
npm install

# Install frontend dependencies
cd ../client
npm install
```

---

### 2. Configure Environment Variables

Create `.env` in `server/`:

```env
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/fitzone?retryWrites=true&w=majority
JWT_SECRET=your_jwt_secret_key_here
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

> **Important MongoDB Atlas Note:**
> Make sure you whitelist access in MongoDB Atlas:
> 1. Log in to [MongoDB Atlas](https://cloud.mongodb.com).
> 2. Go to **Network Access** -> **Add IP Address**.
> 3. Choose **Allow Access from Anywhere** (`0.0.0.0/0`) and click **Confirm**.

---

### 3. Seed Database with Initial Data

Populate the database with default admin accounts, programs, trainers, and plans:

```bash
cd server
npm run seed
```

#### 🔑 Default Seed Credentials:
| Role | Email | Password |
| :--- | :--- | :--- |
| **Admin** | `admin@fitzone.com` | `admin123` |
| **Member** | `member@fitzone.com` | `member123` |

---

### 4. Run Locally

Open two terminal windows:

**Terminal 1 (Backend Server):**
```bash
cd server
npm run dev
# Server runs on http://localhost:5000
```

**Terminal 2 (Frontend Client):**
```bash
cd client
npm run dev
# Client runs on http://localhost:5173
```

---

## 📡 API Reference

| Method | Endpoint | Description | Access |
| :--- | :--- | :--- | :--- |
| **GET** | `/api/health` | Backend health check | Public |
| **POST** | `/api/users/register` | Register new member account | Public |
| **POST** | `/api/users/login` | Login user & receive JWT token | Public |
| **GET** | `/api/users` | Get all members | Authenticated |
| **POST** | `/api/users` | Add member | Admin |
| **PUT** | `/api/users/:id` | Update member | Admin |
| **DELETE** | `/api/users/:id` | Delete member | Admin |
| **GET** | `/api/programs` | Get all workout programs | Public |
| **POST** | `/api/programs` | Create workout program | Admin |
| **PUT** | `/api/programs/:id` | Update workout program | Admin |
| **DELETE** | `/api/programs/:id` | Delete workout program | Admin |
| **GET** | `/api/trainers` | Get all trainers | Public |
| **POST** | `/api/trainers` | Add trainer | Admin |
| **PUT** | `/api/trainers/:id` | Update trainer | Admin |
| **DELETE** | `/api/trainers/:id` | Delete trainer | Admin |
| **GET** | `/api/memberships` | Get all memberships | Admin |
| **POST** | `/api/memberships` | Create membership subscription | Admin |
| **PUT** | `/api/memberships/:id` | Update membership | Admin |
| **DELETE** | `/api/memberships/:id` | Delete membership | Admin |
| **POST** | `/api/bookings` | Book free trial | Public |
| **GET** | `/api/bookings` | Get all trial bookings | Admin |
| **PUT** | `/api/bookings/:id` | Update booking status | Admin |
| **DELETE** | `/api/bookings/:id` | Delete booking | Admin |
| **POST** | `/api/contact` | Submit contact inquiry | Public |
| **GET** | `/api/contact` | Get all contact messages | Admin |
| **DELETE** | `/api/contact/:id` | Delete contact message | Admin |
| **GET** | `/api/gallery` | Get gallery items | Public |
| **GET** | `/api/dashboard` | Get aggregated dashboard metrics | Admin |

---

## ☁️ Deployment Guide

### Option A: Deploy Frontend on Vercel
1. Push your code to a GitHub repository.
2. Go to [Vercel](https://vercel.com) and click **Add New Project**.
3. Select your repository and set **Root Directory** to `client`.
4. Add the Environment Variable:
   - `VITE_API_BASE_URL` = `https://your-backend-service.onrender.com/api`
5. Click **Deploy**. (The included `client/vercel.json` ensures all React Router routes work seamlessly without 404s).

---

### Option B: Deploy Backend on Render / Railway

#### On Render:
1. Go to [Render](https://render.com) and create a new **Web Service**.
2. Connect your GitHub repository.
3. Set **Root Directory** to `server`.
4. Set **Build Command** to `npm install`.
5. Set **Start Command** to `npm start`.
6. Under **Environment Variables**, add:
   - `MONGO_URI` = your MongoDB Atlas connection string
   - `JWT_SECRET` = your secret key
   - `CLIENT_URL` = `https://your-vercel-domain.vercel.app`
   - `NODE_ENV` = `production`
7. Click **Deploy Web Service**.

---

## 🛡️ Technologies Used
- **Frontend**: React 19, Vite, React Router v7, React Icons, Framer Motion, Chart.js, React-Toastify, SweetAlert2, Axios
- **Backend**: Node.js, Express.js, Mongoose (MongoDB ODM), JSON Web Tokens (JWT), Bcrypt.js, CORS, Dotenv, Multer

---

© 2026 FitZone Gym Management System. All Rights Reserved.
