function Users() {
  const users = [
    { id: 'u1', name: 'Arjun', email: 'arjun@example.com' },
    { id: 'u2', name: 'Priya', email: 'priya@example.com' }
  ];

  return (
    <section className="page-section admin-page">
      <div className="section-header">
        <h2>Users</h2>
        <p>See customers and admin accounts.</p>
      </div>
      <div className="users-table">
        <div className="users-row header">
          <span>Name</span>
          <span>Email</span>
        </div>
        {users.map((user) => (
          <div key={user.id} className="users-row">
            <span>{user.name}</span>
            <span>{user.email}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Users;
