import React from 'react';
import './UsersPanel.css';

const UsersPanel = ({ users }) => {
  return (
    <div className="users-panel">
      <div className="users-panel-header">
        <h3>Online Users ({users.length})</h3>
      </div>
      <div className="users-list">
        {users.map((user) => (
          <div key={user.id} className="user-item">
            <div className="user-avatar" style={{ backgroundColor: user.color }}>
              {user.name.charAt(0).toUpperCase()}
            </div>
            <span className="user-name">{user.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UsersPanel;
