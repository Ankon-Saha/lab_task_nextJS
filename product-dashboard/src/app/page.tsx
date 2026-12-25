import { products } from "@/data/products";

export default function HomePage() {
  const totalProducts = products.length;

  const activeProducts = products.filter(
    (product) => product.isActive
  ).length;

  const totalStock = products.reduce(
    (total, product) => total + product.stock,
    0
  );

  return (
    <main className="homePage">
      <h1>Product Inventory Dashboard</h1>

      <p>Manage your products easily in one place.</p>

      <div className="statsContainer">
        <div className="statCard">
          <h3>Total Products</h3>
          <p>{totalProducts}</p>
        </div>

        <div className="statCard">
          <h3>Active Products</h3>
          <p>{activeProducts}</p>
        </div>

        <div className="statCard">
          <h3>Total Stock</h3>
          <p>{totalStock}</p>
        </div>
      </div>
    </main>
  );
}