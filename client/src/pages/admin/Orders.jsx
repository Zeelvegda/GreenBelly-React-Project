function Orders() {
  const orders = [
    { id: 'o1', customer: 'Arjun', total: 349, status: 'Preparing' },
    { id: 'o2', customer: 'Priya', total: 279, status: 'Delivered' }
  ];

  return (
    <section className="page-section admin-page">
      <div className="section-header">
        <h2>Orders</h2>
        <p>Review recent orders and update fulfillment status.</p>
      </div>
      <div className="orders-table">
        <div className="orders-row header">
          <span>Order</span>
          <span>Customer</span>
          <span>Total</span>
          <span>Status</span>
        </div>
        {orders.map((order) => (
          <div key={order.id} className="orders-row">
            <span>{order.id}</span>
            <span>{order.customer}</span>
            <span>₹{order.total}</span>
            <span>{order.status}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Orders;
