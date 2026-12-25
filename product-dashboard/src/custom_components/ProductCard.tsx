import Link from "next/link";
import { Product } from "@/types/product";
import styles from "./ProductCard.module.css";

type ProductCardProps = {
    product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
    return (
        <div className={styles.card}>
            <h2>{product.name}</h2>

            <p>Category: {product.category}</p>

            <p>Price: {product.price} Tk</p>

            <p>Stock: {product.stock}</p>

            <p>
                {product.description || "No description"}
            </p>

            <p>
                Status: {product.isActive ? "Active" : "Inactive"}
            </p>

            <Link
                className={styles.link}
                href={`/products/${product.id}`}
            >
                View details
            </Link>
        </div>
    );
}