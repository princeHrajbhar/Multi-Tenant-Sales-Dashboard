import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
    title: "Multi-Tenant Sales Dashboard",
    description: "Advanced CRM system with multi-tenancy and role-based access control",
};

/**
 * Root Layout
 * 
 * Optimization: Kept as server component for SEO and performance
 */
export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" suppressHydrationWarning>
            <body className="antialiased">
                {children}
            </body>
        </html>
    );
}
