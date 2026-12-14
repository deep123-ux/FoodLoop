# FoodLoop – Smart Food Rescue & Distribution Platform

## About the Project

FoodLoop is a web application that aims to reduce food wastage by connecting people and organizations with surplus food to NGOs that can distribute it to people in need.

Restaurants, hostels and event organizers often have extra food that goes unused. At the same time, many organizations need food to support their communities. I wanted to build a platform that makes it easier for these two sides to connect.

Using FoodLoop, donors can share details about available food, NGOs can claim donations, and volunteers can help with collection and delivery. The application also allows users to track the progress of each donation.

## Features

FoodLoop has four different user roles, each with its own functionality.

**1. Donor**
- Register and log in to the application.
- Add food donations with details such as food name, quantity, category and location.
- Provide preparation time, storage conditions and allergen information.
- Set a pickup deadline.
- View and manage their donations.

**2. NGO**
- View all available food donations.
- Check food details before claiming.
- Claim donations they are interested in.
- View their claimed donations.
- Arrange volunteers for food collection.

**3. Volunteer**
- View assigned food collection tasks.
- Update the collection status.
- Mark food as picked up and delivered.

**4. Admin**
- Access the admin dashboard.
- View donation-related statistics.
- Monitor overall platform activity.

Other features include role-based access, protected routes, form validation, loading indicators and error handling.

## Technologies Used

| Technology | Usage |
|---|---|
| React.js | Frontend development |
| Vite | Frontend development server |
| Node.js | Backend runtime |
| Express.js | Backend API development |
| MongoDB Atlas | Database |
| Mongoose | MongoDB object modelling |
| Axios | Frontend and backend communication |
| React Router | Page navigation |
| JWT | User authentication |
| bcrypt | Password hashing |
| Lucide React | Icons |
| CSS | Styling and responsive design |
| Git & GitHub | Version control |

## Application Architecture

FoodLoop follows a client-server architecture using the MERN stack.

The frontend is developed using React.js, where users interact with different pages depending on their roles. Axios is used to send HTTP requests to the backend.

The backend is built using Node.js and Express.js. It handles API requests, authentication, authorization, validation and the main application logic.

MongoDB Atlas is used to store user and donation information. Mongoose helps the backend communicate with the database.

### How the application works

1. A donor registers and logs in.
2. The donor creates a food donation by entering the required details.
3. The donation is saved in MongoDB with an available status.
4. NGOs can view available donations and claim them.
5. The NGO arranges a volunteer for collection.
6. The volunteer updates the status after collecting and delivering the food.
7. The donation status helps track the process until delivery is completed.

### Donation Status Flow

`Available → Claimed → Assigned → Picked Up → Delivered`

Donations can also have cancelled or expired statuses.

## Project Structure

```text
FoodLoop/
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── layouts/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
├── server/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   └── server.js
│   └── package.json
│
├── screenshots/
├── .gitignore
└── README.md
```

## Setup and Installation

Follow these steps to run the project on your local machine.

### Prerequisites

Make sure you have installed:

- Node.js and npm
- MongoDB Atlas account
- Git

### 1. Clone the repository

```bash
git clone https://github.com/deep123-ux/FoodLoop.git
```

Move into the project folder:

```bash
cd FoodLoop
```

### 2. Install backend dependencies

```bash
cd server
npm install
```

### 3. Configure environment variables

Create a `.env` file inside the `server` folder and add your configuration:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
CLIENT_URL=http://localhost:5173
JWT_SECRET=your_secret_key
JWT_EXPIRES_IN=1d
```

Replace the MongoDB connection string and secret key with your own values.

### 4. Install frontend dependencies

Open another terminal and run:

```bash
cd FoodLoop/client
npm install
```

## Running the Application

The frontend and backend must run in separate terminals.

**Start the backend:**

```bash
cd server
npm run dev
```

The backend runs at:

`http://localhost:5000`

**Start the frontend:**

```bash
cd client
npm run dev
```

The frontend runs at:

`http://localhost:5173`

Open the frontend URL in your browser to use FoodLoop.

## Application Screenshots

Here are some screenshots of the application.

### Home Page

![FoodLoop Home Page](screenshots/home.png)

### Registration Page

![FoodLoop Registration](screenshots/register.png)

### Dashboard

![FoodLoop Dashboard](screenshots/dashboard.png)

### Dashboard View

![FoodLoop Dashboard View](screenshots/dashboard1.png)

### Create Donation

![FoodLoop Donation Page](screenshots/donation1.png)

### Donation Details

![FoodLoop Donation Details](screenshots/donation2.png)

### Contribution

![FoodLoop Contribution](screenshots/contribution.png)

### Database

![FoodLoop Database](screenshots/database.png)

## AI Development Experience – Code0

During the initial stages of this project, I explored Code0 as an AI development assistant. It helped me get started with the development process and think through the project structure and requirements.

My use of Code0 was mainly during the early development stage. As the project progressed, I worked on implementing the features, connecting the frontend with the backend, testing APIs and fixing errors.

**Specific Code0 tasks:** 

Please include 3–5 tasks here that you actually performed using Code0:
1. Project Planning: Exploring the FoodLoop concept and identifying its main modules and user roles.
2. UI Design: Exploring page layouts and visual design ideas for the application.
3. Frontend Structure: Getting initial guidance on React components and page organization.
4. Feature Planning: Understanding the donor, NGO, and volunteer workflows.
5. Development Support: Exploring implementation approaches and possible improvements


I also learned a lot by working through implementation issues, understanding API requests and responses, and testing the application step by step.

## Future Improvements

Some features I would like to add in the future are:

- Real-time notifications for donation claims and delivery updates.
- Map integration to make food collection easier.
- Email notifications for donors, NGOs and volunteers.
- More detailed analytics for administrators.
- Improved food tracking and reporting.

## Conclusion

Building FoodLoop helped me understand how a full-stack application works, from designing frontend pages to creating backend APIs and storing information in a database.

More importantly, it gave me an opportunity to work on a real-world problem using technology. My aim is to make food donation and distribution more organized and accessible through this platform.

**GitHub Repository:** https://github.com/deep123-ux/FoodLoop
