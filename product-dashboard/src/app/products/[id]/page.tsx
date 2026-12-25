import Link from "next/link";
import { notFound } from "next/navigation";
import { products } from "@/data/products";

type ProductDetailsProps = {
    params: Promise<{ id: string }>;
};

export default async function ProductDetailsPage({
    params,
}: ProductDetailsProps) {
    const { id } = await params;

    const product = products.find(
        (product) => product.id === Number(id)
    );

    if (!product) {
        notFound();
    }

    return (
        <main className="detailsPage">
            <h1>{product.name}</h1>

            <p>ID: {product.id}</p>

            <p>Category: {product.category}</p>

            <p>Price: {product.price} Tk</p>

            <p>Stock: {product.stock}</p>

            <p>
                Description: {product.description || "No description"}
            </p>

            <p>
                Status: {product.isActive ? "Active" : "Inactive"}
            </p>

            <p>Created At: {product.createdAt}</p>

            <p>Updated At: {product.updatedAt}</p>

            <Link href="/products">
                Back to products
            </Link>
        </main>
    );
}