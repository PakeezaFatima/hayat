import Image from "next/image";

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-6">
      {/* Heading */}
      <h1 className="text-4xl font-bold mb-4">Welcome to My Website</h1>
      <p className="text-lg text-gray-600 mb-6">
        This is a simple Next.js 15 + Tailwind CSS Home Page.
      </p>

      {/* Hero Image */}
      <Image
        src="/hero.jpg"   // image public folder se load hogi
        alt="Hero"
        width={600}
        height={400}
        className="rounded-xl shadow-lg"
        priority
      />
    </main>
  );
}
