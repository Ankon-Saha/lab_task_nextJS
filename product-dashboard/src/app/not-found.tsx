import Link from "next/link";

export default function NotFoundPage() {
    return (
        <main className="notFoundPage">
            <h1>404</h1>

            <h2>Page Not Found</h2>

            <p>
                Sorry, the page or product you are looking for
                does not exist.
            </p>

            <Link href="/">
                Back to Home
            </Link>
        </main>
    );
}