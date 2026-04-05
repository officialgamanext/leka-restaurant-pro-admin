import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './Layout';
import Dashboard from './pages/Dashboard';
import DataPage from './pages/DataPage';

function App() {
  return (
    <Router>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/restaurants" element={<DataPage collectionName="restaurants" title="Restaurants" />} />
          <Route path="/users" element={<DataPage collectionName="users" title="Users" />} />
          <Route path="/bills" element={<DataPage collectionName="bills" title="Bills" />} />
          <Route path="/items" element={<DataPage collectionName="items" title="Items" />} />
          <Route path="/categories" element={<DataPage collectionName="categories" title="Categories" />} />
          <Route path="/tables" element={<DataPage collectionName="tables" title="Tables" />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
