import React from 'react';
import { BookCopy, Users, CalendarClock, ArrowUpRight, TrendingUp, AlertCircle } from 'lucide-react';

const Dashboard = () => {
  return (
    <div className="dashboard">
      <h1 className="page-title">Library Overview</h1>
      
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">
            <BookCopy size={24} />
          </div>
          <div className="stat-details">
            <h3>Total Books</h3>
            <p>12,450</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{ backgroundColor: 'rgba(16, 185, 129, 0.1)', color: 'var(--success)' }}>
            <Users size={24} />
          </div>
          <div className="stat-details">
            <h3>Active Members</h3>
            <p>3,204</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{ backgroundColor: 'rgba(245, 158, 11, 0.1)', color: 'var(--warning)' }}>
            <CalendarClock size={24} />
          </div>
          <div className="stat-details">
            <h3>Overdue Returns</h3>
            <p>87</p>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
        <div style={{ backgroundColor: 'var(--bg-secondary)', padding: '1.5rem', borderRadius: '1rem', border: '1px solid var(--border-color)' }}>
          <h2 style={{ fontSize: '1.25rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <TrendingUp size={20} style={{ color: 'var(--accent-primary)' }} /> Most Borrowed Books
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem', fontSize: '0.875rem' }}>
                <span>Clean Code</span><span>124 borrows</span>
              </div>
              <div style={{ height: '8px', backgroundColor: 'rgba(0,0,0,0.2)', borderRadius: '4px', overflow: 'hidden' }}>
                <div style={{ width: '90%', height: '100%', backgroundColor: 'var(--accent-primary)' }}></div>
              </div>
            </div>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem', fontSize: '0.875rem' }}>
                <span>Harry Potter</span><span>98 borrows</span>
              </div>
              <div style={{ height: '8px', backgroundColor: 'rgba(0,0,0,0.2)', borderRadius: '4px', overflow: 'hidden' }}>
                <div style={{ width: '75%', height: '100%', backgroundColor: 'var(--accent-primary)' }}></div>
              </div>
            </div>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem', fontSize: '0.875rem' }}>
                <span>1984</span><span>85 borrows</span>
              </div>
              <div style={{ height: '8px', backgroundColor: 'rgba(0,0,0,0.2)', borderRadius: '4px', overflow: 'hidden' }}>
                <div style={{ width: '60%', height: '100%', backgroundColor: 'var(--accent-primary)' }}></div>
              </div>
            </div>
          </div>
        </div>

        <div style={{ backgroundColor: 'var(--bg-secondary)', padding: '1.5rem', borderRadius: '1rem', border: '1px solid var(--border-color)' }}>
          <h2 style={{ fontSize: '1.25rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <AlertCircle size={20} style={{ color: 'var(--warning)' }} /> Idle Books (No borrows &gt; 6mo)
          </h2>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <li style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '0.75rem', borderBottom: '1px solid var(--border-color)' }}>
              <div>
                <div style={{ fontWeight: 500 }}>Advanced Calculus II</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Stack D4 • Last borrowed: Sep 2024</div>
              </div>
              <span className="badge badge-warning">Promote</span>
            </li>
            <li style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '0.75rem', borderBottom: '1px solid var(--border-color)' }}>
              <div>
                <div style={{ fontWeight: 500 }}>History of Pottery</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Stack B2 • Last borrowed: Jan 2025</div>
              </div>
              <span className="badge badge-warning">Promote</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Recent Borrows</th>
              <th>Member</th>
              <th>Due Date</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Design Patterns</td>
              <td>Alice Smith</td>
              <td>Mar 30, 2026</td>
              <td><span className="badge badge-warning">Due Soon</span></td>
              <td><button className="btn-icon"><ArrowUpRight size={16}/></button></td>
            </tr>
            <tr>
              <td>Clean Code</td>
              <td>Bob Jones</td>
              <td>Apr 05, 2026</td>
              <td><span className="badge badge-success">On Track</span></td>
              <td><button className="btn-icon"><ArrowUpRight size={16}/></button></td>
            </tr>
            <tr>
              <td>The Great Gatsby</td>
              <td>Charlie Brown</td>
              <td>Mar 25, 2026</td>
              <td><span className="badge badge-danger">Overdue</span></td>
              <td><button className="btn-icon"><ArrowUpRight size={16}/></button></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Dashboard;
