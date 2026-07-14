# 🖥️ Nimbus Ops — Admin Panel (Node.js + MVC + Session/Passport Authentication)

A professional Admin Panel built from scratch with **Node.js, Express.js, and EJS**, following the **MVC (Model–View–Controller)** architecture. The project ships a custom-designed, distraction-free light UI (no template, no Bootstrap) and a complete authentication system that combines **cookies** and **server-side sessions**, managed with **Passport.js**.

---

## 🎯 Project Objective

Build a fully functional Node.js admin dashboard using the MVC design pattern, and implement a secure, production-style authentication flow — a "remember me" cookie for convenience, backed by server-side sessions managed with Passport.js Local Strategy for actual login security.

---

## 🚀 Features

- ✅ Dynamic dashboard with a custom-built light UI (own design system, no Bootstrap/AdminLTE)
- ✅ Tables and Forms pages
- ✅ Reusable EJS partials (head, navbar, sidebar, footer)
- ✅ Active menu highlighting based on the current page
- ✅ MVC folder structure (Models, Views, Controllers, Routes, Middlewares, Config)
- ✅ MongoDB database integration via Mongoose
- ✅ User Signup with **bcrypt password hashing**
- ✅ User Signin via **Passport Local Strategy**
- ✅ **"Remember me" cookie** — stores/retrieves the user's email on the login form (`cookie-parser`)
- ✅ **express-session** for server-side session storage
- ✅ Passport **serializeUser** / **deserializeUser** for session persistence
- ✅ Custom `isAuthenticated` middleware to protect private routes
- ✅ Logout via `req.logout()` with proper session cleanup
- ✅ Fully responsive layout

---

## 🛠️ Tech Stack

| Technology       | Usage                                |
| ---------------- | -------------------------------------- |
| Node.js          | Backend Runtime                        |
| Express.js       | Web Framework                          |
| EJS              | Templating Engine                      |
| MongoDB          | Database                               |
| Mongoose         | ODM for MongoDB                        |
| bcrypt           | Password hashing                       |
| cookie-parser    | Reading the "remember me" cookie       |
| express-session  | Server-side session management         |
| passport         | Authentication middleware framework    |
| passport-local   | Email + password login strategy        |
| Custom CSS       | Hand-built design system (light UI)    |

---

## 📁 Project Structure

```
AdminPanel/
│── config/
│   └── passport.js
│── controllers/
│   └── dashboardController.js
│── routes/
│   └── dashboardRoutes.js
│── models/
│   └── User.js
│── middlewares/
│   └── auth.js
│── views/
│   ├── partials/
│   │   ├── head.ejs
│   │   ├── navbar.ejs
│   │   ├── sidebar.ejs
│   │   └── footer.ejs
│   ├── dashboard.ejs
│   ├── tables.ejs
│   ├── forms.ejs
│   ├── signup.ejs
│   └── login.ejs
│── public/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   └── app.js
│   └── assets/
│── app.js
└── package.json
```

---

## 🔄 MVC Flow

```
Browser Request
     ↓
app.js (Entry Point — cookie-parser, express-session, passport.initialize(), passport.session())
     ↓
routes/dashboardRoutes.js (URL Handler)
     ↓
middlewares/auth.js (req.isAuthenticated() check — for protected routes)
     ↓
controllers/dashboardController.js (Logic)
     ↓
models/User.js (Database interaction, if needed)
     ↓
views/*.ejs (UI/Template)
     ↓
Browser Response
```

---

## 🔐 Authentication Flow

1. **Signup** — User submits name/email/password → server checks for an existing account with that email → password is hashed using `bcrypt` → new user document is saved in MongoDB.
2. **Passport Local Strategy** (`config/passport.js`) — On login, Passport looks up the user by email, compares the submitted password against the stored hash using `bcrypt.compare()`, and reports the result via `done()`.
3. **Session created** — On successful login, `req.logIn()` establishes a session; **`serializeUser`** stores only the user's `_id` in the session, not the full user object.
4. **Session restore** — On every subsequent request, **`deserializeUser`** fetches the full user document from that `_id` and attaches it to `req.user`.
5. **Store Cookie** — If "Remember me" is checked, the user's email is saved in a `rememberedEmail` cookie with `res.cookie()`.
6. **Retrieve Cookie** — The next time `/login` is opened, `req.cookies.rememberedEmail` is read (via `cookie-parser`) and used to prefill the email field.
7. **Cookie Restriction** — The remember-me cookie is set with `httpOnly: true` (not readable from client-side JS), `sameSite: "lax"`, and a 30-day `maxAge` so it doesn't live forever.
8. **Route protection** — A custom `isAuthenticated` middleware checks `req.isAuthenticated()` on every protected route (`/`, `/tables`, `/forms`). If the session isn't authenticated, the user is redirected to `/login`.
9. **Logout** — Uses Passport's `req.logout()` to end the authenticated session, then destroys the session and redirects to `/login`.

---

## ⚙️ Installation & Setup

1. **Clone the repository**

```bash
git clone https://github.com/israrshaikh123/node-js.git
cd node-js/AdminPanel
```

2. **Install dependencies**

```bash
npm install
```

3. **Make sure MongoDB is running locally**

By default, the app connects to:

```
mongodb://localhost:27017/adminpanel
```

4. **Start the server**

```bash
npm start
```

5. **Open in browser**

```
http://localhost:8000
```

6. **Create an account**

Go to `/signup`, register with your name, email, and password, then sign in from `/login`.

---

## 📸 Screenshots

### Screenshot

![Screenshot 1](public/assets/screenshots/ss1.png)

### Tables

![Screenshot 2](public/assets/screenshots/ss2.png)

### Screenshot

![Screenshot 3](public/assets/screenshots/ss3.png)

### Screenshot

![Screenshot 4](public/assets/screenshots/ss4.png)

### Screenshot

![Screenshot 5](public/assets/screenshots/ss5.png)

### Screenshot

![Screenshot 6](public/assets/screenshots/ss6.png)

---

## 👨‍💻 Developer

**Sabir Chauhan** — Full Stack Development Student

---

## 📄 License

This project is for educational purposes.