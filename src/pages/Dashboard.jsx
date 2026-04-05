import React from 'react';
import { 
  ArrowUpRight, 
  ArrowDownRight, 
  TrendingUp, 
  DollarSign, 
  ShoppingBag, 
  Users, 
  Store,
  Calendar,
  PlusCircle,
  MapPin,
  MessageCircle,
  Phone,
  Mail,
  ChevronRight
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  Cell 
} from 'recharts';

const data = [
  { name: 'Jul', value: 8000 },
  { name: 'Aug', value: 7500 },
  { name: 'Sept', value: 10123 },
  { name: 'Oct', value: 6000 },
  { name: 'Nov', value: 9000 },
];

const dashboardData = [
  { 
    id: 'CA-12321-ID', 
    date: '12/11/2024', 
    departure: 'California, US', 
    destination: 'Jakarta, ID', 
    status: 'On Progress' 
  },
  { 
    id: 'NY-12321-SF', 
    date: '14/11/2024', 
    departure: 'New York, US', 
    destination: 'San Francisco, US', 
    status: 'On Progress' 
  },
  { 
    id: 'CGK-12321-NY', 
    date: '14/11/2024', 
    departure: 'Jakarta, ID', 
    destination: 'New York, US', 
    status: 'Pending' 
  },
  { 
    id: 'UK-12321-MLG', 
    date: '18/11/2024', 
    departure: 'London, UK', 
    destination: 'Malang, ID', 
    status: 'Delivered' 
  },
];

