import Link from "next/link";

export default function Header() {
  return (
    <header className="bg-gray-900 text-white py-4">
      <div className="container mx-auto flex justify-between items-center px-6">
        <h1 className="text-2xl font-bold">Tech Blog</h1>
        <nav>
          <Link href="/" className="text-lg hover:underline">
            Home
          </Link>
        </nav>
      </div>
    </header>
  );
}
