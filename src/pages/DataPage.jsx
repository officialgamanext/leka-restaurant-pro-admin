import React, { useState, useEffect } from 'react';
import { db } from '../firebase/config';
import { collection, getDocs, doc, updateDoc, deleteDoc } from 'firebase/firestore';
import { Plus, Search, Filter, Loader2, Download, Eye, Edit2, Trash2, X, AlertCircle } from 'lucide-react';

const DataPage = ({ collectionName, title }) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  
  // Modal states
  const [modalType, setModalType] = useState(null); // 'view', 'edit', 'delete'
  const [selectedItem, setSelectedItem] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const columnConfigs = {
    restaurants: ['name', 'startDate', 'endDate', 'subscriptionStatus', 'ownerPhone'],
    users: ['name', 'email', 'phoneNumber', 'onboarded', 'restaurantIds'],
    bills: ['billNo', 'customerName', 'totalAmount', 'paymentStatus', 'date'],
    items: ['name', 'category', 'price', 'status'],
    categories: ['name', 'image', 'status'],
    tables: ['tableNo', 'capacity', 'status']
  };

  const fetchData = async () => {
    setLoading(true);
    try {
      const querySnapshot = await getDocs(collection(db, collectionName));
      const items = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setData(items);
      setError(null);
    } catch (err) {
      console.error('Error fetching data:', err);
      setError(`Could not fetch ${collectionName}. Using sample data for demonstration.`);
      setData(getSampleData(collectionName));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [collectionName]);

  const getSampleData = (type) => {
    switch (type) {
      case 'restaurants':
        return [
          { id: '1', name: 'Leka Bistro', startDate: '2024-01-01', endDate: '2025-01-01', subscriptionStatus: 'active', ownerPhone: '+62812345678' }
        ];
      case 'users':
        return [{ id: '1', name: 'John Doe', email: 'john@example.com', role: 'Admin', status: 'Active', phoneNumber: '+123456789' }];
      default:
        return [];
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    setIsProcessing(true);
    try {
      const { id, ...updateData } = selectedItem;
      const docRef = doc(db, collectionName, id);
      await updateDoc(docRef, updateData);
      await fetchData();
      setModalType(null);
    } catch (err) {
      alert("Error updating record: " + err.message);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleDelete = async () => {
    setIsProcessing(true);
    try {
      const docRef = doc(db, collectionName, selectedItem.id);
      await deleteDoc(docRef);
      await fetchData();
      setModalType(null);
    } catch (err) {
      alert("Error deleting record: " + err.message);
    } finally {
      setIsProcessing(false);
    }
  };

  const getHeaders = () => {
    if (columnConfigs[collectionName]) {
      return columnConfigs[collectionName];
    }
    return data.length > 0 ? Object.keys(data[0]).filter(k => k !== 'id').slice(0, 5) : [];
  };

  const headers = getHeaders();

  const renderCellContent = (val) => {
    if (val === null || val === undefined) return '-';
    if (val && typeof val === 'object' && 'seconds' in val) return new Date(val.seconds * 1000).toLocaleDateString();
    if (typeof val === 'string' && /^\d{4}-\d{2}-\d{2}T/.test(val)) return new Date(val).toLocaleDateString();
    if (typeof val === 'object') {
      if (Array.isArray(val)) return val.length === 0 ? '-' : typeof val[0] === 'object' ? `${val.length} Items` : val.join(', ');
      return val.name || val.label || 'Object';
    }
    if (typeof val === 'boolean') {
      return val ? <span className="status-badge status-delivered">Yes</span> : <span className="status-badge status-pending">No</span>;
    }
    if (typeof val === 'string') {
      const lower = val.toLowerCase();
      if (lower === 'active' || lower === 'delivered' || lower === 'paid') return <span className="status-badge status-delivered">{val}</span>;
      if (lower === 'inactive' || lower === 'pending' || lower === 'unpaid') return <span className="status-badge status-pending">{val}</span>;
      if (lower === 'on progress' || lower === 'onprogress') return <span className="status-badge status-onprogress">{val}</span>;
    }
    return String(val);
  };

  const filteredData = data.filter(item => 
    Object.values(item).some(val => String(val).toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h1 style={{ fontSize: '28px', fontWeight: '700' }}>{title}</h1>
        <div style={{ display: 'flex', gap: '12px' }}>
          <button className="user-profile" style={{ background: 'white' }}><Download size={18} color="var(--text-muted)" /><span style={{ fontSize: '14px', fontWeight: '600' }}>Export CSV</span></button>
          <button className="promo-btn" style={{ background: 'var(--primary)', color: 'white', display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 20px' }}>
            <Plus size={20} /><span>Add New {title.slice(0, -1)}</span>
          </button>
        </div>
      </div>

      <div className="card" style={{ padding: '0px', overflow: 'hidden' }}>
        <div style={{ padding: '20px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div className="search-container" style={{ width: '300px' }}><Search size={16} /><input type="text" placeholder={`Search ${title}...`} className="search-input" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} /></div>
          <button className="icon-btn" style={{ borderRadius: '8px' }}><Filter size={18} /></button>
        </div>

        {loading ? (
          <div style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}><Loader2 className="animate-spin" style={{ margin: '0 auto 12px', width: 32, height: 32 }} /><p>Loading data from Firestore...</p></div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table className="activity-table" style={{ borderBottom: 'none' }}>
              <thead style={{ backgroundColor: 'var(--bg-main)' }}>
                <tr>
                  {headers.map(h => (<th key={h}>{h.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}</th>))}
                  <th style={{ textAlign: 'right', paddingRight: '24px' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredData.map((item) => (
                  <tr key={item.id}>
                    {headers.map(h => (<td key={h}>{renderCellContent(item[h])}</td>))}
                    <td style={{ textAlign: 'right', paddingRight: '24px' }}>
                      <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
                        <button className="icon-btn" style={{ width: 32, height: 32 }} onClick={() => { setSelectedItem(item); setModalType('view'); }}><Eye size={14} /></button>
                        <button className="icon-btn" style={{ width: 32, height: 32 }} onClick={() => { setSelectedItem(item); setModalType('edit'); }}><Edit2 size={14} /></button>
                        <button className="icon-btn" style={{ width: 32, height: 32, color: '#ff4d4f' }} onClick={() => { setSelectedItem(item); setModalType('delete'); }}><Trash2 size={14} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filteredData.length === 0 && <div style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>No records found.</div>}
          </div>
        )}
      </div>

      {modalType && (
        <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 2000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
          <div style={{ backgroundColor: 'white', borderRadius: '20px', width: '100%', maxWidth: modalType === 'delete' ? '400px' : '700px', maxHeight: '90vh', overflow: 'hidden', display: 'flex', flexDirection: 'column', boxShadow: 'var(--shadow)' }}>
            
            <div style={{ padding: '24px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ fontSize: '20px', fontWeight: '700' }}>{modalType === 'view' ? 'View Details' : modalType === 'edit' ? 'Edit Record' : 'Confirm Delete'}</h3>
              <button onClick={() => setModalType(null)}><X size={20} color="var(--text-muted)" /></button>
            </div>

            <div style={{ padding: '24px', overflowY: 'auto' }}>
              {modalType === 'delete' ? (
                <div style={{ textAlign: 'center' }}>
                  <div style={{ width: '60px', height: '60px', borderRadius: '50%', backgroundColor: '#fff1f0', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px', color: '#ff4d4f' }}><AlertCircle size={32} /></div>
                  <p style={{ fontSize: '18px', fontWeight: '600', marginBottom: '8px' }}>Are you sure?</p>
                  <p style={{ color: 'var(--text-muted)', marginBottom: '24px' }}>This action will permanently delete this record.</p>
                  <div style={{ display: 'flex', gap: '12px' }}>
                    <button className="user-profile" style={{ flex: 1, justifyContent: 'center' }} onClick={() => setModalType(null)}>Cancel</button>
                    <button className="promo-btn" style={{ flex: 1, background: '#ff4d4f', color: 'white' }} onClick={handleDelete} disabled={isProcessing}>{isProcessing ? 'Deleting...' : 'Delete Now'}</button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleUpdate}>
                   <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px' }}>
                    {Object.keys(selectedItem || {}).map(key => {
                      if (key === 'id') return null;
                      const val = selectedItem[key];
                      const isEditable = modalType === 'edit';
                      return (
                        <div key={key} style={{ gridColumn: typeof val === 'object' ? 'span 2' : 'span 1' }}>
                          <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)', marginBottom: '8px', textTransform: 'capitalize' }}>{key.replace(/([A-Z])/g, ' $1')}</label>
                          {isEditable ? (
                            <input type="text" className="search-input" style={{ width: '100%', padding: '12px', border: '1px solid var(--border)', borderRadius: '10px', backgroundColor: '#fcfcfc' }} value={typeof val === 'object' ? JSON.stringify(val) : val} onChange={(e) => setSelectedItem({...selectedItem, [key]: e.target.value})} />
                          ) : (
                            <div style={{ padding: '12px', backgroundColor: 'var(--bg-main)', borderRadius: '10px', fontSize: '14px' }}>{renderCellContent(val)}</div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                  {modalType === 'edit' && (
                    <div style={{ marginTop: '24px', display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
                      <button type="button" className="user-profile" onClick={() => setModalType(null)}>Cancel</button>
                      <button type="submit" className="promo-btn" style={{ background: 'var(--primary)', color: 'white', padding: '10px 30px' }} disabled={isProcessing}>{isProcessing ? 'Saving...' : 'Save Changes'}</button>
                    </div>
                  )}
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DataPage;
