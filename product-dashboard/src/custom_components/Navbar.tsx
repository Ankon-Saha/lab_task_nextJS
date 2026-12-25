"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
    const pathname = usePathname();

    const links = [
        { name: "Home", href: "/" },
        { name: "Products", href: "/products" },
        { name: "About", href: "/about" },
        { name: "Help", href: "/help" },
    ];

    return (
        <nav className="navbar">
            <h2>Product Dashboard</h2>

            <div className="navLinks">
                {links.map((link) => (
                    <Link
                        key={link.href}
                        href={link.href}
                        className={
                            pathname === link.href ? "activeLink" : ""
                        }
                    >
                        {link.name}
                    </Link>
                ))}
            </div>
        </nav>
    );
}