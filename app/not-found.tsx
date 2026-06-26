import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import Link from "next/link";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="flex min-h-[60vh] flex-col items-center justify-center px-6 pt-16 text-center">
        <h1 className="mb-2 text-2xl font-semibold">Page not found</h1>
        <p className="mb-6 text-sm text-muted">
          The page you&apos;re looking for doesn&apos;t exist.
        </p>
        <Link href="/" className="text-sm text-foreground">
          Go home →
        </Link>
      </main>
      <Footer />
    </>
  );
}
