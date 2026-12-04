import React from 'react'
import Layout from '../../common/Layout'

export const Admin = () => {
  return (
    <div>

        <Layout>
        <div className="admin-dashboard-container">
          <h1 className="admin-dashboard-title">Admin Dashboard</h1>
          <div className="admin-dashboard-cards">
            <div className="admin-card">
              <h2>Users</h2>
              <p>102 Registered</p>
            </div>
            <div className="admin-card">
              <h2>Active Trainers</h2>
              <p>12 Trainers</p>
            </div>
            <div className="admin-card">
              <h2>Reports</h2>
              <p>5 Pending</p>
            </div>
            <div className="admin-card">
              <h2>Revenue</h2>
              <p>$12,340 This Month</p>
            </div>
          </div>

          <div className="admin-section">
            <h2>Recent Activities</h2>
            <div className="admin-activities">
              <div className="activity-item">
                <p>User <strong>John Doe</strong> signed up.</p>
                <p>2 hours ago</p>
              </div>
              <div className="activity-item">
                <p>Trainer <strong>Emily Smith</strong> added a new session.</p>
                <p>4 hours ago</p>
              </div>
              <div className="activity-item">
                <p>User <strong>Michael Brown</strong> reported an issue.</p>
                <p>1 day ago</p>
              </div>
            </div>
          </div>

          <div className="admin-section">
            <h2>Manage</h2>
            <div className="manage-buttons">
              <button className="manage-button">Manage Users</button>
              <button className="manage-button">Manage Trainers</button>
              <button className="manage-button">View Reports</button>
            </div>
          </div>
        </div>
        </Layout>
    </div>
  )
}
