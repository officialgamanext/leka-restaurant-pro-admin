import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './Layout';
import Dashboard from './pages/Dashboard';
import DataPage from './pages/DataPage';
import Login from './pages/Login';
import ProtectedRoute from './components/ProtectedRoute';
import { AuthProvider } from './context/AuthContext';

function App() {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          {/* Public Route */}
          <Route path="/login" element={<Login />} />

          {/* Protected Routes */}
          <Route element={
            <ProtectedRoute>
              <Layout />
            </ProtectedRoute>
          }>
            <Route path="/" element={<Dashboard />} />
            <Route path="/restaurants" element={<DataPage collectionName="restaurants" title="Restaurants" />} />
            <Route path="/users" element={<DataPage collectionName="users" title="Users" />} />
            <Route path="/bills" element={<DataPage collectionName="bills" title="Bills" />} />
            <Route path="/items" element={<DataPage collectionName="items" title="Items" />} />
            <Route path="/categories" element={<DataPage collectionName="categories" title="Categories" />} />
            <Route path="/tables" element={<DataPage collectionName="tables" title="Tables" />} />
          </Route>

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </AuthProvider>
    </Router>
  );
}

export default App;