const StatCard = ({ title, value, change, icon, iconBg, trendUp }) => (
  <div className="stat-card">
    <div className="stat-header">
      <div className="stat-icon" style={{ backgroundColor: iconBg }}>
        {icon}
      </div>
      <div className={`stat-change ${trendUp ? 'success' : 'danger'}`}>
        {trendUp ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
        {change}
      </div>
    </div>
    <div className="stat-value">{value}</div>
    <div className="stat-label">{title}</div>
  </div>
);

const Dashboard = () => {
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h1 style={{ fontSize: '28px', fontWeight: '700' }}>Dashboard</h1>
        <div style={{ display: 'flex', gap: '12px' }}>
          <button className="user-profile" style={{ background: 'white' }}>
            <Calendar size={18} color="var(--text-muted)" />
            <span style={{ fontSize: '14px', fontWeight: '600' }}>11 December 2024</span>
          </button>
          <button className="promo-btn" style={{ background: 'var(--primary)', color: 'white', display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 20px' }}>
            <PlusCircle size={20} />
            <span>New Shipping</span>
          </button>
        </div>
      </div>

      <div className="dashboard-grid">
        <StatCard 
          title="On Delivery" 
          value="1,354" 
          change="+16.5%" 
          icon={<ShoppingBag color="#0066ff" />} 
          iconBg="#eef4ff"
          trendUp={true}
        />
        <StatCard 
          title="Success Deliveries" 
          value="40,523" 
          change="-0.5%" 
          icon={<Store color="#ff5b5c" />} 
          iconBg="#fff1f0"
          trendUp={false}
        />
        <StatCard 
          title="Revenue" 
          value="$140,854" 
          change="+5.2%" 
          icon={<DollarSign color="#00b074" />} 
          iconBg="#ebf9f1"
          trendUp={true}
        />
      </div>

      <div className="main-grid">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h3 className="card-title" style={{ margin: 0 }}>Delivery Analytics</h3>
              <div style={{ display: 'flex', gap: '16px', fontSize: '12px', fontWeight: '600' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--primary)' }}></div>
                  <span>Package Delivered</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#eef4ff' }}></div>
                  <span style={{ color: 'var(--text-muted)' }}>Reported</span>
                </div>
              </div>
            </div>
            <div style={{ height: 300, width: '100%' }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f2f4" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#6f767e', fontSize: 12 }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fill: '#6f767e', fontSize: 12 }} />
                  <Tooltip cursor={{ fill: 'transparent' }} contentStyle={{ borderRadius: 8, border: 'none', boxShadow: 'var(--shadow)' }} />
                  <Bar dataKey="value" radius={[6, 6, 0, 0]} barSize={40}>
                    {data.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={index === 2 ? 'var(--primary)' : '#eef4ff'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h3 className="card-title" style={{ margin: 0 }}>Activity Data</h3>
              <div style={{ display: 'flex', gap: '12px' }}>
                <select style={{ border: '1px solid var(--border)', padding: '6px 12px', borderRadius: '8px', fontSize: '12px', outline: 'none' }}>
                  <option>This week</option>
                  <option>This month</option>
                </select>
              </div>
            </div>
            <table className="activity-table">
              <thead>
                <tr>
                  <th>Delivery ID</th>
                  <th>Date</th>
                  <th>Departure</th>
                  <th>Destination</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {dashboardData.map((row) => (
                  <tr key={row.id}>
                    <td style={{ fontWeight: 600 }}>{row.id}</td>
                    <td style={{ color: 'var(--text-muted)' }}>{row.date}</td>
                    <td style={{ color: 'var(--text-muted)' }}>{row.departure}</td>
                    <td style={{ color: 'var(--text-muted)' }}>{row.destination}</td>
                    <td>
                      <span className={`status-badge status-${row.status.replace(' ', '').toLowerCase()}`}>
                        {row.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div className="card">
            <h3 className="card-title">Live Tracking</h3>
            <div className="map-widget">
              {/* Replace with actual map if needed, but for now a nice styled placeholder */}
               <img 
                src="https://images.unsplash.com/photo-1548345680-f5475ee511d7?q=80&w=800&auto=format&fit=crop" 
                className="map-placeholder"
                alt="Map View"
              />
              <div style={{ position: 'absolute', top: '50%', left: '50%', width: 12, height: 12, background: 'var(--primary)', border: '4px solid white', borderRadius: '50%', transform: 'translate(-50%, -50%)', boxShadow: '0 0 10px rgba(0,0,0,0.2)' }}></div>
            </div>
            <div className="tracking-info">
              <div className="tracking-label">Tracker ID</div>
              <div className="tracking-id">NY-12321-SF</div>
              <span className="status-badge status-onprogress" style={{ display: 'inline-block', marginTop: '8px' }}>On Progress</span>
            </div>
            <div className="timeline">
              <div className="timeline-item">
                <div className="timeline-indicator">
                  <div className="dot"></div>
                  <div className="line"></div>
                </div>
                <div className="timeline-content">
                  <h4>Package heading San Francisco</h4>
                  <p>12/12/2024 — 02:00 AM</p>
                </div>
              </div>
              <div className="timeline-item">
                <div className="timeline-indicator">
                  <div className="dot" style={{ backgroundColor: '#ced4da' }}></div>
                  <div className="line"></div>
                </div>
                <div className="timeline-content">
                  <h4 style={{ color: 'var(--text-muted)' }}>Checking warehouse</h4>
                  <p>11/12/2024 — 10:32 PM</p>
                </div>
              </div>
              <div className="timeline-item">
                <div className="timeline-indicator">
                  <div className="dot" style={{ backgroundColor: '#ced4da' }}></div>
                </div>
                <div className="timeline-content">
                  <h4 style={{ color: 'var(--text-muted)' }}>Package check in</h4>
                  <p>11/12/2024 — 05:00 PM</p>
                </div>
              </div>
            </div>
            
            <div style={{ marginTop: '24px', padding: '16px', backgroundColor: 'var(--bg-main)', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '12px' }}>
               <img 
                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=150&auto=format&fit=crop" 
                style={{ width: 40, height: 40, borderRadius: '8px', objectFit: 'cover' }}
                alt="Driver"
              />
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: '13px', fontWeight: '700' }}>Moriarty</div>
                <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Drive / Courier</div>
              </div>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button className="icon-btn" style={{ width: 32, height: 32 }}><Phone size={14} /></button>
                <button className="icon-btn" style={{ width: 32, height: 32, background: 'var(--text-main)', color: 'white' }}><MessageCircle size={14} /></button>
              </div>
            </div>
          </div>

          <div className="card">
             <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h3 className="card-title" style={{ margin: 0 }}>Quick Message</h3>
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '12px', color: '#00b074', fontWeight: '600' }}>
                  <Users size={14} /> <span>24 Online</span>
                </div>
             </div>
             <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {[
                  { name: 'Ethan', status: 'Online', time: '12/12/24', msg: '2 new message', avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=100" },
                  { name: 'Ricky', status: 'Offline', time: '11/12/24', msg: '', avatar: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=100" }
                ].map((u) => (
                  <div key={u.name} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <img src={u.avatar} style={{ width: 36, height: 36, borderRadius: '50%' }} alt={u.name} />
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <span style={{ fontSize: '14px', fontWeight: '600' }}>{u.name}</span>
                        <span style={{ fontSize: '10px', color: 'var(--text-muted)' }}>{u.time}</span>
                      </div>
                      <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                        {u.status} {u.msg && <span style={{ color: 'var(--primary)', fontWeight:600, marginLeft: 8 }}>{u.msg}</span>}
                      </div>
                    </div>
                  </div>
                ))}
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
