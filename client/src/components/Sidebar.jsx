import { NavLink } from 'react-router-dom';

const categories = ['All', 'Breakfast', 'Lunch', 'Salads', 'Drinks', 'Desserts'];

function Sidebar() {
  return (
    <aside className="sidebar-panel">
      <div className="sidebar-card">
        <h2>Browse</h2>
        <p>Discover items curated for every appetite.</p>
      </div>
      <div className="sidebar-card">
        <h3>Category</h3>
        <ul>
          {categories.map((category) => (
            <li key={category}>
              <NavLink to={`/menu?category=${category.toLowerCase()}`}>{category}</NavLink>
            </li>
          ))}
        </ul>
      </div>
      <div className="sidebar-card admin-links">
        <h3>Admin</h3>
        <NavLink to="/admin/dashboard">Dashboard</NavLink>
        <NavLink to="/admin/add-product">Add Product</NavLink>
        <NavLink to="/admin/orders">Orders</NavLink>
        <NavLink to="/admin/users">Users</NavLink>
      </div>
    </aside>
  );
}

export default Sidebar;
