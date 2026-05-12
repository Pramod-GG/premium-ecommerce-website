# 🛒 Premium E-Commerce Website

A modern full-stack E-Commerce Website built using **Spring Boot**, **MySQL**, **HTML**, **CSS**, and **JavaScript** with premium UI design and advanced shopping features.

---

# 🚀 Features

## 🖥 Frontend Features

- Premium Glassmorphism UI
- Responsive Design
- Dark Mode
- Hero Section
- Product Search
- Product Categories
- Product Ratings
- Product Modal Popup
- Wishlist System
- Shopping Cart
- Checkout Page
- Toast Notifications
- Smooth Animations

---

## ⚙ Backend Features

- Spring Boot REST API
- MySQL Database Integration
- Dynamic Product Fetching
- Product Repository using JdbcTemplate
- JSON API Responses

---

# 🛠 Technologies Used

## Frontend
- HTML5
- CSS3
- JavaScript

## Backend
- Java
- Spring Boot
- JDBC Template

## Database
- MySQL

---

# 📂 Project Structure

```text
E-COMMERCE-WEBSITE
│
├── backend
│   ├── controller
│   ├── model
│   ├── repository
│   └── src
│
├── frontend
│   ├── images
│   ├── index.html
│   ├── cart.html
│   ├── checkout.html
│   ├── wishlist.html
│   ├── style.css
│   └── script.js
```

---

# 🗄 Database Setup

## Create Database

```sql
CREATE DATABASE ecommerce;
```

---

## Use Database

```sql
USE ecommerce;
```

---

## Create Products Table

```sql
CREATE TABLE products (

    id INT PRIMARY KEY AUTO_INCREMENT,

    name VARCHAR(100),

    description VARCHAR(255),

    price DOUBLE,

    image_url VARCHAR(255),

    category VARCHAR(100),

    rating DOUBLE
);
```

---

## Insert Sample Products

```sql
INSERT INTO products
(name,description,price,image_url,category,rating)

VALUES

('Gaming Laptop',
'RTX Gaming Laptop',
75000,
'laptop.jpg',
'Electronics',
4.8),

('Android Phone',
'Flagship Smartphone',
25000,
'phone.jpg',
'Electronics',
4.5);
```

---

# ▶️ Running The Project

## Backend

Open terminal inside backend folder:

```bash
./mvnw spring-boot:run
```

OR

```bash
mvn spring-boot:run
```

Backend runs on:

```text
http://localhost:8080
```

---

## Frontend

Open:

```text
frontend/index.html
```

using Live Server in VS Code.

---

# 📸 Screenshots

## Home Page
- Hero Section
- Product Cards
- Ratings
- Dark Mode

## Cart Page
- Quantity Management
- Checkout Button

## Wishlist Page
- Saved Products

## Checkout Page
- Payment Form

---

# 🌟 Future Enhancements

- User Authentication
- JWT Security
- Razorpay Integration
- Admin Product Upload
- Order History
- AI Product Recommendations
- Cloud Deployment

---

# 👨‍💻 Author

**Pramod G G**

Computer Science & Design Student

---

# ⭐ GitHub

If you like this project, give it a ⭐ on GitHub.
