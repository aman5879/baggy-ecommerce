# 🛍️ Baggy — E-Commerce

A full-stack e-commerce backend built with **Node.js**, **Express.js**, **MongoDB**, and **EJS**. Baggy handles user authentication, product management, shopping cart functionality, and an admin panel for managing products — a solid foundation for a real-world online store.

---

## ✨ Features

### 👤 User Authentication
- Register new users with hashed passwords
- Login with JWT + session-based authentication
- Logout with session/cookie cleanup
- Route protection via custom middleware

### 🛒 Shopping
- Browse all available products
- Add products to cart (duplicate prevention)
- View shopping cart with populated product data
- Flash messages for success/error notifications

### 👑 Admin Panel
- Create and manage products
- Upload product images via Multer
- Dedicated admin dashboard view

### 🔒 Security
- Authentication middleware guarding sensitive routes
- Session-based login backed by `express-session`
- Cookie parsing and management via `cookie-parser`
- Environment-based secrets (JWT key, session secret)

---

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| Runtime | Node.js |
| Framework | Express.js |
| Database | MongoDB + Mongoose |
| Templating | EJS |
| Styling | Tailwind CSS |
| File Uploads | Multer |
| Auth | JWT + Express Session |
| Flash Messages | Connect Flash |
| Cookies | Cookie Parser |

---

## 📂 Project Structure

```text
baggy-ecommerce/
│
├── config/
│   ├── development.json
│   ├── keys.js
│   ├── mongoose-connection.js
│   └── multer-config.js
│
├── controllers/
│   ├── .gitkeep
│   └── authController.js
│
├── middleware/
│   └── isLoggedIn.js
│
├── models/
│   ├── owner_model.js
│   ├── product_model.js
│   └── user_model.js
│
├── public/
│   ├── css/
│   ├── images/
│   └── js/
│
├── routes/
│   ├── .gitkeep
│   ├── index.js
│   ├── ownerRoute.js
│   ├── productRoute.js
│   └── userRoute.js
│
├── utils/
│   ├── .gitkeep
│   └── generateToken.js
│
├── views/
│   ├── partials/
│   ├── .gitkeep
│   ├── admin.ejs
│   ├── cart.ejs
│   ├── createproducts.ejs
│   ├── index.ejs
│   ├── owner-login.ejs
│   └── shop.ejs
│
├── .env
├── .gitignore
├── app.js
├── package.json
├── package-lock.json
└── README.md
```

---

# 🚀 Getting Started

## Prerequisites

- Node.js (v16 or above)
- MongoDB (Local or Atlas)

## Installation

```bash
# Clone the repository
git clone https://github.com/aman5879/baggy-ecommerce.git

# Move into the project directory
cd baggy-ecommerce

# Install dependencies
npm install
```

Create a `.env` file in the project root (see [Environment Variables](#-environment-variables) below).

---

## ▶️ Running the Application

### Production

```bash
npm start
```

### Development

```bash
npm run dev
```

The application will run at:

```
http://localhost:3000
```

(or whichever `PORT` you configure.)

---

## 🔧 Environment Variables

| Variable | Description | Example |
|---|---|---|
| `PORT` | Port the server runs on | `3000` |
| `MONGODB_URI` | MongoDB connection string | `mongodb://localhost:27017/baggy` |
| `JWT_KEY` | Secret key for signing JWTs | `your_secret_key` |
| `EXPRESS_SESSION_SECRET` | Secret for signing session cookies | `your_session_secret` |
| `NODE_ENV` | Environment mode | `development` / `production` |

> ⚠️ Never commit your `.env` file. Add it to your `.gitignore`.

---

## 📌 API Routes

### User Routes

| Method | Route | Description | Auth Required |
|---|---|---|---|
| POST | `/users/register` | Register a new user | No |
| POST | `/users/login` | Login user | No |
| GET | `/users/logout` | Logout user | Yes |

### Shop Routes

| Method | Route | Description | Auth Required |
|---|---|---|---|
| GET | `/` | Home page | No |
| GET | `/shop` | View all products | Yes |
| GET | `/cart` | View shopping cart | Yes |
| POST | `/addtocart/:productid` | Add product to cart | Yes |

### Product Routes

| Method | Route | Description | Auth Required |
|---|---|---|---|
| POST | `/products/create` | Create a new product | Yes (Admin) |

### Owner/Admin Routes

| Method | Route | Description | Auth Required |
|---|---|---|---|
| POST | `/owner/create` | Create owner account *(Development Only)* | No |
| GET | `/owner/admin` | Admin dashboard | Yes (Admin) |

---

## 📷 Product Schema

Each product document contains:

| Field | Type | Description |
|---|---|---|
| `name` | String | Product name |
| `price` | Number | Product price |
| `discount` | Number | Discount amount/percentage |
| `image` | Buffer/String | Uploaded product image |
| `bgColor` | String | Card background color |
| `panelColor` | String | Panel accent color |
| `textColor` | String | Text color for the product card |

---

## 📦 Cart Functionality

- Logged-in users can add products to their cart.
- Duplicate cart entries are prevented at the controller level.
- Cart items are populated using MongoDB references (`ref` + `.populate()`), keeping product data synchronized.

---

## 🔐 Authentication & Security

The following routes are protected and require an authenticated session:

- `/shop`
- `/cart`
- `/addtocart/:productid`

Authentication is enforced using custom Express middleware that verifies the JWT/session before granting access.

---

## 💻 Future Roadmap

- [ ] Product Search
- [ ] Product Categories & Filtering
- [ ] Wishlist
- [ ] Payment Gateway Integration
- [ ] Order Management & History
- [ ] Inventory Management
- [ ] User Profile Page
- [ ] Product Reviews & Ratings
- [ ] Admin Dashboard Analytics
- [ ] Responsive UI Improvements

---

## 🤝 Contributing

Contributions are welcome!

1. Fork the repository

2. Create a feature branch

```bash
git checkout -b feature-name
```

3. Commit your changes

```bash
git commit -m "Added new feature"
```

4. Push your branch

```bash
git push origin feature-name
```

5. Open a Pull Request

---

## 📄 License

This project is licensed under the **MIT License**.

---

## 👨‍💻 Author

**Aman Kumar**

- GitHub: https://github.com/aman5879

---

## ⭐ Support

If you find this project useful, consider giving it a **⭐** on GitHub.

It really helps and motivates me to build more open-source projects.

Happy Coding! 🚀