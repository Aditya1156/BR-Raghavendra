import Link from "next/link";

export default function NotFound() {
  return (
    <section className="min-h-[70vh] flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <h1 className="text-7xl font-heading font-extrabold text-saffron mb-4">404</h1>
        <h2 className="text-xl font-heading font-bold text-gray-900 mb-3">
          Page Not Found
        </h2>
        <p className="text-sm text-gray-500 mb-8 leading-relaxed">
          The page you are looking for does not exist or has been moved.
        </p>
        <Link href="/" className="btn-primary inline-block">
          Back to Home
        </Link>
      </div>
    </section>
  );
}
