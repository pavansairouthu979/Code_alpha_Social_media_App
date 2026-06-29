# ConnectHub - Full Stack Mini Social Media Platform

ConnectHub is a modern, production-ready micro-social media platform inspired by Instagram, Facebook, and Threads. Built using Node.js, Express, MongoDB (Mongoose), and pure Vanilla HTML5/CSS3/JavaScript, it features premium UI aesthetics with card interfaces, smooth transitions, toast alerts, loading skeletons, and a fully responsive layout.

---

## 🚀 Key Features

* **Secure Authentication:** User signup and login utilizing password hashing (Bcrypt) and JWT tokens stored client-side.
* **Home Feed:** Chronological posts with image attachments. If you follow no one, the system displays a dynamic fallback global feed.
* **Profiles & Stats:** Dedicated user profile views rendering biography, custom avatars, join dates, and user posts.
* **Follow System:** Follow and unfollow users to customize your Home Feed. Stats update instantly.
* **Engagement Engine:** Simple post Liking/Unliking (one like per user restriction) and comment threads (create/delete comments).
* **Notifications:** Receive instant logged notifications whenever someone follows you, likes your post, or comments.
* **User Discovery:** Search accounts by username or full name.
* **Premium UX Details:** Responsive sticky navbar, toast notification popups, CSS loading skeletons, and custom 404 handler.

---

## 🛠️ Tech Stack

* **Frontend:** HTML5, CSS3 Variables, Vanilla JS (Fetch API)
* **Backend:** Node.js, Express.js (MVC & RESTful APIs)
* **Database:** MongoDB, Mongoose ODM
* **Security:** Bcrypt, JSON Web Tokens (JWT)
* **Uploads:** Multer (Local File System storage)

---

## ⚙️ Project Structure

```text
ConnectHub/
├── client/
│   ├── css/          # Variables, main grid, page stylesheets
│   ├── js/           # API fetch wrapper, Auth, Toast, utilities
│   ├── components/   # Navbar & dynamic PostCard DOM renderers
│   └── pages/        # HTML views
├── server/
│   ├── config/       # MongoDB DB connection helper
│   ├── controllers/  # Route request logic handlers
│   ├── middleware/   # JWT verification, upload filters, error catcher
│   ├── models/       # Mongoose schemas (User, Post, Like, Comment, Follow, Notification)
│   ├── routes/       # Express router endpoints mapping
│   ├── uploads/      # Avatar and post image stores
│   ├── app.js        # Express application routes & middlewares
│   └── server.js     # Entry execution point
├── .env              # Environment config settings
├── package.json      # Dependencies configuration
└── README.md         # General documentation
```

---

## 🏁 How to Run Locally

### Prerequisites
* Ensure **Node.js** (v18+) is installed.
* Ensure **MongoDB** is running locally on port `27017` (default) or have a MongoDB Atlas connection string.

### Installation Steps

1. **Clone/Navigate** into the project workspace directory:
   ```bash
   cd "ConnectHub"
   ```

2. **Verify Environment Configuration (`.env`):**
   A default `.env` has been generated for you with the following settings:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://127.0.0.1:27017/connecthub
   JWT_SECRET=connecthub_super_secret_key_12345
   NODE_ENV=development
   ```

3. **Install Dependencies:**
   Dependencies have been pre-installed. In case you need to re-run, execute:
   ```bash
   npm install
   ```

4. **Launch Server:**
   Start the Node server in development hot-reload mode:
   ```bash
   npm run dev
   ```
   Or in production mode:
   ```bash
   npm start
   ```

5. **Open Browser:**
   Visit [http://localhost:5000](http://localhost:5000) to see ConnectHub live!

---

## 🧪 Testing and Verification Guide

1. **Sign Up:** Register two separate user accounts (e.g., `alice` and `bob`).
2. **Create Post:** Logged in as `alice`, click "Post" in the navigation bar, write a post, upload an image file, and click "Share Post".
3. **Follow & Search:** Log out, sign in as `bob`, visit the `/search` page, look up `alice`, and click "Follow".
4. **Interact:** Click on Alice's post card from Bob's feed:
   * Click **Like** (watch the count update in real-time).
   * Submit a **Comment** under her post.
5. **View Notifications:** Log back in as `alice` and click **Alerts** in the navigation bar to see Bob's follow, like, and comment notifications.
