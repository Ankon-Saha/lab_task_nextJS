import ProductCard from "@/custom_components/ProductCard";
import { products } from "@/data/products";

export default function ProductsPage() {
    return (
        <main>
            <h1>All Products</h1>

            <div className="productGrid">
                {products.map((product) => (
                    <ProductCard
                        key={product.id}
                        product={product}
                    />
                ))}
            </div>
        </main>
    );
}