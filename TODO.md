# Grocery Management System Implementation TODO

## 1. Project Setup
- [x] Create backend/ and frontend/ directories
- [x] Initialize backend Node.js project (npm init, package.json)
- [x] Initialize frontend React app (npx create-react-app frontend)
- [x] Install backend dependencies: express, mongoose, bcryptjs, jsonwebtoken, cors, dotenv
- [x] Install frontend dependencies: axios, react-router-dom, bootstrap, tailwindcss

## 2. Database Setup
- [x] Connect to MongoDB (local or Atlas)
- [x] Create User model (name, email, password, contact)
- [x] Create Category model (name, description)
- [x] Create Product model (name, price, category, description, image)
- [x] Create Order model (user, items, total, date)
- [x] Create Feedback model (user, message, date)

## 3. Backend APIs
- [x] Auth APIs: Register, Login (with JWT)
- [x] Category APIs: Get categories, Get products by category
- [x] Profile APIs: Get profile, Update profile
- [x] Order APIs: Get order history, Create order (checkout)
- [x] Feedback APIs: Submit feedback, Get feedback (admin)
- [x] Cart APIs: Add to cart, Get cart, Update cart, Remove from cart (session-based or user-based)

## 4. Frontend Components
- [x] Auth pages: Login, Register
- [x] Category pages: List categories, Browse products
- [x] Profile page: View/Edit profile
- [x] Order History page: List past orders
- [x] Feedback page: Submit feedback
- [x] Cart page: View cart, Checkout
- [x] Home/Dashboard page

## 5. Integration
- [x] Connect frontend to backend APIs using axios
- [x] Implement authentication (JWT storage, protected routes)
- [x] Add routing with react-router-dom

## 6. Testing
- [ ] Test backend APIs with Postman
- [ ] Test frontend UI responsiveness
- [ ] Integration testing: Full workflows (register -> browse -> add to cart -> checkout -> view history)

## 7. Deployment
- [x] Set up local servers (backend on port 5000, frontend on 3000)
- [x] Ensure environment variables for DB and JWT secret
- [x] Seed database with sample data
- [x] Update all components with improved UI and functionality
- [ ] Final checks and documentation
