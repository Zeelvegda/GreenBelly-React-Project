import { useAuth } from '../context/AuthContext.jsx';

function Profile() {
  const { user } = useAuth();

  return (
    <section className="page-section">
      <div className="section-header">
        <h2>Profile</h2>
        <p>Manage your account and order preferences.</p>
      </div>
      <div className="profile-card">
        <h3>{user.name}</h3>
        <p>Email: {user.email || 'Not signed in'}</p>
        <p>Role: {user.isAdmin ? 'Administrator' : 'Customer'}</p>
      </div>
    </section>
  );
}

export default Profile;
