import React from 'react';
import { Search, Plus, MoreVertical } from 'lucide-react';

const initialUsers = [
  { id: 'MEM-001', name: 'Alice Smith', email: 'alice@university.edu', role: 'Student', status: 'Active', booksBorrowed: 2 },
  { id: 'MEM-002', name: 'Bob Jones', email: 'bob@university.edu', role: 'Student', status: 'Active', booksBorrowed: 1 },
  { id: 'MEM-003', name: 'Dr. John Doe', email: 'johndoe@university.edu', role: 'Faculty', status: 'Active', booksBorrowed: 5 },
  { id: 'MEM-004', name: 'Charlie Brown', email: 'charlie@university.edu', role: 'Student', status: 'Suspended', booksBorrowed: 3 },
];

const Users = () => {
  return (
    <div className="users-page">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h1 className="page-title" style={{ marginBottom: 0 }}>Members Directory</h1>
        <button className="btn btn-primary">
          <Plus size={18} /> Add Member
        </button>
      </div>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Member ID</th>
              <th>Name / Email</th>
              <th>Role</th>
              <th>Books Borrowed</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {initialUsers.map(user => (
              <tr key={user.id}>
                <td style={{ fontFamily: 'monospace', color: 'var(--accent-primary)' }}>{user.id}</td>
                <td>
                  <div style={{ fontWeight: 500, color: 'var(--text-primary)' }}>{user.name}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{user.email}</div>
                </td>
                <td>{user.role}</td>
                <td>{user.booksBorrowed} / 5</td>
                <td>
                  {user.status === 'Active' 
                    ? <span className="badge badge-success">Active</span>
                    : <span className="badge badge-danger">Suspended</span>
                  }
                </td>
                <td>
                  <button className="btn-icon"><MoreVertical size={16} /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Users;
