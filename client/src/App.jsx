


import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import ProtectedRoute from './components/ProtectedRoute';
import CreateDonation from './pages/CreateDonation';
import MyDonations from './pages/MyDonations';
import AvailableDonations from './pages/AvailableDonations';
import MyClaims from './pages/MyClaims';
import VolunteerAssignments from './pages/VolunteerAssignments';
import AdminDashboard from './pages/AdminDashboard';
import Home from './pages/Home';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/create-donation"
          element={
            <ProtectedRoute allowedRoles={['donor']}>
              <CreateDonation />
            </ProtectedRoute>
          }
        />
        <Route
  path="/my-donations"
  element={
    <ProtectedRoute allowedRoles={['donor']}>
      <MyDonations />
    </ProtectedRoute>
  }
/>
       <Route
  path="/available-donations"
  element={
    <ProtectedRoute allowedRoles={['ngo']}>
      <AvailableDonations />
    </ProtectedRoute>
  }
/>
        <Route
  path="/my-claims"
  element={
    <ProtectedRoute allowedRoles={['ngo']}>
      <MyClaims />
    </ProtectedRoute>
  }
/>
        <Route
  path="/volunteer-assignments"
  element={
    <ProtectedRoute allowedRoles={['volunteer']}>
      <VolunteerAssignments />
    </ProtectedRoute>
  }
/>
        <Route
  path="/admin-dashboard"
  element={
    <ProtectedRoute allowedRoles={['admin']}>
      <AdminDashboard />
    </ProtectedRoute>
  }
/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
