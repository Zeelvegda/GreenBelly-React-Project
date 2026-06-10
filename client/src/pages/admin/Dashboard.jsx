function Dashboard() {
  return (
    <section className="page-section admin-page">
      <div className="section-header">
        <h2>Admin Dashboard</h2>
        <p>Overview of products, orders, and users.</p>
      </div>
      <div className="admin-grid">
        <div className="admin-card">
          <h3>Products</h3>
          <p>32 active items</p>
        </div>
        <div className="admin-card">
          <h3>Orders</h3>
          <p>16 orders today</p>
        </div>
        <div className="admin-card">
          <h3>Users</h3>
          <p>125 customers</p>
        </div>
      </div>
    </section>
  );
}

export default Dashboard;
