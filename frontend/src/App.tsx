import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import GoogleCallback from './pages/GoogleCallback';
import Dashboard from './pages/Dashboard';
import CourseDetail from './pages/CourseDetail';
import Success from './pages/Success';
import Cancel from './pages/Cancel';

// A simple Home component for testing
// const Home = () => {
//   const logout = () => {
//     localStorage.removeItem('jwt');
//     window.location.href = '/login';
//   };

//   return (
//     <div style={{ padding: '20px' }}>
//       <h1>Dashboard</h1>
//       <p>You are logged in!</p>
//       <button onClick={logout}>Logout</button>
//     </div>
//   );
// };

// Protected Route Wrapper
const ProtectedRoute = ({ children }: { children: JSX.Element }) => {
  const jwt = localStorage.getItem('jwt');
  if (!jwt) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />

        {/* This must match the URL you put in Strapi Admin settings */}
        <Route path="/connect/google/redirect" element={<GoogleCallback />} />

        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/course/:id"
          element={
            <ProtectedRoute>
              <CourseDetail />
            </ProtectedRoute>
          }
        />
        <Route
          path="/success"
          element={
            <ProtectedRoute>
              <Success />
            </ProtectedRoute>
          }
        />
        <Route
          path="/cancel"
          element={
            <ProtectedRoute>
              <Cancel />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;