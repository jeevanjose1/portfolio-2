import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export const metadata = {
  title: "Page not found | Jeevan Jose",
  alternates: null,
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <main className="shell missing-page">
      <p className="eyebrow">404 / Page unavailable</p>
      <h1>Page not found</h1>
      <p>The page you were looking for could not be found.</p>
      <Link href="/" className="text-link">
        Back to the portfolio <ArrowUpRight size={16} aria-hidden />
      </Link>
    </main>
  );
}
