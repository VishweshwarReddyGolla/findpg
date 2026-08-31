import Navbar from "./components/Navbar";

import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import PGDetails from "./pages/PGDetails";

import OwnerDashboard from "./pages/owner/OwnerDashboard";
import AddPG from "./pages/owner/AddPG";
import MyPGs from "./pages/owner/MyPGs";
import EditPG from "./pages/owner/EditPG";
import OwnerBookings from './pages/owner/OwnerBookings'



import Profile from "./pages/user/Profile";
import MyBookings from "./pages/user/MyBookings";
import EditProfile from "./pages/user/EditProfile";
import Favorites from "./pages/user/Favorites";
import AdminDashboard from "./pages/AdminDashboard";


import ProtectedRoute from "./components/ProtectedRoute";
import OwnerRoute from "./components/OwnerRoute";
import UserRoute from './components/UserRoute';
import AdminRoute from "./components/AdminRoute";

function App() {
  return (
    <>
      <Navbar />

      <Routes>

        {/* Public Routes */}

        <Route path="/" element={<Home />} />

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route path="/pgs/:id" element={<PGDetails />} />

        {/* Protected Route */}

        

        {/* Owner Route */}

        <Route
          path="/owner/dashboard"
          element={
            <OwnerRoute>
              <OwnerDashboard />
            </OwnerRoute>
          }
        />

        {/* Add PG Route */}

        <Route
            path="/owner/add-pg"
            element={
              <OwnerRoute>
                <AddPG />
              </OwnerRoute>
            }
          />

        {/* My PGs Route */}

        <Route
          path="/owner/my-pgs"
          element={
            <OwnerRoute>
              <MyPGs />
            </OwnerRoute>
          }
        />

        {/* Edit PG Route */}
        <Route
          path="/owner/edit-pg/:id"
          element={
            <OwnerRoute>
              <EditPG />
            </OwnerRoute>
          }
        />

        

        <Route 
          path="/owner/bookings"
          element={
            <OwnerRoute>
              <OwnerBookings />
            </OwnerRoute>
          }
        />
        

        <Route
          path="/user/profile"
          element={
            <UserRoute>
              <Profile />
            </UserRoute>
          }
        />

        <Route
          path="/user/my-bookings"
          element={
            <UserRoute>
              <MyBookings />
            </UserRoute>
          }
        />

        {/* Edit Profile Route */}

        <Route 
          path="/user/edit-profile"
          element={
            <UserRoute>
              <EditProfile />
            </UserRoute>
          }
          />

          {/* Favorites Route */}

          <Route
            path="/user/Favorites" 
            element={
              <UserRoute>
                <Favorites />
              </UserRoute>
            }
            />



         {/* Admin Route */}

        <Route
          path="/admin/dashboard"
          element={
            <AdminRoute>
              <AdminDashboard />
            </AdminRoute>
          }
        />

      </Routes>
    </>
  );
}

export default App;