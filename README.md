# 🍃 FoodLoop – Smart Food Rescue & Distribution Platform

A MERN Stack-based food rescue and distribution platform that connects food donors, NGOs, and volunteers to reduce food waste and help people in need. FoodLoop makes it easier to share surplus food, manage donations, coordinate pickups, and track food distribution.

## 🌟 Features

- User registration and login with JWT authentication
- Role-based access for Donors, NGOs, Volunteers, and Admins
- Donors can create and manage food donations
- NGOs can browse available food donations and claim them
- Volunteers can view and manage assigned food deliveries
- Track donation status throughout the distribution process
- Food details including category, quantity, preparation time, storage condition, and allergens
- Pickup deadline and location management
- Admin dashboard with donation statistics
- Responsive and user-friendly interface
- MongoDB database integration for persistent data storage

## 🛠 Technologies Used

**Frontend**
- React.js
- HTML
- CSS
- JavaScript
- Vite
- Axios
- React Router
- Lucide React

**Backend**
- Node.js
- Express.js
- REST API

**Database & Authentication**
- MongoDB Atlas
- Mongoose
- JSON Web Tokens (JWT)
- bcrypt

**Tools**
- Git
- GitHub
- VS Code
- npm

## 🔄 How FoodLoop Works

1. **Donor:** Restaurants, hostels, and other food providers register and post their surplus food donations.
2. **NGO:** NGOs browse available donations and claim suitable food.
3. **Volunteer:** Volunteers manage assigned pickups and update delivery status.
4. **Admin:** Admins monitor donation activities through the dashboard.

### 📌 Donation Status Flow

`Available → Claimed → Assigned → Picked Up → Delivered`

Donations can also be cancelled or expire when applicable.

## 📂 Project Structure

```text
FoodLoop
│
├── client
│   ├── public
│   └── src
│       ├── components
│       ├── context
│       ├── pages
│       ├── services
│       ├── App.jsx
│       ├── App.css
│       └── index.css
│
├── server
│   └── src
│       ├── config
│       ├── controllers
│       ├── middleware
│       ├── models
│       ├── routes
│       ├── app.js
│       └── server.js
│
├── .gitignore
└── README.md
```

## 🚀 How to Run

### 1. Clone the Repository

```bash
git clone https://github.com/deep123-ux/FoodLoop.git
```

### 2. Navigate to the Project

```bash
cd FoodLoop
```

### 3. Setup the Backend

```bash
cd server
npm install
```

Create a `.env` file inside the `server` folder and configure:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
CLIENT_URL=http://localhost:5173
JWT_SECRET=your_secure_jwt_secret
JWT_EXPIRES_IN=1d
```

Start the backend:

```bash
npm run dev
```

### 4. Setup the Frontend

Open another terminal:

```bash
cd client
npm install
npm run dev
```

### 5. Open the Application

Visit:

```text
http://localhost:5173
```

Make sure MongoDB Atlas is configured and accessible before starting the backend.

## 🌍 Future Enhancements

- Real-time notifications for donation claims and pickup updates
- Interactive map integration for pickup locations
- Food donation expiry reminders
- Advanced analytics and reporting
- Improved volunteer assignment and coordination

## 👩‍💻 Author

**Deepthi**

GitHub: https://github.com/deep123-ux

Project Repository: https://github.com/deep123-ux/FoodLoop

---

*FoodLoop – Rescue Food, Reduce Waste, Share Hope.* 🌱
