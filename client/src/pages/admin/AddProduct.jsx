function AddProduct() {
  return (
    <section className="page-section admin-page">
      <div className="section-header">
        <h2>Add New Product</h2>
        <p>Enter product details to publish a new menu item.</p>
      </div>
      <form className="admin-form">
        <label>
          Product name
          <input placeholder="Green Bowl" required />
        </label>
        <label>
          Description
          <textarea placeholder="Fresh greens with quinoa" required />
        </label>
        <label>
          Price
          <input type="number" placeholder="199" required />
        </label>
        <label>
          Category
          <input placeholder="Salads" required />
        </label>
        <label>
          Image URL
          <input placeholder="https://..." required />
        </label>
        <button type="submit" className="primary-button">
          Add product
        </button>
      </form>
    </section>
  );
}

export default AddProduct;
