# 🏠 PG Finder

A full-stack MERN application that helps users find suitable Paying Guest (PG) accommodations based on location, rent, gender, amenities, and availability.

PG Finder provides separate features and dashboards for **Users, PG Owners, and Administrators**.

---

## 🚀 Live Demo

**Frontend:**  
https://findpg-ivory.vercel.app

**Backend API:**  
https://findpg-vub8.onrender.com

---

## 📌 Problem Statement

Finding a suitable PG accommodation can be difficult because users need to compare multiple properties, check rent, availability, amenities, location, and booking options.

PG Finder provides a centralized platform where users can easily discover and manage PG accommodations.

The application allows users to search and filter PGs, view detailed information, save favorites, request bookings, and submit reviews.

PG owners can manage their properties and booking requests, while administrators can manage and moderate the platform.

---

## 💡 Key Features

### 👤 User Features

- User registration and login
- JWT-based authentication
- Browse PG accommodations
- Search PGs by location
- Filter PGs
- View detailed PG information
- Add PGs to favorites
- Remove PGs from favorites
- Book a PG
- View booking history
- Cancel bookings
- Submit reviews
- Manage user profile

---

### 🏢 Owner Features

- Owner registration and login
- Owner dashboard
- Add new PG
- Upload PG images
- View owned PGs
- Edit PG details
- Delete PG
- View booking requests
- Approve booking requests
- Reject booking requests
- Manage PG information

---

### 🛡️ Admin Features

- Admin authentication
- Admin dashboard
- View platform statistics
- View PG listings
- Approve PG listings
- Manage users
- Moderate platform content

---

## 🔐 Authentication & Authorization

The application implements secure authentication and authorization using:

- JWT (JSON Web Tokens)
- bcrypt password hashing
- Protected routes
- Role-based access control

### User Roles

The application supports three main roles:

1. **User**
2. **Owner**
3. **Admin**

Each role has access only to the features permitted for that role.

---

## 🛠️ Tech Stack

### Frontend

- React.js
- Vite
- React Router
- JavaScript (ES6+)
- HTML5
- CSS3
- Axios

### Backend

- Node.js
- Express.js
- REST APIs
- JWT
- bcrypt
- Multer
- CORS

### Database

- MongoDB
- Mongoose
- MongoDB Atlas

### Deployment

- Vercel – Frontend
- Render – Backend
- MongoDB Atlas – Database

---

## 📂 Project Structure

```text
pgfinder/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── pages/
│   │   │   ├── owner/
│   │   │   └── user/
│   │   ├── App.jsx
│   │   ├── api.js
│   │   ├── main.jsx
│   │   └── index.css
│   ├── .gitignore
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── uploads/
│   ├── .gitignore
│   ├── .env
│   ├── package.json
│   └── server.js
│
└── README.md
```

---

## 🔄 Application Workflow

```text
                    PG FINDER
                        │
          ┌─────────────┼─────────────┐
          │             │             │
          ▼             ▼             ▼
        USER          OWNER         ADMIN
          │             │             │
          ▼             ▼             ▼
       Register       Add PG       Manage Users
          │             │             │
          ▼             ▼             ▼
        Login       Manage PGs    Approve PGs
          │             │             │
          ▼             ▼             ▼
    Search / Filter  Bookings     Dashboard
          │             │
          ▼             ▼
      View PG        Approve /
          │          Reject
          ▼             │
      Favorite          │
          │             │
          ▼             ▼
       Booking ←── Booking Status
          │
          ▼
        Review
```

---

## 🔗 API Modules

The backend provides REST APIs for:

- Authentication
- PG management
- Booking management
- User management
- Favorites
- Reviews
- Dashboard
- Admin management

### Main API Routes

```text
/api/auth
/api/pgs
/api/booking
/api/dashboard
/api/review
/api/user
/api/favorites
/api/admin
```

---

## ⚙️ Environment Variables

### Client

Create a `.env` file inside the `client` folder:

```env
VITE_API_URL=http://localhost:5000
```

For production:

```env
VITE_API_URL=https://findpg-vub8.onrender.com
```

---

### Server

Create a `.env` file inside the `server` folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

If Cloudinary is configured in your project, add:

```env
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

> Never commit `.env` files or secret credentials to GitHub.

---

## ▶️ Run the Project Locally

### 1. Clone the repository

```bash
git clone https://github.com/VishweshwarReddyGolla/findpg.git
cd findpg
```

---

### 2. Install Frontend Dependencies

```bash
cd client
npm install
```

---

### 3. Start Frontend

```bash
npm run dev
```

The frontend will run on the Vite development server.

---

### 4. Install Backend Dependencies

Open another terminal:

```bash
cd server
npm install
```

---

### 5. Start Backend

For development:

```bash
npm run dev
```

For production:

```bash
npm start
```

---

## 🧪 Testing

The following major features can be tested:

### Authentication

- User registration
- User login
- Owner login
- Admin login
- JWT authentication
- Protected routes
- Role-based authorization

### PG Management

- Add PG
- View PGs
- Search PGs
- Filter PGs
- View PG details
- Edit PG
- Delete PG
- Upload PG images

### Booking

- Create booking request
- View booking status
- Owner approval
- Owner rejection
- Cancel booking

### Favorites

- Add PG to favorites
- Remove PG from favorites
- View favorite PGs

### Reviews

- Submit PG review
- Display PG ratings
- Track total reviews

### Dashboards

- User dashboard
- Owner dashboard
- Admin dashboard

---

## 🔒 Security

The application includes:

- Password hashing using bcrypt
- JWT authentication
- Protected API routes
- Role-based authorization
- Environment variables for sensitive configuration
- Backend validation
- CORS configuration

---

## 📱 Responsive Design

The frontend is designed to provide a responsive experience across:

- Desktop
- Laptop
- Tablet
- Mobile devices

---

## 🚀 Deployment Architecture

```text
                  USER
                    │
                    ▼
          ┌───────────────────┐
          │      VERCEL       │
          │   React Frontend  │
          └─────────┬─────────┘
                    │
                    │ REST API
                    ▼
          ┌───────────────────┐
          │      RENDER       │
          │ Node + Express API│
          └─────────┬─────────┘
                    │
                    │ Mongoose
                    ▼
          ┌───────────────────┐
          │   MONGODB ATLAS   │
          │      Database     │
          └───────────────────┘
```

---

## 🌐 Production URLs

### Frontend

https://findpg-ivory.vercel.app

### Backend

https://findpg-vub8.onrender.com

---

## 📈 Future Improvements

The following features can be added in future versions:

- Google Maps integration
- Advanced location-based search
- Online payment integration
- Real-time notifications
- Email notifications
- Cloudinary-based image storage
- Chat between users and owners
- Real-time PG availability
- Advanced admin analytics
- AI-powered PG recommendations
- Nearby PG discovery
- Improved booking management

---

## 🎯 Project Highlights

- Full-stack MERN application
- 3-role architecture
- JWT authentication
- Role-based access control
- RESTful API architecture
- MongoDB relationships using Mongoose
- PG search and filtering
- Booking management workflow
- Favorites and reviews
- Image upload functionality
- User, Owner, and Admin dashboards
- Responsive React frontend
- Production deployment using Vercel and Render

---

## 👨‍💻 Author

### Vishweshwar Reddy Golla

**Full Stack MERN Developer**

### Technologies

- React.js
- JavaScript
- Node.js
- Express.js
- MongoDB
- Mongoose
- REST APIs
- JWT
- Git & GitHub
- Vercel
- Render

---

## ⭐ Support

If you find this project useful, consider giving the repository a ⭐ on GitHub.
